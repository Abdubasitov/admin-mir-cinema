# КиноМир — Админ-панель

React + TypeScript + Vite проект. Полноценная административная панель для кинотеатра.

## Запуск

```bash
npm install
npm run dev
```

Открой: http://localhost:5173

## Страницы

| Путь | Страница |
|------|----------|
| /admin/dashboard | Панель управления (графики, статистика) |
| /admin/schedule | Расписание сеансов (сетка залов × время) |
| /admin/bookings | Бронирования (таблица, поиск, продажа) |
| /admin/films | Фильмы (карточки, редактирование) |
| /admin/halls | Залы и кресла (схема мест) |
| /admin/prices | Цены и категории (матрица цен) |
| /admin/clients | База клиентов (сегменты, история) |
| /admin/mailings | Рассылки (триггеры, WhatsApp) |
| /admin/expenses | Учёт расходов (категории) |
| /admin/bar | Бар / Допродажи (меню, продажи) |

## Стек

- React 18 + TypeScript
- React Router DOM v6
- Recharts (графики)
- Lucide React (иконки)
- Vite (сборка)
- Шрифты: Bricolage Grotesque + DM Serif Display

## Структура

```
src/
  admin/
    components/
      AdminLayout.tsx   — сайдбар, топбар, навигация
      UI.tsx            — Badge, Button, Modal, StatCard, Table…
    data/
      index.ts          — все данные и типы
    pages/
      Dashboard.tsx     — главная с графиками
      Schedule.tsx      — расписание
      Bookings.tsx      — бронирования
      Films.tsx         — фильмы
      Halls.tsx         — залы
      Prices.tsx        — цены
      Clients.tsx       — клиенты
      Mailings.tsx      — рассылки
      Expenses.tsx      — расходы
      Bar.tsx           — бар
  App.tsx
  main.tsx
  index.css
```
