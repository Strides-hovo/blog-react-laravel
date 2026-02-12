# Blog Application

Полнофункциональное приложение блога на **Laravel 11** (API) + **React 19** (Frontend) с **TypeScript** и **Vite**, развернутое в **Docker**.

## 🚀 Технологии

### Backend (API)
- **Laravel 11** — PHP фреймворк
- **PHP 8.4-FPM** — быстрый обработчик PHP
- **MySQL 8.0** — база данных
- **Nginx 1.25** — веб-сервер

### Frontend
- **React 19.2.4** — UI библиотека
- **TypeScript 5.4.5** — типизация
- **Vite 6.0.11** — быстрый сборщик
- **React Router 7.13** — маршрутизация
- **Tailwind CSS 3.4** — стилизация

### DevOps
- **Docker** & **Docker Compose** — контейнеризация
- **Hot-reload** — автоматическое обновление при разработке
- **Автоматические миграции** — БД настраивается при запуске контейнера

---

## 📋 Требования

- **Docker Desktop** (Windows/Mac) или **Docker Engine + Docker Compose** (Linux)
- **Git**

---

## 🛠️ Установка и запуск

### 1. Клонировать репозиторий

```bash
git clone https://github.com/Strides-hovo/blog-react-laravel.git
cd blog-react-laravel
```

### 2. Настроить переменные окружения

Создайте файл `.env` в корне проекта:

```bash
# Windows PowerShell
Copy-Item .env.example .env

# Linux/Mac
cp .env.example .env
```

Или создайте файл `.env` вручную со следующим содержимым:

```env
# Database Configuration
DB_PORT=3306
DB_DATABASE=blog
DB_USERNAME=blog
DB_PASSWORD=secret
DB_ROOT_PASSWORD=root

# Frontend Configuration
VITE_API_URL=http://localhost:8000/api
NODE_ENV=development

# Backend Configuration
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000
```

Также создайте `.env` для Laravel API:

```bash
# Windows PowerShell
Copy-Item api\.env.example api\.env

# Linux/Mac
cp api/.env.example api/.env
```

Обновите настройки базы данных в `api/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=blog
DB_USERNAME=blog
DB_PASSWORD=secret
```

### 3. Запустить Docker контейнеры

```bash
docker-compose up -d --build
```

Эта команда:
- Скачает необходимые Docker образы
- Соберет контейнеры для Laravel API и React Frontend
- Запустит 4 контейнера: `app` (PHP-FPM), `web` (Nginx), `frontend` (React), `db` (MySQL)
- **Автоматически выполнит:**
  - Генерацию ключа приложения Laravel (`php artisan key:generate`)
  - Миграции базы данных (`php artisan migrate`)
  - Заполнение БД тестовыми данными (`php artisan db:seed`)

**Примечание:** Сидеры запускаются автоматически, так как в `docker-compose.yml` установлена переменная `DB_SEED=true`. Если не нужны тестовые данные, установите `DB_SEED=false`.

### 4. Открыть приложение

- **Frontend:** http://localhost:3000
- **API:** http://localhost:8000/api
- **Health check:** http://localhost:8000/api/health

```bash
# Зайти в контейнер
    docker-compose exec app bash        # Laravel API
    docker-compose exec frontend sh     # React Frontend
    docker-compose exec db mysql -u blog -psecret blog  # MySQL
---




