# 🎮 Quad Connect — «Четыре в ряд»

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![FSD](https://img.shields.io/badge/Feature--Sliced%20Design-FSD-4E5D94)](https://feature-sliced.design/)
[![CSS Modules](https://img.shields.io/badge/CSS-Modules-264de4?logo=css3&logoColor=white)](https://github.com/css-modules/css-modules)

Интерактивная реализация классической настольной игры «Четыре в ряд» (7×6). Проект написан на React + TypeScript, собран Vite, с модульными стилями и архитектурой FSD. Игра рассчитана на двух игроков локально на одном устройстве и включает удобные улучшения: имена игроков, счёт, сохранение прогресса и настроек в localStorage.

---

## Возможности

- **Базовый геймплей**
  - Поле 7×6, поочерёдные ходы двух игроков (🔴/🟡)
  - Проверка победных комбинаций по горизонтали, вертикали и диагоналям
  - Определение ничьей (заполненное поле без победителя)

- **Дополнительные функции**
  - Имена игроков (редактируемые перед началом партии)
  - Система счёта: победы/ничьи по сериям партий
  - Локальное сохранение состояния и настроек через `localStorage`

---

## Технологический стек

- React
- TypeScript
- CSS Modules
- Feature-Sliced Design (FSD)
- Vite

---

## Установка и запуск

Требования: Node.js 18+ и npm.

```bash
# Клонирование репозитория
git clone https://github.com/your-org/quad-connect.git
cd quad-connect

# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка production-версии
npm run build

# Локальный предпросмотр собранной версии
npm run preview
```

По умолчанию приложение будет доступно по адресу http://localhost:5173 (порт может отличаться).

---

## Архитектура (FSD)

Проект организован по принципам Feature-Sliced Design: доменная логика и UI разделены по слоям и слайсам. Это облегчает масштабирование, повторное использование и читаемость кода.

Структура основных слоёв:

```
src/
  entities/      # Базовые доменные сущности (модели, простые UI компонентов сущностей)
  features/      # Завершённые пользовательские функции (из элементов, бизнес-логики и UI)
  shared/        # Переиспользуемые блоки: ui, lib, config, модели, типы, стили
  widgets/       # Составные части страницы из нескольких features/entities
  App.tsx        # Корневая композиция приложения
  main.tsx       # Точка входа (инициализация React)
```

Примечания:

- **Стили** — через CSS Modules для изоляции классов (`*.module.css`).
- **Типы** — строгая типизация на уровне пропсов, состояния и бизнес-логики.
- **Граница ответственности** — бизнес-правила и проверки вынесены из компонентов UI.

---

## На что обратить внимание на ревью кода

- **Чистая архитектура FSD**
  - Корректное разложение по слоям `entities/features/widgets/shared`
  - Минимальные и явные public API слайсов

- **Безопасность типов TypeScript**
  - Использование точных типов вместо `any`
  - Предикаты, типы для состояния и данных игры, защита от невалидных состояний
