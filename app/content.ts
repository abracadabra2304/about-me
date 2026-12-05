// Весь текст страницы лежит здесь.
// Чтобы что-то поменять, правьте этот файл: верстку трогать не нужно.

export const links = {
  github: "https://github.com/abracadabra2304",
  linkedin: "https://www.linkedin.com/in/madiyar-yeskendirov-0bbb043bb/",
  telegram: "https://t.me/yes_madik",
  email: "mailto:madik.yeskendirov@gmail.com",
  cv: "/Yeskendirov_Madiyar_CV.pdf",
};

export type Lang = "ru" | "en";

type Project = {
  name: string;
  tag: string;
  stack: string[];
  summary: string;
  features: string[];
  repo?: string;
  // Поставьте true, когда загрузите код в репозиторий: появится ссылка на GitHub
  published?: boolean;
};

type Content = {
  nav: { about: string; interests: string; projects: string; ai: string; learn: string };
  hero: { role: string; intro: string; location: string; cv: string };
  about: { title: string; text: string[] };
  interests: { title: string; items: { name: string; text: string }[] };
  projects: { title: string; note: string; repoLabel: string; soon: string; items: Project[] };
  ai: { title: string; steps: { name: string; text: string }[]; outro: string };
  learn: { title: string; intro: string; items: string[]; goal: string };
  footer: string;
};

const ru: Content = {
  nav: { about: "Обо мне", interests: "Интересы", projects: "Проекты", ai: "Как я работаю с AI", learn: "Чему учусь" },
  hero: {
    role: "Студент по кибербезопасности · начинающий веб-разработчик",
    intro:
      "Учусь на кибербезопасности в Astana IT University и всё больше увлекаюсь веб-разработкой. Мне нравится превращать идею в работающее приложение, особенно вместе с AI-инструментами.",
    location: "Астана, Казахстан",
    cv: "Скачать CV",
  },
  about: {
    title: "Обо мне",
    text: [
      "Я учусь на бакалавриате «Кибербезопасность» в Astana IT University (2024–2027). Пишу на Python и SQL, работаю в Linux, разбираюсь в сетевой безопасности, анализе логов и сканировании уязвимостей (Nmap, Wireshark, Splunk).",
      "Курс по веб-безопасности (XSS, CSRF, cookies, CSP) показал мне, как веб-приложения устроены изнутри. Теперь хочу не только находить в них слабые места, но и самому создавать надёжные продукты.",
    ],
  },
  interests: {
    title: "Интересы",
    items: [
      { name: "Веб-разработка", text: "Как из компонентов, API и базы данных собирается живой продукт, которым пользуются люди." },
      { name: "AI-разработка", text: "Работа с Claude: от идеи до готового приложения за вечер. Учусь ставить задачи так, чтобы AI делал именно то, что нужно." },
      { name: "Веб-безопасность", text: "XSS, CSRF, CSP, безопасные cookies. Хочу, чтобы мои приложения были защищены с первого дня." },
      { name: "Полезные инструменты", text: "Делаю приложения, которые решают мои реальные задачи: подготовка к экзаменам, планирование дня." },
    ],
  },
  projects: {
    title: "Проекты",
    note: "Оба приложения я «навайбкодил» вместе с Claude: формулировал задачу, проверял результат, просил исправить и разбирался в коде.",
    repoLabel: "Код на GitHub",
    soon: "Скоро на GitHub",
    items: [
      {
        name: "Web Security Quiz",
        tag: "Тренажёр к экзамену",
        stack: ["Python", "Tkinter", "JSON"],
        summary:
          "Десктопное приложение для подготовки к финальному экзамену по веб-безопасности. Внутри 49 вопросов в том же виде, что и на реальном тесте.",
        features: [
          "Ответ сразу проверяется: правильный подсвечивается зелёным, ошибка красным",
          "Можно отвечать с клавиатуры (1–5 / A–E, Enter)",
          "В конце показываются результат и список ошибок, есть кнопка «Повторить ошибки»",
          "Вопросы и варианты можно перемешивать",
          "Встроенный редактор: добавить, изменить, удалить вопрос; всё хранится в questions.json",
        ],
        repo: "https://github.com/abracadabra2304/web-security-quiz",
        published: false,
      },
      {
        name: "daily.",
        tag: "To-do трекер",
        stack: ["Python", "SQLite", "HTML/CSS/JS", "pywebview", "PyInstaller"],
        summary:
          "Список дел со статистикой. Логика и хранение на Python, интерфейс на HTML/CSS. Открывается в отдельном окне как обычная программа и собирается в .exe.",
        features: [
          "Дела на день с кольцом прогресса («75% · 3 из 4»)",
          "История: невыполненные дела можно перенести на сегодня",
          "Статистика за месяц и год с календарём активности",
          "Автоматические итоги месяца в первый день нового",
          "Тёмный минималистичный дизайн",
        ],
        repo: "https://github.com/abracadabra2304/daily-todo",
        published: false,
      },
      {
        name: "Эта страница",
        tag: "Next.js",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
        summary:
          "Мой первый проект на Next.js. Сделан с помощью Claude Code: страница о себе с переключением языка RU/EN.",
        features: [
          "Весь текст вынесен в отдельный файл content.ts",
          "Переключатель языка — клиентский React-компонент",
          "Деплой на Vercel из GitHub",
        ],
      },
    ],
  },
  ai: {
    title: "Как я работаю с AI",
    steps: [
      { name: "Задача", text: "Описываю, что хочу получить и как это должно работать для пользователя." },
      { name: "Генерация", text: "AI пишет первую версию кода и объясняет решения." },
      { name: "Проверка", text: "Запускаю, тестирую руками, нахожу то, что работает не так." },
      { name: "Итерации", text: "Прошу исправить и улучшить, параллельно читаю код и разбираюсь, как он устроен." },
    ],
    outro:
      "Так тренажёр вырос из «хочу повторить 50 вопросов» до приложения с редактором и повтором ошибок, а to-do список из скрипта в браузере стал отдельной программой.",
  },
  learn: {
    title: "Чему хочу научиться",
    intro: "Хочу вырасти из «вайбкодера» в инженера, который понимает, что делает AI, и выпускает настоящие продукты.",
    items: [
      "Next.js, React и TypeScript — современный фронтенд",
      "Создание полноценных веб-приложений: фронтенд + бэкенд + база данных",
      "Firebase: авторизация пользователей и хранение данных",
      "Stripe: приём платежей и подписки",
      "Фоновые задачи (Trigger.dev) и деплой на Vercel",
      "Командная работа в Git: ветки, pull request, code review",
      "Claude Code как ежедневный инструмент разработки",
      "Безопасность веб-приложений на практике",
    ],
    goal: "Цель — стать AI Product Engineer.",
  },
  footer: "Сделано с помощью Claude Code · Next.js · Vercel",
};

