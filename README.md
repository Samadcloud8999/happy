# Birthday Roast Site

Одностраничный сайт-поздравление на Vite + React. Все работает статично и готово для деплоя на Vercel.

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

Папка сборки появится в `dist/`.

## Как заменить тексты

Открой `src/content.js` и поменяй:

- `friendName`, `heroTitle`, `heroSubtitle`;
- подписи к фото в массиве `photos`;
- подписи к видео в массиве `videos`;
- тексты камеры в `scanner`.

## Как заменить фото

Фотографии лежат в `public/photos/` и называются `photo1.jpg`, `photo2.jpg` и так далее.

Можно просто заменить файлы с теми же именами. Если добавляешь новые фото, положи их в `public/photos/` и добавь новый объект в массив `photos` в `src/content.js`.

## Как заменить видео

Видео лежат в `public/videos/`:

- `video1.mp4`
- `video2.mp4`

Замени файлы с теми же именами или добавь новые видео и пропиши их в массиве `videos` в `src/content.js`.

## Деплой на Vercel

Вариант через сайт:

1. Загрузи проект в GitHub.
2. Открой [vercel.com](https://vercel.com).
3. Нажми `Add New Project`.
4. Выбери репозиторий.
5. Framework Preset: `Vite`.
6. Build Command: `npm run build`.
7. Output Directory: `dist`.
8. Нажми `Deploy`.

Вариант через CLI:

```bash
npm install -g vercel
vercel
vercel --prod
```

## Важно про камеру

Камера работает только на `https` или на `localhost`. На Vercel будет нормально, потому что там сайт открывается по HTTPS.
