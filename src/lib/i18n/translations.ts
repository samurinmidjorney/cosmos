export type Lang = 'en' | 'ru';

type Dict = Record<string, string>;

const en: Dict = {
  // Header
  'header.rules': 'Rules',
  'header.about': 'About',
  'header.archive': 'Galaxy archive',
  'header.sound': 'Sound',
  'header.lang': 'Switch language',
  'header.settings': 'Settings',

  // Settings
  'settings.title': 'Settings',
  'settings.preferences': 'Preferences',
  'settings.notifications': 'Notifications',
  'settings.notifications.desc': 'Native push when a session ends in a background tab.',
  'settings.notifications.enable': 'Enable',
  'settings.notifications.granted': 'Granted',
  'settings.notifications.denied': 'Denied — allow in browser',
  'settings.notifications.unsupported': 'Not supported',
  'settings.language': 'Language',
  'settings.reducedMotion': 'Reduced motion',
  'settings.reducedMotion.auto': 'Auto',
  'settings.reducedMotion.on': 'On',
  'settings.reducedMotion.off': 'Off',
  'settings.auto3DRotate': 'Auto-rotate 3D camera',
  'settings.autoStartBreak': 'Auto-start Orbit after Focus',
  'settings.uiClicks': 'Button click sounds',
  'settings.danger': 'Danger zone',
  'settings.reset.archive': 'Wipe galaxy archive',
  'settings.reset.archive.desc': 'Delete all preserved galaxies. Keeps progression.',
  'settings.reset.archive.confirm': 'Delete all preserved galaxies? This cannot be undone.',
  'settings.reset.archive.btn': 'Wipe archive',
  'settings.reset.all': 'Reset all progress',
  'settings.reset.all.desc': 'Wipe stardust, particles, missions, achievements, archive — everything except language and sound.',
  'settings.reset.all.confirm': 'Reset ALL progress? This cannot be undone.',
  'settings.reset.all.btn': 'Reset everything',

  // Archive
  'archive.delete': 'Delete galaxy',
  'archive.confirmDelete': 'Delete this galaxy? This cannot be undone.',

  // Footer
  'footer.dormant': 'LOCAL ENVIRONMENT ACTIVE',
  'footer.session': 'SESSION',
  'footer.entropy': 'COSMIC ENTROPY',

  // Timer
  'timer.focus': 'FOCUS',
  'timer.orbit': 'ORBIT',
  'timer.distract.label': 'Distractions',
  'timer.distract.on': 'ON',
  'timer.distract.off': 'OFF',
  'timer.distract.tooltip': 'When ON, switching tabs triggers a solar flare. Turn OFF if your work is in another app.',

  // Tabs
  'tab.status': 'Status',
  'tab.missions': 'Missions',
  'tab.shop': 'Shop',

  // Status labels
  'status.stage': 'Stage',
  'status.starType': 'Star Type',
  'status.progress': 'Progress',
  'status.stardust': 'Stardust (system)',
  'status.particles': 'Particles',
  'status.maturity': 'Maturity Level',
  'status.lifetime': 'Lifetime Stardust',
  'status.stability': 'Stability',
  'status.session': 'Session',
  'status.streak': 'Streak',
  'status.streakDays': 'days',
  'status.totalSessions': 'Sessions Total',
  'status.perfectRuns': 'Perfect Runs',
  'status.focusMinutes': 'Focus Minutes',
  'status.devTools': 'DEV TOOLS',
  'status.reset': 'Reset',
  'status.confirmReset': 'Reset all progress?',

  // Stage names
  'stage.0': 'Dust Cloud',
  'stage.1': 'Core',
  'stage.2': 'Protoplanet',
  'stage.3': 'Planet',
  'stage.4': 'System',
  'stage.5': 'Constellation',
  'stage.6': 'Galaxy',

  // Session statuses
  'session.idle': 'IDLE',
  'session.work': 'WORK',
  'session.break': 'BREAK',
  'session.paused': 'PAUSED',
  'session.eclipsed': 'ECLIPSED',
  'session.recovering': 'RECOVERING',

  // Scene corner status
  'scene.dormant': 'System dormant',
  'scene.aligned': 'System aligned',
  'scene.coast': 'Orbital coast',
  'scene.paused': 'Paused',
  'scene.eclipsed': 'Eclipsed',
  'scene.distract': 'I got distracted',
  'scene.eclipseBanner': 'System eclipsed',
  'scene.dragToOrbit': 'Drag to orbit · scroll to zoom',

  // Flare banners
  'flare.1': 'Solar wind detected',
  'flare.2': 'Solar flare incident',
  'flare.3': 'Severe disturbance — return to system',
  'flare.4': 'Critical interference — system at risk',

  // Missions
  'missions.daily': 'DAILY',
  'missions.daily.desc': 'Resets at midnight',
  'missions.weekly': 'WEEKLY',
  'missions.weekly.desc': 'Resets Monday',
  'missions.monthly': 'MONTHLY',
  'missions.monthly.desc': 'Resets 1st of month',
  'missions.achievements': 'ACHIEVEMENTS',
  'missions.claim': 'Claim',
  'missions.claimed': 'Claimed',

  // Shop
  'shop.nextGoal': 'NEXT GOAL',
  'shop.more': 'more',
  'shop.cat.gravitational': 'Gravity',
  'shop.cat.orbital': 'Orbital',
  'shop.cat.phenomena': 'Events',
  'shop.cat.background': 'Backdrop',
  'shop.cat.star': 'Stars',
  'shop.active': 'Active',
  'shop.equip': 'Equip',
  'shop.owned': 'Owned',
  'shop.locked': 'Requires earlier',
  'shop.lvl': 'LVL',

  // Sound
  'sound.volume': 'VOLUME',
  'sound.preset.silent': 'Silent',
  'sound.preset.silent.desc': 'No audio',
  'sound.preset.cosmic-garden': 'Cosmic Garden',
  'sound.preset.cosmic-garden.desc': 'Pink noise + gentle pings',
  'sound.preset.stellar-rain': 'Stellar Rain',
  'sound.preset.stellar-rain.desc': 'Atmospheric rain',
  'sound.preset.solar-wind': 'Solar Wind',
  'sound.preset.solar-wind.desc': 'Drifting brown noise',
  'sound.preset.deep-space': 'Deep Space',
  'sound.preset.deep-space.desc': 'Sustained drone',
  'sound.preset.stellar-chimes': 'Stellar Chimes',
  'sound.preset.stellar-chimes.desc': 'Generative bells',

  // Galaxy archive
  'archive.title': 'Galaxy Archive',
  'archive.preserveText': 'Current system has reached Galaxy stage.',
  'archive.preserveBtn': 'Preserve & Begin New',
  'archive.empty': 'No preserved galaxies yet.',
  'archive.sessions': 'sessions',
  'archive.flares': 'flares',

  // Drop banners
  'drop.particles': 'Particles',
  'drop.cosmic': 'Cosmic find',
  'drop.legendary': 'Legendary',

  // About
  'about.title': 'About Cosmodoro',
  'about.tagline': 'A minimalist focus app. Pomodoro reimagined as the formation of a galaxy.',
  'about.kicker': 'Free · Made with love',
  'about.madeBy': 'Made by',
  'about.authorName': 'Roman Samurin',
  'about.channel': 'Personal Telegram channel',
  'about.channelDesc': 'Notes on design and AI',
  'about.creditsText': '3D planet textures by Solar System Scope, CC BY 4.0.',

  // Rules
  'rules.title': 'How it works',
  'rules.idea': 'The idea',
  'rules.ideaText': 'Cosmodoro is a focus timer that turns your concentrated work into a growing solar system. Every minute you focus contributes to the formation of a star, planets, moons and entire galaxies.',
  'rules.timer': 'The timer',
  'rules.timerText': 'FOCUS sessions earn rewards. ORBIT is a break — recover, no penalty for distractions. Choose 25, 50, or 90 minutes depending on your task.',
  'rules.resources': 'Resources',
  'rules.res.stardust': 'Stardust — accumulates from focused minutes, drives the growth of your system through 7 stages: Dust → Core → Protoplanet → Planet → System → Constellation → Galaxy.',
  'rules.res.particles': 'Particles — currency for the shop. Buy planets, moons, comets, backgrounds, new star types.',
  'rules.flares': 'Solar flares — for browser-based work only',
  'rules.flaresIntro': 'This feature is OFF by default. Turn it on only if your actual work happens in this browser (writing in Google Docs, designing in Figma, research). When enabled, switching tabs or hiding the window triggers a solar flare:',
  'rules.flares.0': '0-3 sec — nothing happens, you’re free to glance away.',
  'rules.flares.1': '3-10 sec — solar wind, light disturbance.',
  'rules.flares.2': '10-30 sec — moderate flare, orbits start to wobble.',
  'rules.flares.3': '30-60 sec — severe flare, system loses light.',
  'rules.flares.4': '60+ sec — critical, orbital bodies may break free.',
  'rules.flaresOutro': 'Come back and the flare passes. One distraction does not destroy your run — you can still earn Particles for surviving the storm. If you’re working in another app (VS Code, Figma desktop, etc.) — keep distraction tracking OFF and use Cosmodoro as a pure timer with cosmic visuals.',
  'rules.eclipse': 'Eclipsed state',
  'rules.eclipseText': 'If Stability drops to zero, the system enters an Eclipse. No rewards while eclipsed, but it always recovers — either after 60 seconds or 30 seconds after you return to the tab. Nothing is permanent.',
  'rules.stars': 'Star types & growth',
  'rules.starsText1': 'Lifetime Stardust unlocks new star types: Red Giant, White Dwarf, Blue Giant, Neutron Star, Binary System, and finally a Black Hole. Each changes the lighting and feel of your scene without resetting progress.',
  'rules.starsText2': 'Once your system reaches the Galaxy stage, you can preserve it in the archive and start a new system — keeping all your upgrades, levels, and unlocked star types.',
  'rules.missions': 'Missions',
  'rules.missionsText': 'Daily, weekly, and monthly missions reward consistency. Achievements track lifetime milestones. Random drops can occur after sessions — some are legendary and only obtainable through play.',
  'rules.privacy': 'Privacy',
  'rules.privacyText': 'Everything runs in your browser. No accounts, no servers, no tracking, no analytics. Distraction detection uses the Page Visibility API only — no camera, no microphone, no permissions. Your progress is stored locally and never leaves your device.',
};