const en: Content = {
  nav: { about: "About", interests: "Interests", projects: "Projects", ai: "How I work with AI", learn: "Learning" },
  hero: {
    role: "Cybersecurity student · aspiring web developer",
    intro:
      "I study cybersecurity at Astana IT University and I'm getting more and more into web development. I love turning an idea into a working app, especially with AI tools.",
    location: "Astana, Kazakhstan",
    cv: "Download CV",
  },
  about: {
    title: "About me",
    text: [
      "I'm a Cybersecurity bachelor's student at Astana IT University (2024–2027). I write Python and SQL, work in Linux, and know network security, log analysis and vulnerability scanning (Nmap, Wireshark, Splunk).",
      "My web security course (XSS, CSRF, cookies, CSP) showed me how web apps work from the inside. Now I want not only to find their weak spots, but to build reliable products myself.",
    ],
  },
  interests: {
    title: "Interests",
    items: [
      { name: "Web development", text: "How components, APIs and a database come together into a real product people use." },
      { name: "AI-assisted development", text: "Building with Claude: from idea to a working app in an evening. Learning to frame tasks so the AI does exactly what's needed." },
      { name: "Web security", text: "XSS, CSRF, CSP, secure cookies. I want my apps to be secure from day one." },
      { name: "Useful tools", text: "I build apps that solve my own real problems: exam prep, planning my day." },
    ],
  },
  projects: {
    title: "Projects",
    note: "I vibe-coded both apps with Claude: I framed the task, tested the result, asked for fixes and read through the code.",
    repoLabel: "Code on GitHub",
    soon: "Coming to GitHub",
    items: [
      {
        name: "Web Security Quiz",
        tag: "Exam trainer",
        stack: ["Python", "Tkinter", "JSON"],
        summary:
          "A desktop app to prepare for my Web Security final exam, with 49 questions exactly as they appeared on the real test.",
        features: [
          "Instant feedback: the correct answer turns green, a wrong one red",
          "Keyboard answering (1–5 / A–E, Enter)",
          "Results screen with a list of mistakes and a “Retry mistakes” button",
          "Shuffle questions and options",
          "Built-in editor to add, edit and delete questions, saved to questions.json",
        ],
        repo: "https://github.com/abracadabra2304/web-security-quiz",
        published: false,
      },
      {
        name: "daily.",
        tag: "To-do tracker",
        stack: ["Python", "SQLite", "HTML/CSS/JS", "pywebview", "PyInstaller"],
        summary:
          "A to-do list with statistics. Logic and storage in Python, UI in HTML/CSS. Runs in its own window like a regular program and builds into an .exe.",
        features: [
          "Daily tasks with a progress ring (“75% · 3 of 4”)",
          "History: move unfinished tasks to today",
          "Monthly and yearly stats with an activity calendar",
          "Automatic month summary on the first day of a new month",
          "Dark minimal design",
        ],
        repo: "https://github.com/abracadabra2304/daily-todo",
        published: false,
      },
      {
        name: "This page",
        tag: "Next.js",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
        summary: "My first Next.js project, built with Claude Code: an about-me page with an RU/EN language switch.",
        features: [
          "All text lives in a separate content.ts file",
          "The language switch is a client React component",
          "Deployed to Vercel from GitHub",
        ],
      },
    ],
  },
  ai: {
    title: "How I work with AI",
    steps: [
      { name: "Task", text: "I describe what I want and how it should work for the user." },
      { name: "Generate", text: "The AI writes a first version and explains its decisions." },
      { name: "Test", text: "I run it, test it by hand and find what doesn't work right." },
      { name: "Iterate", text: "I ask for fixes and improvements while reading the code to understand it." },
    ],
    outro:
      "That's how the quiz grew from “I want to review 50 questions” into an app with an editor and mistake review, and how the to-do list went from a browser script to a standalone program.",
  },
  learn: {
    title: "What I want to learn",
    intro: "I want to grow from a “vibe coder” into an engineer who understands what the AI does and ships real products.",
    items: [
      "Next.js, React and TypeScript for modern frontend",
      "Building full web apps: frontend + backend + database",
      "Firebase: user auth and data storage",
      "Stripe: payments and subscriptions",
      "Background jobs (Trigger.dev) and deploying to Vercel",
      "Team Git workflow: branches, pull requests, code review",
      "Claude Code as an everyday development tool",
      "Web application security in practice",
    ],
    goal: "My goal is to become an AI Product Engineer.",
  },
  footer: "Built with Claude Code · Next.js · Vercel",
};

export const content: Record<Lang, Content> = { ru, en };
