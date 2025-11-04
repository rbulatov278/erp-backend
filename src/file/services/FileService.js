const File = require('../models/File');
const { saveFile, deleteFile, getFileStream } = require('../utils/fileStorage');
const { v4: uuidv4 } = require('uuid');

class FileService {
  async upload(buffer, originalname, mimetype, size, userId) {
    const { extension } = require('../utils/validators').validateFile({
      originalname,
      mimetype,
      size,
    });

    const filename = `${uuidv4()}.${extension}`;
    const dbPath = saveFile(buffer, filename);

    const file = await File.create({
      name: originalname,
      extension,
      mime_type: mimetype,
      size,
      path: dbPath,
      user_id: userId,
    });

    return file;
  }

  async list(userId, page = 1, list_size = 10) {
    const limit = Math.min(parseInt(list_size, 10) || 10, 100);
    const offset = (Math.max(parseInt(page, 10) || 1, 1) - 1) * limit;

    const { count, rows } = await File.findAndCountAll({
      where: { user_id: userId },
      limit,
      offset,
      order: [['upload_date', 'DESC']],
    });

    return {
      files: rows,
      total: count,
      page: Math.floor(offset / limit) + 1,
      totalPages: Math.ceil(count / limit),
    };
  }

  async findById(id, userId) {
    const file = await File.findOne({ where: { id, user_id: userId } });
    if (!file) {
      throw new Error('File not found or access denied');
    }
    return file;
  }

  async delete(id, userId) {
    const file = await this.findById(id, userId);
    deleteFile(file.path);
    await file.destroy();
    return file;
  }

  async update(id, buffer, originalname, mimetype, size, userId) {
    const oldFile = await this.findById(id, userId);

    // Удаляем старый файл
    deleteFile(oldFile.path);

    // Валидация нового
    const { extension } = require('../utils/validators').validateFile({
      originalname,
      mimetype,
      size,
    });

    const filename = `${uuidv4()}.${extension}`;
    const dbPath = saveFile(buffer, filename);

    // Обновляем запись
    await File.update(
      {
        name: originalname,
        extension,
        mime_type: mimetype,
        size,
        path: dbPath,
        upload_date: new Date(),
      },
      { where: { id, user_id: userId } }
    );

    return await this.findById(id, userId);
  }
}

module.exports = new FileService();