const ru: Dict = {
  // Header
  'header.rules': 'Правила',
  'header.about': 'О приложении',
  'header.archive': 'Архив галактик',
  'header.sound': 'Звук',
  'header.lang': 'Сменить язык',
  'header.settings': 'Настройки',

  // Settings
  'settings.title': 'Настройки',
  'settings.preferences': 'Предпочтения',
  'settings.notifications': 'Уведомления',
  'settings.notifications.desc': 'Системный пуш, когда сессия заканчивается в фоновой вкладке.',
  'settings.notifications.enable': 'Включить',
  'settings.notifications.granted': 'Включены',
  'settings.notifications.denied': 'Запрещены — разрешите в браузере',
  'settings.notifications.unsupported': 'Не поддерживается',
  'settings.language': 'Язык',
  'settings.reducedMotion': 'Уменьшенная анимация',
  'settings.reducedMotion.auto': 'Авто',
  'settings.reducedMotion.on': 'Вкл',
  'settings.reducedMotion.off': 'Выкл',
  'settings.auto3DRotate': 'Авто-вращение 3D-камеры',
  'settings.autoStartBreak': 'Авто-старт Orbit после Focus',
  'settings.uiClicks': 'Звук щелчков кнопок',
  'settings.danger': 'Опасная зона',
  'settings.reset.archive': 'Очистить архив галактик',
  'settings.reset.archive.desc': 'Удалить все сохранённые галактики. Прогрессия останется.',
  'settings.reset.archive.confirm': 'Удалить все сохранённые галактики? Действие необратимо.',
  'settings.reset.archive.btn': 'Очистить архив',
  'settings.reset.all': 'Сбросить весь прогресс',
  'settings.reset.all.desc': 'Звёздная пыль, частицы, миссии, достижения, архив — всё, кроме языка и звука.',
  'settings.reset.all.confirm': 'Сбросить ВЕСЬ прогресс? Действие необратимо.',
  'settings.reset.all.btn': 'Сбросить всё',

  // Archive
  'archive.delete': 'Удалить галактику',
  'archive.confirmDelete': 'Удалить эту галактику? Действие необратимо.',

  // Footer
  'footer.dormant': 'ЛОКАЛЬНАЯ СРЕДА АКТИВНА',
  'footer.session': 'СЕССИЯ',
  'footer.entropy': 'КОСМИЧЕСКАЯ ЭНТРОПИЯ',

  // Timer
  'timer.focus': 'ФОКУС',
  'timer.orbit': 'ОРБИТА',
  'timer.distract.label': 'Отвлечения',
  'timer.distract.on': 'ВКЛ',
  'timer.distract.off': 'ВЫКЛ',
  'timer.distract.tooltip': 'Если ВКЛ — при уходе на другую вкладку начинается солнечная вспышка. Выключи, если работаешь в другом приложении.',

  // Tabs
  'tab.status': 'Статус',
  'tab.missions': 'Миссии',
  'tab.shop': 'Магазин',

  // Status
  'status.stage': 'Стадия',
  'status.starType': 'Тип звезды',
  'status.progress': 'Прогресс',
  'status.stardust': 'Звёздная пыль',
  'status.particles': 'Частицы',
  'status.maturity': 'Уровень зрелости',
  'status.lifetime': 'Накоплено всего',
  'status.stability': 'Стабильность',
  'status.session': 'Сессия',
  'status.streak': 'Серия',
  'status.streakDays': 'дн.',
  'status.totalSessions': 'Всего сессий',
  'status.perfectRuns': 'Чистых сессий',
  'status.focusMinutes': 'Минут фокуса',
  'status.devTools': 'DEV-ИНСТРУМЕНТЫ',
  'status.reset': 'Сброс',
  'status.confirmReset': 'Сбросить весь прогресс?',

  // Stage names
  'stage.0': 'Облако пыли',
  'stage.1': 'Ядро',
  'stage.2': 'Протопланета',
  'stage.3': 'Планета',
  'stage.4': 'Система',
  'stage.5': 'Созвездие',
  'stage.6': 'Галактика',

  // Session statuses
  'session.idle': 'ОЖИДАНИЕ',
  'session.work': 'РАБОТА',
  'session.break': 'ПЕРЕРЫВ',
  'session.paused': 'ПАУЗА',
  'session.eclipsed': 'ЗАТМЕНИЕ',
  'session.recovering': 'ВОССТАНОВЛЕНИЕ',

  // Scene corner status
  'scene.dormant': 'Система спит',
  'scene.aligned': 'Система выровнена',
  'scene.coast': 'Свободный полёт',
  'scene.paused': 'Пауза',
  'scene.eclipsed': 'Затмение',
  'scene.distract': 'Я отвлёкся',
  'scene.eclipseBanner': 'Система в затмении',
  'scene.dragToOrbit': 'Тяни мышью · колесо — приближение',

  // Flare banners
  'flare.1': 'Зафиксирован солнечный ветер',
  'flare.2': 'Солнечная вспышка',
  'flare.3': 'Серьёзное возмущение — вернись в систему',
  'flare.4': 'Критическое вмешательство — система в опасности',

  // Missions
  'missions.daily': 'ЕЖЕДНЕВНЫЕ',
  'missions.daily.desc': 'Сброс в полночь',
  'missions.weekly': 'НЕДЕЛЬНЫЕ',
  'missions.weekly.desc': 'Сброс в понедельник',
  'missions.monthly': 'МЕСЯЧНЫЕ',
  'missions.monthly.desc': 'Сброс 1-го числа',
  'missions.achievements': 'ДОСТИЖЕНИЯ',
  'missions.claim': 'Забрать',
  'missions.claimed': 'Получено',

  // Shop
  'shop.nextGoal': 'СЛЕДУЮЩАЯ ЦЕЛЬ',
  'shop.more': 'не хватает',
  'shop.cat.gravitational': 'Гравитация',
  'shop.cat.orbital': 'Орбита',
  'shop.cat.phenomena': 'Явления',
  'shop.cat.background': 'Фон',
  'shop.cat.star': 'Звёзды',
  'shop.active': 'Активно',
  'shop.equip': 'Выбрать',
  'shop.owned': 'Куплено',
  'shop.locked': 'Нужны предыдущие',
  'shop.lvl': 'УР',

  // Sound
  'sound.volume': 'ГРОМКОСТЬ',
  'sound.preset.silent': 'Тишина',
  'sound.preset.silent.desc': 'Без звука',
  'sound.preset.cosmic-garden': 'Космический сад',
  'sound.preset.cosmic-garden.desc': 'Розовый шум и мягкие звоны',
  'sound.preset.stellar-rain': 'Звёздный дождь',
  'sound.preset.stellar-rain.desc': 'Атмосферный дождь',
  'sound.preset.solar-wind': 'Солнечный ветер',
  'sound.preset.solar-wind.desc': 'Дрейфующий коричневый шум',
  'sound.preset.deep-space': 'Глубокий космос',
  'sound.preset.deep-space.desc': 'Длинный гул',
  'sound.preset.stellar-chimes': 'Звёздные колокола',
  'sound.preset.stellar-chimes.desc': 'Генеративные ноты',

  // Galaxy archive
  'archive.title': 'Архив галактик',
  'archive.preserveText': 'Текущая система достигла стадии Галактики.',
  'archive.preserveBtn': 'Сохранить и начать новую',
  'archive.empty': 'Сохранённых галактик пока нет.',
  'archive.sessions': 'сессий',
  'archive.flares': 'вспышек',

  // Drop banners
  'drop.particles': 'Частиц',
  'drop.cosmic': 'Космическая находка',
  'drop.legendary': 'Легендарное',

  // About
  'about.title': 'О Cosmodoro',
  'about.tagline': 'Минималистичный фокус-таймер. Помодоро как формирование собственной галактики.',
  'about.kicker': 'Бесплатно · Сделано с любовью',
  'about.madeBy': 'Автор',
  'about.authorName': 'Роман Самурин',
  'about.channel': 'Личный канал в Telegram',
  'about.channelDesc': 'Веду заметки про дизайн и ИИ',
  'about.creditsText': 'Текстуры 3D-планет — Solar System Scope, CC BY 4.0.',

  // Rules
  'rules.title': 'Как это работает',
  'rules.idea': 'Идея',
  'rules.ideaText': 'Cosmodoro — это фокус-таймер, который превращает твою концентрированную работу в растущую звёздную систему. Каждая минута фокуса вкладывается в формирование звезды, планет, спутников и целых галактик.',
  'rules.timer': 'Таймер',
  'rules.timerText': 'Сессии ФОКУС приносят награды. ОРБИТА — это перерыв: восстанавливайся, отвлечения не штрафуются. Выбирай 25, 50 или 90 минут в зависимости от задачи.',
  'rules.resources': 'Ресурсы',
  'rules.res.stardust': 'Звёздная пыль — копится из минут фокуса, двигает систему по 7 стадиям: Пыль → Ядро → Протопланета → Планета → Система → Созвездие → Галактика.',
  'rules.res.particles': 'Частицы — валюта магазина. Покупай планеты, луны, кометы, фоны и новые типы звёзд.',
  'rules.flares': 'Солнечные вспышки — только для работы в браузере',
  'rules.flaresIntro': 'По умолчанию эта опция ВЫКЛЮЧЕНА. Включай её только если твоя работа идёт в этом же браузере (пишешь в Google Docs, дизайнишь в Figma, делаешь ресёрч). Когда включено — уход на другую вкладку или сворачивание окна запускает солнечную вспышку:',
  'rules.flares.0': '0-3 сек — ничего не происходит, можно отвести взгляд.',
  'rules.flares.1': '3-10 сек — солнечный ветер, лёгкое возмущение.',
  'rules.flares.2': '10-30 сек — умеренная вспышка, орбиты начинают шататься.',
  'rules.flares.3': '30-60 сек — сильная вспышка, система теряет свет.',
  'rules.flares.4': '60+ сек — критическое состояние, тела могут оторваться.',
  'rules.flaresOutro': 'Возвращаешься — и вспышка стихает. Одно отвлечение не уничтожает прогон: ты всё ещё можешь получить Частицы за пережитый шторм. Если работаешь в другом приложении (VS Code, десктопная Figma и т.д.) — оставь отслеживание ВЫКЛ и используй Cosmodoro просто как таймер с космической анимацией.',
  'rules.eclipse': 'Затмение',
  'rules.eclipseText': 'Если Стабильность падает до нуля, система входит в Затмение. Награды останавливаются, но восстановление гарантировано — через 60 секунд автоматически или через 30 секунд после возвращения во вкладку. Ничего не теряется навсегда.',
  'rules.stars': 'Типы звёзд и рост',
  'rules.starsText1': 'Накопленная пыль открывает новые типы звёзд: Красный гигант, Белый карлик, Голубой гигант, Нейтронная звезда, Двойная система и в конце — Чёрная дыра. Каждый тип меняет освещение и настроение сцены, не сбрасывая прогресс.',
  'rules.starsText2': 'Когда система дорастёт до стадии Галактики, её можно сохранить в архив и начать новую — все апгрейды, уровни и открытые типы звёзд переносятся.',
  'rules.missions': 'Миссии',
  'rules.missionsText': 'Дневные, недельные и месячные миссии награждают за регулярность. Достижения отмечают важные вехи. После сессий могут выпадать случайные предметы — некоторые из них легендарные и недоступны в магазине.',
  'rules.privacy': 'Приватность',
  'rules.privacyText': 'Всё работает в твоём браузере. Никаких аккаунтов, серверов, трекинга и аналитики. Отвлечения отслеживаются только через Page Visibility API — никакой камеры, микрофона или разрешений. Прогресс хранится локально и никогда не покидает устройство.',
};

export const STRINGS: Record<Lang, Dict> = { en, ru };
