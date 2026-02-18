# Используем PHP 8.4 CLI
FROM php:8.4-rc-cli

# Установка системных зависимостей
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    libzip-dev \
    mariadb-client \
    && rm -rf /var/lib/apt/lists/*

# Установка PHP расширений
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip

# Установка Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Установка рабочей директории
WORKDIR /var/www

# Копирование composer файлов
COPY composer.json composer.lock ./

# Установка зависимостей
RUN composer install \
    --no-interaction \
    --no-scripts \
    --no-progress \
    --prefer-dist

# Копирование остальных файлов проекта
COPY . .

# Генерация автозагрузки
RUN composer dump-autoload --optimize

# Создание необходимых директорий и прав
RUN mkdir -p storage/framework/{sessions,views,cache} \
    && mkdir -p storage/logs \
    && mkdir -p bootstrap/cache \
    && chown -R www-data:www-data /var/www \
    && chmod -R 775 /var/www/storage \
    && chmod -R 775 /var/www/bootstrap/cache

# Открыть порт Laravel
EXPOSE 8000

# Скрипт запуска
CMD ["sh", "-c", "\
    php artisan config:clear && \
    php artisan cache:clear && \
    php artisan migrate --force && \
    php artisan db:seed --force && \
    php artisan serve --host=0.0.0.0 --port=8000"]