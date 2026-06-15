export type Lang = "en" | "ru";

export const content = {
  brand: { en: "SOVEREIGN/AI", ru: "SOVEREIGN/AI" },
  nav: {
    services: { en: "Services", ru: "Услуги" },
    why: { en: "Why us", ru: "Почему мы" },
    process: { en: "Process", ru: "Процесс" },
    faq: { en: "FAQ", ru: "Вопросы" },
    cta: { en: "Join waitlist", ru: "В вэйтлист" },
  },
  hero: {
    badge: { en: "AI Consulting · Strategy → Deployment", ru: "AI Консалтинг · Стратегия → Внедрение" },
    title: {
      en: ["Bend AI to your", "business — not the other way around."],
      ru: ["Подчините AI вашему", "бизнесу — а не наоборот."],
    },
    sub: {
      en: "We design, deploy and orchestrate custom AI agents, copilots and workflows for ambitious teams worldwide. Private models. Measurable ROI.",
      ru: "Проектируем, внедряем и оркеструем кастомных AI-агентов, копилотов и автоматизации для амбициозных команд по всему миру. Свои модели. Измеримый ROI.",
    },
    primary: { en: "Join the waitlist →", ru: "В вэйтлист →" },
    secondary: { en: "See how it works", ru: "Как это работает" },
  },
  services: {
    title: { en: "What we deliver", ru: "Что мы делаем" },
    eyebrow: { en: "Services / 01", ru: "Услуги / 01" },
    items: [
      {
        icon: "brain",
        title: { en: "AI Strategy & Audit", ru: "AI-стратегия и аудит" },
        desc: {
          en: "We map where AI moves your P&L — not where it looks cool. 30-day roadmap, scored by impact and cost.",
          ru: "Карта, где AI реально двигает выручку — а не где он красив. 30-дневная дорожная карта по импакту и стоимости.",
        },
      },
      {
        icon: "bot",
        title: { en: "Custom AI Agents", ru: "Кастомные AI-агенты" },
        desc: {
          en: "Autonomous agents that handle support, sales, ops and research — wired into your tools, owned by you.",
          ru: "Автономные агенты для поддержки, продаж, операций и ресёрча — встроены в ваши системы, принадлежат вам.",
        },
      },
      {
        icon: "workflow",
        title: { en: "AI Automation & RAG", ru: "AI-автоматизация и RAG" },
        desc: {
          en: "Retrieval pipelines on your private data. Workflows that replace 40+ hours of manual work per week.",
          ru: "RAG-пайплайны на ваших приватных данных. Воркфлоу, заменяющие 40+ часов ручной работы в неделю.",
        },
      },
    ],
  },
  why: {
    eyebrow: { en: "Why us / 02", ru: "Почему мы / 02" },
    title: { en: "Why teams pick Sovereign", ru: "Почему команды выбирают нас" },
    items: [
      {
        title: { en: "Your data, your weights", ru: "Ваши данные, ваши веса" },
        desc: {
          en: "We deploy on infrastructure you control. No training on your data by third parties. Ever.",
          ru: "Разворачиваем на вашей инфраструктуре. Третьи стороны не обучаются на ваших данных. Никогда.",
        },
      },
      {
        title: { en: "Outcomes, not demos", ru: "Результат, а не демо" },
        desc: {
          en: "We ship to production in weeks, with metrics tied to revenue, cost or hours saved — not vibes.",
          ru: "Выкатываем в прод за недели, с метриками на выручку, расходы или сэкономленные часы — не на «вайбы».",
        },
      },
      {
        title: { en: "Model-agnostic", ru: "Не зависим от модели" },
        desc: {
          en: "GPT, Claude, Gemini, Llama, Mistral, your own fine-tune — we route to whatever wins for your task.",
          ru: "GPT, Claude, Gemini, Llama, Mistral, ваш fine-tune — роутим то, что выигрывает на вашей задаче.",
        },
      },
    ],
  },
  results: {
    eyebrow: { en: "Results / 03", ru: "Результаты / 03" },
    title: { en: "Before → after", ru: "Было → стало" },
    items: [
      {
        before: { en: "12 hrs/day on customer triage", ru: "12 ч/день на разбор обращений" },
        after: { en: "AI agent resolves 78% before a human sees it", ru: "AI-агент решает 78% до человека" },
      },
      {
        before: { en: "Sales reps drowning in CRM notes", ru: "Продажники тонут в заметках CRM" },
        after: { en: "Copilot drafts follow-ups, +31% reply rate", ru: "Копилот пишет фоллоу-апы, +31% к ответам" },
      },
      {
        before: { en: "Research team re-reading the same docs", ru: "Аналитики перечитывают одни и те же доки" },
        after: { en: "RAG over 240k pages, answers in <2s", ru: "RAG на 240k страниц, ответ <2 сек" },
      },
    ],
  },
  process: {
    eyebrow: { en: "How we engage / 04", ru: "Как работаем / 04" },
    title: { en: "From signal to shipped", ru: "От сигнала до прод" },
    steps: [
      {
        title: { en: "Discovery call", ru: "Discovery-созвон" },
        desc: {
          en: "45 minutes. We map your workflows, stack and 3 biggest AI-shaped opportunities.",
          ru: "45 минут. Разбираем процессы, стек и 3 главные AI-возможности.",
        },
      },
      {
        title: { en: "Pilot in 2 weeks", ru: "Пилот за 2 недели" },
        desc: {
          en: "We ship one agent or workflow against a measurable KPI. Fixed scope, fixed price.",
          ru: "Запускаем одного агента или воркфлоу под измеримый KPI. Фикс-скоуп, фикс-цена.",
        },
      },
      {
        title: { en: "Scale & own", ru: "Масштаб и передача" },
        desc: {
          en: "We harden, document and hand it over. You own the agents — we stay on retainer when needed.",
          ru: "Доводим до прода, документируем и передаём. Агенты — ваши. Мы на ретейнере по запросу.",
        },
      },
    ],
  },
  faq: {
    eyebrow: { en: "FAQ / 05", ru: "Вопросы / 05" },
    title: { en: "Frequently asked", ru: "Частые вопросы" },
    items: [
      {
        q: { en: "Which models do you work with?", ru: "С какими моделями работаете?" },
        a: {
          en: "OpenAI, Anthropic, Google, Meta Llama, Mistral and private fine-tunes. We route per-task to the model that wins on cost × quality × latency.",
          ru: "OpenAI, Anthropic, Google, Meta Llama, Mistral и приватные fine-tunes. Роутим под задачу — по цене × качеству × латентности.",
        },
      },
      {
        q: { en: "Will my data train someone else's model?", ru: "Будут ли мои данные обучать чужую модель?" },
        a: {
          en: "No. We deploy with zero-retention policies or on infrastructure you own. Your data stays your data.",
          ru: "Нет. Разворачиваем с zero-retention или на вашей инфраструктуре. Ваши данные — только ваши.",
        },
      },
      {
        q: { en: "How fast until I see ROI?", ru: "Когда увижу ROI?" },
        a: {
          en: "Pilot ships in 2 weeks against a single KPI. Most clients hit positive ROI within the first 60 days.",
          ru: "Пилот за 2 недели под один KPI. Большинство клиентов выходят в плюс за первые 60 дней.",
        },
      },
      {
        q: { en: "Do you replace my team?", ru: "Вы заменяете команду?" },
        a: {
          en: "No. We make your team 3–5× more leveraged. Agents handle the grind, humans handle judgment.",
          ru: "Нет. Делаем команду в 3–5× продуктивнее. Агенты — рутина, люди — решения.",
        },
      },
    ],
  },
  waitlist: {
    eyebrow: { en: "Waitlist / 06", ru: "Вэйтлист / 06" },
    title: { en: "Join the Q1 cohort", ru: "В когорту Q1" },
    sub: {
      en: "We take on 6 new clients per quarter. The waitlist gets first pick of slots, locked rates, and a free 45-min strategy session.",
      ru: "Берём 6 клиентов в квартал. Вэйтлист получает первые слоты, зафиксированные ставки и бесплатную 45-мин стратсессию.",
    },
    slotsLabel: { en: "Slots left this quarter", ru: "Свободных слотов в этом квартале" },
    slots: 3,
    onWaitlistLabel: { en: "On waitlist", ru: "В вэйтлисте" },
    onWaitlistCount: 247,
    fields: {
      email: { en: "Work email", ru: "Рабочий email" },
      name: { en: "Your name", ru: "Ваше имя" },
      company: { en: "Company", ru: "Компания" },
      role: { en: "Your role", ru: "Ваша роль" },
    },
    submit: { en: "Reserve my slot →", ru: "Забронировать слот →" },
    submitting: { en: "Reserving…", ru: "Бронируем…" },
    success: { en: "You're in. We'll reach out within 48 hours.", ru: "Вы в списке. Напишем в течение 48 часов." },
    successQueue: { en: "Your queue number", ru: "Ваш номер в очереди" },
    privacy: {
      en: "We respond to every signup personally. No automated drip, ever.",
      ru: "Отвечаем лично каждому. Никаких авторассылок.",
    },
    full: {
      title: { en: "Q1 cohort is full", ru: "Когорта Q1 закрыта" },
      sub: {
        en: "All 6 slots are taken. Join the waitlist and we'll open Q2 first to you.",
        ru: "Все 6 слотов заняты. Запишитесь — Q2 откроем для вас первыми.",
      },
    },
    errors: {
      generic: { en: "Something went wrong. Please try again.", ru: "Что-то пошло не так. Попробуйте ещё раз." },
      full: { en: "All slots were just taken.", ru: "Все слоты только что заняли." },
      duplicate: { en: "This email is already on the waitlist.", ru: "Этот email уже в вэйтлисте." },
      rate_limited: {
        en: "Too many attempts. Please try again in an hour.",
        ru: "Слишком много попыток. Попробуйте через час.",
      },
      too_fast: {
        en: "Please wait a few seconds before retrying.",
        ru: "Подождите пару секунд перед повторной отправкой.",
      },
      name: { en: "Enter your name (min 2 chars)", ru: "Введите имя (мин 2 символа)" },
      company: { en: "Enter your company (min 2 chars)", ru: "Введите компанию (мин 2 символа)" },
      email: { en: "Enter a valid work email", ru: "Введите корректный email" },
      role: { en: "Enter your role (min 2 chars)", ru: "Введите вашу роль (мин 2 символа)" },
    },
    viewQueue: { en: "View full waitlist →", ru: "Посмотреть весь вэйтлист →" },
  },

  queue: {
    title: { en: "Q1 cohort is full — see the queue", ru: "Когорта Q1 заполнена — очередь" },
    sub: {
      en: "All 6 production slots are taken. Below is everyone holding a queue position for Q2. Your position is locked the moment you sign up.",
      ru: "Все 6 слотов закрыты. Ниже все, кто держит позицию в очереди на Q2. Позиция фиксируется в момент регистрации.",
    },
    headers: {
      position: { en: "#", ru: "№" },
      who: { en: "Who", ru: "Кто" },
      company: { en: "Company", ru: "Компания" },
      role: { en: "Role", ru: "Роль" },
      joined: { en: "Joined", ru: "Зашёл" },
    },
    placeholder: {
      en: "Earlier signups are hidden for privacy. Only recent live entries are shown.",
      ru: "Ранние записи скрыты для приватности. Показываем только недавние живые заявки.",
    },
    backHome: { en: "← Back home", ru: "← На главную" },
    joinAgain: { en: "Q2 waitlist opens soon — get notified", ru: "Q2-вэйтлист откроется скоро — подпишитесь" },
    emptyLive: { en: "No live entries yet — be the first.", ru: "Пока нет живых записей — будьте первым." },
  },

  finalCta: {
    eyebrow: { en: "Or just talk", ru: "Или просто пообщаемся" },
    title: { en: "Prefer a 30-min call?", ru: "Хотите 30-мин созвон?" },
    sub: {
      en: "No pitch deck. We'll look at your stack, find one AI win, and tell you how to ship it — even without us.",
      ru: "Без презентаций. Посмотрим стек, найдём одну AI-возможность и скажем, как её закрыть — даже без нас.",
    },
    button: { en: "Message on Telegram →", ru: "Написать в Telegram →" },
    emailPlaceholder: { en: "Your email", ru: "Ваш email" },
    emailButton: { en: "Book the call", ru: "Записаться" },
  },
  video: {
    eyebrow: { en: "Watch / 90 sec", ru: "Видео / 90 сек" },
    title: { en: "AI that ships, not slides", ru: "AI, который работает, а не на слайдах" },
    sub: {
      en: "90 seconds on how we take a fuzzy goal and turn it into an agent in production.",
      ru: "90 секунд про то, как мы превращаем размытую цель в агента в проде.",
    },
    caption: { en: "Strategy. Agents. Shipped.", ru: "Стратегия. Агенты. В проде." },
  },
  underVideo: {
    eyebrow: { en: "What you get / 07", ru: "Что получаете / 07" },
    title: { en: "Quiet, owned, compounding", ru: "Тихо, своё, нарастающее" },
    items: [
      { k: { en: "Agents in prod", ru: "Агентов в проде" }, v: "120+" },
      { k: { en: "Pilot to ship", ru: "Пилот → прод" }, v: { en: "14d", ru: "14д" } },
      { k: { en: "Avg. hours saved/wk", ru: "Экономия часов/нед" }, v: "42" },
      { k: { en: "Data leaks", ru: "Утечек данных" }, v: { en: "Zero", ru: "Ноль" } },
    ],
  },
  footer: {
    tagline: {
      en: "AI consulting for ambitious teams — strategy, agents, deployment. Worldwide.",
      ru: "AI-консалтинг для амбициозных команд — стратегия, агенты, внедрение. По всему миру.",
    },
    rights: { en: "All rights reserved", ru: "Все права защищены" },
    columns: {
      product: { en: "Services", ru: "Услуги" },
      company: { en: "Company", ru: "Компания" },
      contact: { en: "Contact", ru: "Контакты" },
    },
    links: {
      services: { en: "Services", ru: "Услуги" },
      process: { en: "Process", ru: "Процесс" },
      faq: { en: "FAQ", ru: "Вопросы" },
      about: { en: "Why us", ru: "Почему мы" },
      results: { en: "Results", ru: "Результаты" },
      privacy: { en: "Privacy", ru: "Конфиденциальность" },
      email: "hello@sovereign.ai",
      telegram: "@sovereign_ai",
    },
  },
} as const;
