# ERP.AERO — Тестовое задание для Node.js Developer

REST API сервис для управления пользователями и файлами с поддержкой JWT-аутентификации и многопользовательских сессий.

## ✅ Функционал

- **Авторизация**:
  - Регистрация (`/auth/signup`)
  - Вход (`/auth/signin`)
  - Обновление токена (`/auth/signin/new_token`)
  - Информация о пользователе (`/auth/info`)
  - Выход с одного устройства (`/auth/logout`)
- **Файловый сервис** (требует JWT):
  - Загрузка (`POST /file/upload`)
  - Список с пагинацией (`GET /file/list?page=1&list_size=10`)
  - Просмотр метаданных (`GET /file/:id`)
  - Скачивание (`GET /file/download/:id`)
  - Удаление (`DELETE /file/delete/:id`)
  - Обновление (`PUT /file/update/:id`)
- **Безопасность**:
  - JWT (10 мин) + Refresh Token (7 дней)
  - Отзыв только текущего Refresh Token при `/logout`
  - Поддержка нескольких активных сессий
  - Защита всех `/file/*` и `/info` роутов
- **CORS**: разрешён с любого домена

## 🛠 Требования

- Node.js ≥ 18
- MySQL 5.7+
- npm

## 🚀 Запуск проекта

### 1. Клонируйте репозиторий
```bash
git https://github.com/rbulatov278/erp-backend.git
cd erp-backend
```

### 2. Установите зависимости
```bash
npm install
```

### 3. Настройте базу данных в MySQL

- Убедитесь, что MySQL запущен и доступен с учётной записью:

- Пользователь: root
- Пароль: MyRootPass123!
  Создайте базу данных:

```sql
CREATE DATABASE erp_aero;
```


### 4. Подключение переменных окружения

- Создайте .env

- Скопируйте все данные из файла .env.example и вставьте в .env

- замените поля:
      DB_PASSWORD=xxx на DB_PASSWORD=MyRootPass123!
      JWT_SECRET=xxx на JWT_SECRET=supersecret_jwt_key
      REFRESH_TOKEN_SECRET=xxx на REFRESH_TOKEN_SECRET=supersecret_refresh_key


### 5. Запустите сервер
```bash
npm run dev
```

Сервер будет доступен на `http://localhost:3000`.

## 🧪 Примеры запросов

### Регистрация
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"123456"}'
```

### Вход
```bash
curl -X POST http://localhost:3000/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"id":"user@example.com","password":"123456"}'
```

### Загрузка файла
```bash
curl -X POST http://localhost:3000/file/upload \
  -H "Authorization: Bearer <accessToken>" \
  -F "file=@test.txt"
```

### Список файлов
```bash
curl -H "Authorization: Bearer <accessToken>" \
  "http://localhost:3000/file/list?page=1&list_size=10"
```

### Информация о пользователе
```bash
curl -H "Authorization: Bearer <accessToken>" \
  http://localhost:3000/auth/info
```

### Выход (отзыв текущего refresh-токена)
```bash
curl -X GET "http://localhost:3000/auth/logout?refresh_token=<refreshToken>" \
  -H "Authorization: Bearer <accessToken>"
```

## 📁 Структура проекта

erp-backend/
├── config/             # Конфигурация (БД, JWT)
├── src/
│   ├── auth/           # Модуль авторизации
│   ├── file/           # Модуль работы с файлами
│   ├── app.js          # Express-приложение
│   └── server.js       # Запуск сервера
├── uploads/            # Локальное хранилище файлов
├── .env.example        # Пример переменных окружения
└── README.md           # Этот файл


## ⚠️ Важно

- Время жизни токенов: **access = 10 минут**, **refresh = 7 дней**.
- При `/logout` **отзывается только один refresh-токен** — другие устройства пользователя продолжают работать.
- Файлы хранятся локально в папке `uploads/`.
- CORS разрешён со всех доменов.
- В проекте **не используется** внешняя авторизация или облачные сервисы — только локальный запуск.

## 📬 Контакты
Разработано: romanjo
Срок выполнения: 3 дня
