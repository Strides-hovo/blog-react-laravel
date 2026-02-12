#!/bin/bash
set -e

echo "Waiting for MySQL to be ready..."

# Ждем доступности базы данных
until php artisan db:show 2>/dev/null; do
    echo "MySQL is unavailable - sleeping"
    sleep 2
done

echo "MySQL is up - executing commands"

# Генерируем ключ приложения если его нет
if [ -z "$APP_KEY" ] || [ "$APP_KEY" = "base64:$(echo -n '' | base64)" ]; then
    echo "Generating application key..."
    php artisan key:generate --force
fi

# Выполняем миграции
echo "Running migrations..."
php artisan migrate --force

# Если установлена переменная окружения DB_SEED=true, запускаем сидеры
if [ "$DB_SEED" = "true" ]; then
    echo "Seeding database..."
    php artisan db:seed --force
fi

# Очищаем кеш
echo "Clearing cache..."
php artisan config:cache
php artisan route:cache

echo "Starting PHP-FPM..."

# Запускаем PHP-FPM
exec php-fpm
