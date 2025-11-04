const fs = require('fs');
const path = require('path');

const UPLOADS_DIR = path.join(__dirname, '../../../uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const saveFile = (buffer, filename) => {
  const filePath = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(filePath, buffer);
  return `uploads/${filename}`;
};

const deleteFile = (filePath) => {
  const fullPath = path.join(__dirname, '../../..', filePath);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
};

const getFileStream = (filePath) => {
  const fullPath = path.join(__dirname, '../../..', filePath);
  return fs.createReadStream(fullPath);
};

module.exports = {
  saveFile,
  deleteFile,
  getFileStream,
  UPLOADS_DIR,
};