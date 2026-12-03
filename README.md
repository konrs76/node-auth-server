# Node.js Auth Server

REST API сервис для регистрации, авторизации и управления пользователями на Node.js и PostgreSQL.

## Стек технологий
- **Backend:** Node.js, Express
- **База данных:** PostgreSQL (запускается в Docker)
- **Безопасность:** JWT (JSON Web Tokens), bcryptjs, dotenv

## Быстрый запуск

1. Клонируйте репозиторий и установите зависимости:
   ```bash
   npm install
2. Создайте файл .env на основе .env.example и укажите свои данные
3. Запустите PostgreSQL в Docker:
    ```bash
    docker compose up -d
4. Запустите сервер:
    ```bash
    npm run dev
