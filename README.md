# Madiyar Yeskendirov — обо мне

Страница о себе на **Next.js + TypeScript + Tailwind CSS**, сделана с помощью Claude Code.

## Запуск у себя

Нужен [Node.js](https://nodejs.org) (версия LTS).

```bash
npm install      # один раз: скачать зависимости
npm run dev      # открыть http://localhost:3000
```

## Где что лежит

| Файл | Что внутри |
|---|---|
| `app/content.ts` | **Весь текст страницы** (RU и EN), ссылки, проекты |
| `app/components/Profile.tsx` | Вёрстка страницы и переключатель языка |
| `app/layout.tsx` | Заголовок вкладки, шрифты |
| `app/globals.css` | Цвета и шрифты темы |
| `public/Yeskendirov_Madiyar_CV.pdf` | CV для кнопки «Скачать CV» |

Когда загрузите проект на GitHub, откройте `app/content.ts` и поставьте `published: true`
у этого проекта (в обоих языках). На странице появится ссылка «Код на GitHub».

## Деплой

Проект выложен на [Vercel](https://vercel.com): каждый `git push` в `main` обновляет сайт автоматически.
