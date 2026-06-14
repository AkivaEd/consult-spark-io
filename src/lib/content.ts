export type Lang = "en" | "ru";

export const content = {
  nav: {
    services: { en: "Services", ru: "Услуги" },
    why: { en: "Why Own", ru: "Почему своё" },
    process: { en: "Process", ru: "Процесс" },
    faq: { en: "FAQ", ru: "Вопросы" },
    cta: { en: "Free audit", ru: "Бесплатный разбор" },
  },
  hero: {
    badge: { en: "Independent infrastructure consulting", ru: "Консалтинг по независимой инфраструктуре" },
    title: {
      en: ["Websites, security and CRM —", "all on your own"],
      ru: ["Сайты, защита и CRM —", "всё на своём"],
    },
    sub: {
      en: "Self-hosted websites, private VPN and CRM for small business. Your data stays under your control. Worldwide.",
      ru: "Сайты, личный VPN и CRM для малого бизнеса на своей инфраструктуре. Ваши данные — под вашим контролем.",
    },
    primary: { en: "Get a free audit →", ru: "Бесплатный разбор →" },
    secondary: { en: "How it works", ru: "Как это работает" },
  },
  services: {
    title: { en: "How I help", ru: "Чем помогаю" },
    eyebrow: { en: "Services / 01", ru: "Услуги / 01" },
    items: [
      {
        icon: "globe",
        title: { en: "Website or landing in 1–2 days", ru: "Сайт или лендинг за 1–2 дня" },
        desc: {
          en: "Fast, mobile-first pages on infrastructure you own — no platform lock-in.",
          ru: "Быстрые мобильные страницы на вашей инфраструктуре — без привязки к платформам.",
        },
      },
      {
        icon: "shield",
        title: { en: "Data & access protection (private VPN)", ru: "Защита данных и доступов (свой VPN)" },
        desc: {
          en: "Your own VPN and secure access. Nobody can switch you off from the outside.",
          ru: "Свой VPN и безопасные доступы. Никто не отключит вас «сверху».",
        },
      },
      {
        icon: "folders",
        title: { en: "Order in clients — CRM tailored to you", ru: "Порядок в клиентах — CRM под вас" },
        desc: {
          en: "A CRM shaped around your workflow, not a generic SaaS billing you forever.",
          ru: "CRM под ваш процесс, а не универсальная подписка с вечным счётом.",
        },
      },
    ],
  },
  why: {
    eyebrow: { en: "Why own / 02", ru: "Почему своё / 02" },
    title: { en: "Why your own, not someone else's services", ru: "Почему своё, а не чужие сервисы" },
    items: [
      {
        title: { en: "Data doesn't leak to third parties", ru: "Данные не уходят третьим лицам" },
        desc: {
          en: "Everything lives on infrastructure you fully control.",
          ru: "Всё живёт на инфраструктуре, которой управляете вы.",
        },
      },
      {
        title: { en: "Account won't be cut off from above", ru: "Аккаунт не отключат «сверху»" },
        desc: {
          en: "No platform decision, sanction or policy change takes your business offline.",
          ru: "Ни одно решение платформы не выключит ваш бизнес.",
        },
      },
      {
        title: { en: "Built around your task", ru: "Всё настроено под вашу задачу" },
        desc: {
          en: "No templates you have to fit into. The system fits you.",
          ru: "Никаких шаблонов, в которые нужно вписываться. Система — под вас.",
        },
      },
    ],
  },
  results: {
    eyebrow: { en: "Results / 03", ru: "Результаты / 03" },
    title: { en: "Before → after", ru: "Было → стало" },
    items: [
      {
        before: { en: "Site down for days after a platform ban", ru: "Сайт лежал днями после блокировки платформы" },
        after: { en: "Self-hosted in 48h, zero downtime since", ru: "Своё за 48 часов, без простоев" },
      },
      {
        before: { en: "Client data scattered across 4 services", ru: "Клиенты разбросаны по 4 сервисам" },
        after: { en: "Single private CRM, one source of truth", ru: "Одна своя CRM, один источник правды" },
      },
      {
        before: { en: "Team using public VPN with leaked logins", ru: "Команда на публичном VPN с утечками" },
        after: { en: "Private VPN, role-based access, no leaks", ru: "Свой VPN, доступы по ролям, без утечек" },
      },
    ],
  },
  process: {
    eyebrow: { en: "How to start / 04", ru: "Как начать / 04" },
    title: { en: "How to start", ru: "Как начать" },
    steps: [
      {
        title: { en: "Free audit", ru: "Бесплатный разбор" },
        desc: {
          en: "We look at your current stack and risks. 30 minutes, no pitch.",
          ru: "Смотрим текущую инфраструктуру и риски. 30 минут, без презентаций.",
        },
      },
      {
        title: { en: "Plan for your task", ru: "План под вашу задачу" },
        desc: {
          en: "A concrete plan with timing, tools and cost — fixed up front.",
          ru: "Конкретный план со сроками, инструментами и стоимостью.",
        },
      },
      {
        title: { en: "Launch & support", ru: "Запуск и сопровождение" },
        desc: {
          en: "We ship it, hand it over and stay on call when you need us.",
          ru: "Запускаем, передаём и остаёмся на связи, когда нужно.",
        },
      },
    ],
  },
  faq: {
    eyebrow: { en: "FAQ / 05", ru: "Вопросы / 05" },
    title: { en: "Frequently asked", ru: "Частые вопросы" },
    items: [
      {
        q: { en: "How much does a website for small business cost?", ru: "Сколько стоит сайт для малого бизнеса?" },
        a: {
          en: "A landing starts around $600. Full site with CMS — from $1,500. Fixed price after the audit.",
          ru: "Лендинг — от $600. Сайт с CMS — от $1,500. Фиксированная цена после разбора.",
        },
      },
      {
        q: { en: "How is a private VPN better than a regular one?", ru: "Чем свой VPN лучше обычного?" },
        a: {
          en: "It's only yours. No shared IPs, no logs sold, no service shutting you off.",
          ru: "Он только ваш. Без общих IP, без продаваемых логов, без чужих отключений.",
        },
      },
      {
        q: { en: "Why does a small business need CRM?", ru: "Зачем малому бизнесу CRM?" },
        a: {
          en: "Because lost clients cost more than the CRM. One place for every conversation, deal and follow-up.",
          ru: "Потерянный клиент стоит дороже CRM. Одно место для всех контактов, сделок и напоминаний.",
        },
      },
      {
        q: { en: "How fast can a landing go live?", ru: "Как быстро можно запустить лендинг?" },
        a: {
          en: "1–2 working days from approved structure to live URL.",
          ru: "1–2 рабочих дня от утверждённой структуры до публикации.",
        },
      },
    ],
  },
  finalCta: {
    eyebrow: { en: "Let's talk", ru: "Поговорим" },
    title: { en: "Get a free audit", ru: "Получите бесплатный разбор" },
    sub: {
      en: "30 minutes. We'll show you exactly where you depend on someone else — and what to do about it.",
      ru: "30 минут. Покажем, где вы зависите от чужих сервисов — и что с этим делать.",
    },
    button: { en: "Message on Telegram →", ru: "Написать в Telegram →" },
    emailPlaceholder: { en: "Your email", ru: "Ваш email" },
    emailButton: { en: "Send", ru: "Отправить" },
  },
  video: {
    eyebrow: { en: "Watch / 90 sec", ru: "Видео / 90 сек" },
    title: { en: "Your infrastructure, in motion", ru: "Ваша инфраструктура в движении" },
    sub: {
      en: "A 90-second look at how independent setups stay online while platforms churn.",
      ru: "90 секунд про то, как своё остаётся в строю, пока платформы лихорадит.",
    },
    caption: { en: "Self-hosted. Encrypted. Yours.", ru: "Своё. Зашифровано. Под вашим контролем." },
  },
  underVideo: {
    eyebrow: { en: "What you get / 06", ru: "Что получаете / 06" },
    title: { en: "Calm, owned, online", ru: "Спокойно, своё, в онлайне" },
    items: [
      { k: { en: "Uptime", ru: "Аптайм" }, v: "99.98%" },
      { k: { en: "Avg. launch", ru: "Запуск" }, v: { en: "48h", ru: "48ч" } },
      { k: { en: "Data residency", ru: "Где данные" }, v: { en: "You choose", ru: "Вы выбираете" } },
      { k: { en: "Lock-in", ru: "Привязка" }, v: { en: "None", ru: "Нет" } },
    ],
  },
  footer: {
    tagline: {
      en: "Independent infrastructure for small business — worldwide.",
      ru: "Независимая инфраструктура для малого бизнеса — по всему миру.",
    },
    rights: { en: "All rights reserved", ru: "Все права защищены" },
    columns: {
      product: { en: "Product", ru: "Продукт" },
      company: { en: "Company", ru: "Компания" },
      contact: { en: "Contact", ru: "Контакты" },
    },
    links: {
      services: { en: "Services", ru: "Услуги" },
      process: { en: "Process", ru: "Процесс" },
      faq: { en: "FAQ", ru: "Вопросы" },
      about: { en: "About", ru: "О нас" },
      results: { en: "Results", ru: "Результаты" },
      privacy: { en: "Privacy", ru: "Конфиденциальность" },
      email: "hello@sovereign.co",
      telegram: "@sovereign_co",
    },
  },
} as const;

