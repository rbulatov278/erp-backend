const app = require('./app');
const config = require('../config/config');
const sequelize = require('../config/database');

require('./auth/models/User');
require('./auth/models/RefreshToken');
require('./file/models/File');

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log(' Подключение к MySQL успешно');

    await sequelize.sync({ alter: true });
    console.log('Таблицы синхронизированы');

    app.listen(config.port, () => {
      console.log(`Сервер запущен на http://localhost:${config.port}`);
    });
  } catch (error) {
    console.error('Ошибка при запуске:', error.message);
    process.exit(1);
  }
};

start();