const jwt = require('jsonwebtoken');
const config = require('../../../config/config');
const authService = require('../services/AuthService');

const signup = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    const result = await authService.signup(email, phone, password);

    res.status(201).json({
      message: 'User created successfully',
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const signin = async (req, res) => {
  try {
    const { id, password } = req.body;

    const result = await authService.signin(id, password);

    res.json({
      message: 'Login successful',
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token is required' });
    }

    const tokens = await authService.refresh(refreshToken);

    res.json({
      message: 'Token refreshed',
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

const info = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await authService.getUserInfo(userId);

    res.json({
      id: user.id,
      email: user.email,
      phone: user.phone,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const logout = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authorization header missing' });
    }

    const accessToken = authHeader.split(' ')[1];
    const decoded = jwt.verify(accessToken, config.jwt.secret);

    const refreshToken = req.query.refresh_token;

    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token is required' });
    }

    await authService.logout(refreshToken);

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

module.exports = {
  signup,
  signin,
  refreshToken,
  info,
  logout,
};