const fileService = require('../services/FileService');
const { validateFile } = require('../utils/validators');
const path = require('path');

const upload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Файл не загружен' });
    }

    const file = req.file;
    const { extension } = validateFile({
      originalname: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
    });

    const uploaded = await fileService.upload(
      file.buffer,
      file.originalname,
      file.mimetype,
      file.size,
      req.userId
    );

    res.status(201).json({
      id: uploaded.id,
      name: uploaded.name,
      extension: uploaded.extension,
      mime_type: uploaded.mime_type,
      size: uploaded.size,
      upload_date: uploaded.upload_date,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const list = async (req, res) => {
  try {
    const { page = 1, list_size = 10 } = req.query;
    const result = await fileService.list(req.userId, page, list_size);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getFile = async (req, res) => {
  try {
    const file = await fileService.findById(req.params.id, req.userId);
    res.json({
      id: file.id,
      name: file.name,
      extension: file.extension,
      mime_type: file.mime_type,
      size: file.size,
      upload_date: file.upload_date,
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

const download = async (req, res) => {
  try {
    const file = await fileService.findById(req.params.id, req.userId);
    const stream = require('../utils/fileStorage').getFileStream(file.path);

    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(file.name)}"`);
    res.setHeader('Content-Type', file.mime_type);
    res.setHeader('Content-Length', file.size);

    stream.pipe(res);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    await fileService.delete(req.params.id, req.userId);
    res.json({ message: 'File deleted successfully' });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

const update = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Новый файл не загружен' });
    }

    const updated = await fileService.update(
      req.params.id,
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
      req.file.size,
      req.userId
    );

    res.json({
      id: updated.id,
      name: updated.name,
      extension: updated.extension,
      mime_type: updated.mime_type,
      size: updated.size,
      upload_date: updated.upload_date,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  upload,
  list,
  getFile,
  download,
  remove,
  update,
};
