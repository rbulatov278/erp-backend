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

Сервер будет доступен на http://localhost:3000

### 🧪 Примеры запросов

Регистрация
Вход
Загрузка файла
Список файлов
Информация о пользователе
Выход (отзыв текущего refresh-токена)
### 5. Запустите сервер
### 5. Запустите сервер




