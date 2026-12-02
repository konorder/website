# Jekyll Site for GitHub Pages

Готовый сайт для размещения на GitHub Pages.

## Структура проекта

```
jekyll-site/
├── _config.yml              # Настройки Jekyll
├── Gemfile                  # Ruby-зависимости
├── _data/
│   ├── contact.yml          # Контакты
│   ├── navigation.yml       # Навигация
│   └── places.yml           # Список объектов
├── _includes/               # Повторяющиеся фрагменты
├── _layouts/
│   └── default.html         # Основной макет
├── assets/
│   ├── css/
│   │   └── style.css        # Стили
│   └── js/
│       ├── calendar.js      # Календарь занятости
│       └── main.js          # Мобильное меню и галерея
├── museum/
│   └── index.html           # Страница музея
├── parkovaya25/
│   ├── images/              # Картинки квартиры
│   │   ├── park25.jpg
│   │   ├── badroom1.jpg
│   │   ├── badroom2.jpg
│   │   ├── badroom3.jpg
│   │   ├── bathroom.jpg
│   │   └── kitchen.jpg
│   └── index.html           # Страница квартиры
└── index.html               # Главная страница
```

## Подготовка к деплою

### 1. Скопировать изображения

Картинки нужно разместить в:
`jekyll-site/parkovaya25/images/`

### 2. Настроить Google Calendar (опционально)

В файле `_config.yml` замените `google_calendar_id` на ваш:
```yaml
google_calendar_id: "your-calendar-id@group.calendar.google.com"
```

### 3. Добавить/изменить объекты

Добавляйте новые объекты в `_data/places.yml` и создавайте папку с `index.html` по аналогии с `parkovaya25/`.

## Деплой на GitHub Pages

### Способ 1: Через repo

1. Создайте новый repo на GitHub
2. Создайте ветку `main` (если нет)
3. Загрузите файлы из `jekyll-site/` в корень repo
4. В настройках repo: Settings → Pages → Source → `main` branch

### Проверка локально

```bash
cd jekyll-site
bundle install
bundle exec jekyll serve
# Откройте http://localhost:4000
```

## Функционал

- ✅ Адаптивный дизайн (mobile-first)
- ✅ Главный экран с карточками объектов
- ✅ Страницы объектов с фотографиями
- ✅ Галерея с лайтбоксом (Fancybox)
- ✅ Календарь занятости (FullCalendar + Google Calendar)
- ✅ Карты Google Maps
- ✅ Мобильное меню
- ✅ SEO-оптимизация

## Технологии

- Jekyll (статический генератор)
- CSS Grid/Flexbox (адаптивная сетка)
- Google Fonts (Roboto + Playfair Display)
- FullCalendar (календарь)
- Fancybox (галерея)
- SVG-иконки
