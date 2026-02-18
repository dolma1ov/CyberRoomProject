# CyberRoom - Система управления компьютерным клубом

Полнофункциональное веб-приложение для управления компьютерным клубом с Telegram интеграцией.

## Технологический стек

- **Backend**: Laravel 11 (REST API)
- **Frontend**: React + Vite
- **Database**: MySQL/MariaDB
- **Telegram Bot**: Node.js + Express
- **Containerization**: Docker + Docker Compose

## Возможности

### Веб-интерфейс
- 🎮 Бронирование компьютеров онлайн
- 👤 Личный кабинет пользователя
- 📊 Админ-панель с аналитикой и графиками
- 🌓 Светлая и темная темы
- 📱 Адаптивный дизайн

### Telegram Bot
- 📈 Статистика (день/неделя/месяц)
- 👥 Активные пользователи
- 📊 Загрузка компьютеров
- 🔔 Real-time уведомления о бронированиях
- 🎫 Система поддержки

## Быстрый старт

### Требования
- Docker
- Docker Compose
- Git

### Установка

1. Клонирование репозитория:
```bash
git clone https://github.com/yourusername/cyberroom.git
cd cyberroom
```

2. Настройка .env:
```bash
cp .env.example .env
# Отредактируй .env файл своими данными
```

3. Запуск проекта:
```bash
docker-compose up --build -d
```

4. Применение миграций:
```bash
docker-compose exec backend php artisan migrate --seed
```

5. Открой в браузере:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000

### Тестовые данные
- **Администратор**: admin@cyberroom.local / admin123
- **Пользователь**: ivan@example.com / password

## Разработка без Docker

### Backend (Laravel)
```bash
cd cyberroom-api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### Frontend (React)
```bash
cd cyberroom-frontend
npm install
npm run dev
```

### Telegram Bot
```bash
cd cyberroom-telegram-bot
npm install
cp .env.example .env
npm run dev
```

## Структура проекта
```
cyberroom/
├── cyberroom-api/           # Laravel Backend
├── cyberroom-frontend/      # React Frontend
├── cyberroom-telegram-bot/  # Telegram Bot
├── docker-compose.yml       # Docker конфигурация
└── README.md
```

## Документация

- [API Documentation](docs/API.md)
- [Telegram Bot Commands](docs/TELEGRAM.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## Лицензия

MIT

## Автор

Дипломный проект по специальности "Информационные системы и программирование"