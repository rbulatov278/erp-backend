const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const config = require('../../../config/config');

class AuthService {
  async signup(email, phone, password) {
    if (!email && !phone) {
      throw new Error('Email or phone is required');
    }

    const existingUser = await User.findOne({
      where: { [email ? 'email' : 'phone']: email || phone },
    });
    if (existingUser) {
      throw new Error('User with this email or phone already exists');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email: email || null,
      phone: phone || null,
      password_hash: passwordHash,
    });

    const tokens = await this.generateTokens(user.id);

    return { user, ...tokens };
  }

  async signin(identifier, password) {
    const user = await User.findOne({
      where: { [identifier.includes('@') ? 'email' : 'phone']: identifier },
    });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    const tokens = await this.generateTokens(user.id);

    return { user, ...tokens };
  }

  async generateTokens(userId) {
    const accessToken = jwt.sign(
      { userId },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    const refreshToken = jwt.sign(
      { userId },
      config.refreshToken.secret,
      { expiresIn: config.refreshToken.expiresIn }
    );

    await RefreshToken.create({
      token: refreshToken,
      user_id: userId,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return { accessToken, refreshToken };
  }

  async refresh(refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, config.refreshToken.secret);

      const dbToken = await RefreshToken.findOne({
        where: { token: refreshToken, is_revoked: false },
      });

      if (!dbToken) {
        throw new Error('Invalid or revoked refresh token');
      }

      const newTokens = await this.generateTokens(decoded.userId);

      await RefreshToken.update(
        { is_revoked: true },
        { where: { token: refreshToken } }
      );

      return newTokens;
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }

  async logout(refreshToken) {
    await RefreshToken.update(
      { is_revoked: true },
      { where: { token: refreshToken, is_revoked: false } }
    );
  }

  async getUserInfo(userId) {
    const user = await User.findByPk(userId, {
      attributes: ['id', 'email', 'phone'],
    });
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}

module.exports = new AuthService();