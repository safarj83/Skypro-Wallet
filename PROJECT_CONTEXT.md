# Контекст проекта Skypro.Wallet для ИИ

## Архитектура и стек
- **React 19 + Vite**. 
- **Стилизация:** SCSS Modules (`*.module.scss`). Никакого Tailwind или чистого CSS.
- **Роутинг:** React Router DOM v7. Защищенные маршруты через `ProtectedRoute`.
- **Стейт:** React Context API (`AuthContext` для токена).
- **API:** Axios (`src/api/api.js`). Настроен интерцептор для передачи Bearer-токена.
- **Прокси:** Настроен в `vite.config.js` (запросы идут на `/api` и проксируются на `wedev-api.sky.pro`).

## Структура папок
- `src/api/` — запросы к серверу (auth, transactions).
- `src/components/` — переиспользуемые UI-компоненты (Button, Input, Calendar, Chart и т.д.).
- `src/context/` — контекст авторизации.
- `src/pages/` — страницы (LoginPage, RegisterPage, ExpensesPage, AnalyticsPage).
- `src/utils/` — вспомогательные функции (форматирование дат, суммы).

## Бэкенд (Skypro API)
- `POST /user/login` — возвращает `{ token, user }`.
- `POST /user` — регистрация.
- `GET /transactions` — список трат. Поля: `id`, `title`, `category`, `date`, `sum`.
- `POST /transactions` — добавление.
- `DELETE /transactions/:id` — удаление.
- `POST /transactions/period` — статистика за период (ожидает даты в формате `M-D-D`).