# ERP.AERO — Тестовое задание

REST API-сервис для управления пользователями и файлами с поддержкой JWT-аутентификации и многопользовательских сессий.

## ✅ Функционал

### 🔐 Авторизация
- Регистрация — `POST /auth/signup`
- Вход — `POST /auth/signin`
- Обновление токена — `POST /auth/signin/new_token`
- Информация о пользователе — `GET /auth/info`
- Выход с одного устройства — `GET /auth/logout`

### 📁 Файловый сервис (требует валидный JWT)
- Загрузка файла — `POST /file/upload`
- Список файлов с пагинацией — `GET /file/list?page=1&list_size=10`
- Просмотр метаданных — `GET /file/:id`
- Скачивание файла — `GET /file/download/:id`
- Удаление файла — `DELETE /file/delete/:id`
- Обновление описания — `PUT /file/update/:id`

### 🛡️ Безопасность
- Access Token: **10 минут**, Refresh Token: **7 дней**
- При `/logout` отзывается **только один** refresh-токен (остальные сессии остаются активными)
- Все `/file/*` и `/auth/info` защищены авторизацией
- CORS разрешён со **всех доменов**

## 🐳 Запуск через Docker Compose (рекомендуется)

Проект полностью контейнеризован. Для запуска **не нужны** Node.js, npm или MySQL на хосте.

### Требования
- [Docker](https://www.docker.com/) и [Docker Compose](https://docs.docker.com/compose/) установлены

### Запуск
```bash
git clone https://github.com/rbulatov278/erp-backend.git
cd erp-backend
npm run docker:dev
```

Или напрямую:
```bash
docker-compose up --build
```

- База данных (`MySQL 8.0`) и приложение поднимаются автоматически.
- БД `erp_aero` создаётся при первом запуске.
- Файлы сохраняются в локальной папке `./uploads`.
- Сервер будет доступен на **http://localhost:3000**.

> При таком запуске **файл `.env` не требуется** — все переменные заданы в `docker-compose.yml`.

## 🛠 Альтернативный запуск (локально)

Если вы предпочитаете запускать приложение напрямую:

### Требования
- Node.js **≥ 18**
- MySQL **5.7+**
- npm

### Настройка
```bash
git clone https://github.com/rbulatov278/erp-backend.git
cd erp-backend
npm install
```

Создайте базу данных в MySQL:
```sql
CREATE DATABASE erp_aero;
```

Создайте `.env`:
```bash
cp .env.example .env
```

И укажите в нём:
```env
DB_PASSWORD=MyRootPass123!
JWT_SECRET=supersecret_jwt_key
REFRESH_TOKEN_SECRET=supersecret_refresh_key
```

Запустите сервер:
```bash
npm run dev
```

Сервер будет доступен по адресу: **http://localhost:3000**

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
  -F "file=@"путь/до/файла/файл.txt""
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

```
erp-backend/
├── config/             # Конфигурация (БД, JWT)
├── src/
│   ├── auth/           # Модуль авторизации
│   ├── file/           # Модуль работы с файлами
│   ├── app.js          # Express-приложение
│   └── server.js       # Запуск сервера
├── uploads/            # Локальное хранилище загруженных файлов
├── .env.example        # Пример файла переменных окружения
├── docker-compose.yml  # Конфигурация Docker Compose
├── Dockerfile          # Инструкции для сборки образа
└── README.md           # Документация
```

## ⚠️ Важно

- Access Token живёт **10 минут**, Refresh Token — **7 дней**.
- При вызове `/auth/logout` **отзывается только один refresh-токен** — остальные устройства пользователя остаются авторизованными.
- Все файлы хранятся локально в папке `uploads/`.
- CORS разрешён с любого origin.
- Проект **не использует** внешние сервисы (облако, OAuth и т.п.) — всё работает локально.

## 📬 Контакты

- **Разработано**: romanjo  
- **Срок выполнения**: 3 дня