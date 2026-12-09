# TuningOne

Уебсайт за TuningOne — монтаж на автомобилно фолио и затъмняване на стъкла, София.

## Структура

```
├── index.html              # Основна страница
├── cookies.html            # Политика за бисквитките
├── css/
│   └── style.css           # Стилове
├── js/
│   └── main.js             # Анимации, меню, услуги, галерия, форма за поръчка, AI чат
├── assets/images/
│   ├── brand/              # Лого
│   ├── hero/               # Фон на началната секция
│   ├── about/              # Снимка „За нас“
│   ├── services/           # Снимки към всяка услуга
│   ├── gallery/            # Галерия
│   └── reviews/            # Снимки на клиенти
├── server/                 # Backend за AI асистента (Express, хостван в Render)
└── robots.txt
```

## Локално стартиране

```bash
npx serve .
```

Backend-ът за AI чата е описан в [`server/README.md`](server/README.md). Адресът му се задава в `AI_BACKEND_URL` в `js/main.js`.

## Плавен скрол

`js/smooth-scroll.js` включва [Lenis](https://github.com/darkroomengineering/lenis) (зарежда се от jsDelivr, версия 1.3.27).
Колелцето на мишката плъзга страницата плавно, а връзките към секции, стрелката надолу и „Нагоре“ използват `smoothScrollTo()`.
Прозорците, формата, AI чатът и бисквитките скролват нормално вътре в себе си (списъкът е в `OWN_SCROLL`).
При включено „намалено движение“ Lenis не се стартира.

## Бисквитки

`js/cookies.js` показва банер за съгласие и пази избора в `localStorage` (`tuningone-consent`).
Ако добавиш Google Analytics или Facebook Pixel, зареди ги само след съгласие:

```js
onConsent('analytics', function () { /* Google Analytics */ });
onConsent('marketing', function () { /* Facebook Pixel */ });
```

След това добави новите бисквитки в таблицата в `cookies.html`.

## След промяна в CSS или JS

Браузърите кешират `css/style.css` и `js/main.js`. След промяна обнови версията в `index.html`, за да видят посетителите новото веднага:

```bash
v=$(cat css/style.css js/main.js | md5sum | cut -c1-8)
sed -i "s|style.css?v=[^\"]*|style.css?v=$v|; s|main.js?v=[^\"]*|main.js?v=$v|" index.html
```

## Технологии

HTML5, CSS3, чист JavaScript · Montserrat (Google Fonts) · Tabler Icons · Node.js/Express за AI backend-а
