# Проект магазину товарів

Проект складається з NestJS бекенду та React фронтенду з Bootstrap дизайном. Може запускатися як з Docker, так і без нього.

## Функціонал

- **Користувачі:**
  - Перегляд списку товарів
  - Перегляд деталей товару
  - Відображення контактної інформації при натисканні кнопки "Купити"

- **Адміністратори:**
  - Авторизація
  - Створення товарів
  - Редагування товарів
  - Видалення товарів
  - Перегляд всіх товарів (включно з неактивними)

## Швидкий старт (без Docker)

### Крок 1: Запуск бекенду

Відкрийте термінал і виконайте:

```bash
cd backend
npm install
npm run start:dev
```

Бекенд запуститься на `http://localhost:3000`

### Крок 2: Запуск фронтенду

Відкрийте **новий термінал** і виконайте:

```bash
cd frontend
npm install
```

Створіть файл `frontend/.env`:
```
PORT=3001
```

Потім запустіть:
```bash
npm start
```

Фронтенд відкриється на `http://localhost:3001`

### Крок 3: Створення адміністратора

Відкрийте **третій термінал** (або PowerShell) і виконайте:

```powershell
.\create-admin.ps1
```

Або вручну:
```powershell
Invoke-RestMethod -Uri http://localhost:3000/init-admin -Method Post -ContentType "application/json" -Body '{"username":"admin","password":"admin123"}'
```

Готово! Тепер можна увійти:
- **URL:** http://localhost:3001/login
- **Username:** admin
- **Password:** admin123

---

## Детальні інструкції

### Варіант 1: Запуск без Docker (рекомендовано)

#### Бекенд (NestJS)

1. Перейдіть в директорію бекенду:
```bash
cd backend
```

2. Встановіть залежності:
```bash
npm install
```

3. Запустіть бекенд:
```bash
npm run start:dev
```

Бекенд буде доступний на `http://localhost:3000`

**Примітка:** База даних SQLite буде створена автоматично в файлі `backend/database.sqlite`

#### Фронтенд (React)

1. Відкрийте новий термінал і перейдіть в директорію фронтенду:
```bash
cd frontend
```

2. Встановіть залежності:
```bash
npm install
```

3. Створіть файл `.env` в директорії `frontend` з наступним вмістом:
```
PORT=3001
REACT_APP_API_URL=http://localhost:3000
```

4. Запустіть фронтенд:
```bash
npm start
```

Фронтенд буде доступний на `http://localhost:3001` і автоматично відкриється в браузері.

### Варіант 2: Запуск з Docker

Якщо ви хочете використовувати Docker:

1. Запустіть бекенд через Docker Compose:
```bash
docker-compose up
```

2. Фронтенд все одно запускайте локально (як описано вище), оскільки він не включений в docker-compose.


## Створення адміністратора

**Важливо:** Спочатку запустіть бекенд, потім виконайте один з наступних варіантів:

### Варіант 1: Через PowerShell скрипт (Windows)
```powershell
.\create-admin.ps1
```

### Варіант 2: Через PowerShell команду
```powershell
Invoke-RestMethod -Uri http://localhost:3000/init-admin -Method Post -ContentType "application/json" -Body '{"username":"admin","password":"admin123"}'
```

### Варіант 3: Через curl (якщо встановлений)
```bash
curl -X POST http://localhost:3000/init-admin -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```

Після створення адміністратора ви зможете увійти з цими обліковими даними:
- **Username:** `admin`
- **Password:** `admin123`

на сторінці `http://localhost:3001/login`

## Структура проекту

```
project/
├── backend/          # NestJS бекенд
│   ├── src/
│   │   ├── auth/     # Модуль автентифікації
│   │   ├── products/ # Модуль товарів
│   │   └── users/    # Модуль користувачів
│   └── Dockerfile
├── frontend/         # React фронтенд
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── context/
│   └── public/
└── docker-compose.yml
```


## Технології

- **Backend:** NestJS, TypeORM, SQLite, JWT
- **Frontend:** React, TypeScript, React Router, Bootstrap, Axios
- **Docker:** Docker Compose (опціонально)

