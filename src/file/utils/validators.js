const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'application/pdf',
  'text/plain',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const validateFile = (file) => {
  if (!file) {
    throw new Error('Файл не загружен');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Размер файла превышает 10 МБ');
  }

  if (!allowedMimeTypes.includes(file.mimetype)) {
    throw new Error('Тип файла не поддерживается');
  }

  const ext = file.originalname.split('.').pop().toLowerCase();
  if (!ext) {
    throw new Error('Файл не имеет расширения');
  }

  return { extension: ext };
};

module.exports = { validateFile, allowedMimeTypes };