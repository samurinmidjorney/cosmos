// Russian translations for catalog items. English text comes from the catalog source files.
// Keys: catalog id → { name, desc?, effect? }.

interface CatalogEntry { name: string; desc?: string; effect?: string; }

export const GRAVITATIONAL_RU: Record<string, CatalogEntry> = {
  'gravity-well-1': { name: 'Гравитационная воронка I', effect: '+10% к Звёздной пыли' },
  'dense-core-1': { name: 'Плотное ядро I', effect: '+1 пыли за минуту сессии' },
  'dust-collector-1': { name: 'Сборщик пыли I', effect: '+2 Частицы/час в простое' },
  'magnetic-field-1': { name: 'Магнитное поле I', effect: '−20% урона от вспышек' },
  'gravity-well-2': { name: 'Гравитационная воронка II', effect: '+25% к Звёздной пыли' },
  'mass-converter': { name: 'Конвертер массы', effect: '+50% пыли с неидеальных сессий' },
  'quantum-anchor-1': { name: 'Квантовый якорь I', effect: 'Восстановление от затмения на 35% быстрее' },
  'magnetic-field-2': { name: 'Магнитное поле II', effect: '−45% урона от вспышек' },
  'dense-core-2': { name: 'Плотное ядро II', effect: '+2.5 пыли за минуту' },
  'dust-collector-2': { name: 'Сборщик пыли II', effect: '+5 Частиц/час в простое' },
  'gravity-well-3': { name: 'Гравитационная воронка III', effect: '+45% к Звёздной пыли' },
  'magnetic-field-3': { name: 'Магнитное поле III', effect: '−70% урона от вспышек' },
  'quantum-anchor-2': { name: 'Квантовый якорь II', effect: 'Восстановление на 70% быстрее' },
  'mass-singularity': { name: 'Сингулярность массы', effect: '+100% бонуса с неидеальных сессий' },
  'cosmic-anchor': { name: 'Космический якорь', effect: '+10 Частиц/час даже офлайн' },
  'reality-stabilizer': { name: 'Стабилизатор реальности', effect: '−90% урона от любых возмущений' },
};

export const ORBITAL_RU: Record<string, CatalogEntry> = {
  'lone-asteroid': { name: 'Одинокий астероид' },
  'inner-moon': { name: 'Внутренняя луна' },
  'dust-mote': { name: 'Пылинка' },
  'outer-moon': { name: 'Внешняя луна' },
  'asteroid-belt': { name: 'Астероидный пояс' },
  'meteor-trail': { name: 'След метеора' },
  'dust-ring': { name: 'Пылевое кольцо' },
  'comet-halley': { name: 'Комета Галлея' },
  'protoplanet': { name: 'Протопланета' },
  'twin-moons': { name: 'Луны-близнецы' },
  'gas-giant-small': { name: 'Малый газовый гигант' },
  'ice-planet': { name: 'Ледяная планета' },
  'volcanic-planet': { name: 'Вулканическая планета' },
  'binary-companion-dim': { name: 'Тусклый компаньон' },
  'asteroid-field-dense': { name: 'Плотное астероидное поле' },
  'gas-giant-massive': { name: 'Огромный газовый гигант' },
  'ring-system': { name: 'Кольцевая система' },
  'comet-cluster': { name: 'Скопление комет' },
  'trojan-asteroids': { name: 'Троянские астероиды' },
  'binary-companion-bright': { name: 'Яркий компаньон' },
  'habitable-world': { name: 'Обитаемый мир' },
  'rogue-planet': { name: 'Планета-странник' },
  'pulsar': { name: 'Пульсар' },
  'wormhole': { name: 'Червоточина' },
  'dyson-fragment': { name: 'Фрагмент сферы Дайсона' },
};

export const PHENOMENA_RU: Record<string, CatalogEntry> = {
  'shooting-star': { name: 'Падающая звезда', desc: '1-2 раза за сессию' },
  'aurora': { name: 'Полярное сияние', desc: 'Лёгкая подсветка планеты' },
  'solar-wind-cosmetic': { name: 'Солнечный ветер', desc: 'Поток лучей от звезды' },
  'passing-comet-major': { name: 'Пролетающая комета', desc: 'Большая комета пересекает сцену' },
  'cosmic-flare': { name: 'Космическая вспышка', desc: 'Случайные вспышки света' },
  'wandering-rogue': { name: 'Блуждающий странник', desc: 'Редкая дрейфующая планета' },
  'supernova-echo': { name: 'Эхо сверхновой', desc: 'Очень редкая далёкая вспышка' },
  'galactic-alignment': { name: 'Галактическое выравнивание', desc: 'Редкое космическое событие' },
};

export const BACKGROUNDS_RU: Record<string, CatalogEntry> = {
  'deep-void': { name: 'Глубокая пустота', desc: 'Редкие звёзды, чистая чернота' },
  'void-between': { name: 'Пустота между', desc: 'Почти нет звёзд, изоляция' },
  'star-nursery': { name: 'Звёздные ясли', desc: 'Густое яркое звёздное поле' },
  'nebula-cradle': { name: 'Колыбель туманности', desc: 'Лёгкие газовые оттенки' },
  'galactic-edge': { name: 'Край галактики', desc: 'Спиральная галактика вдали' },
  'cosmic-dawn': { name: 'Космический рассвет', desc: 'Тёплый градиент ранней вселенной' },
  'local-cluster': { name: 'Местное скопление', desc: 'Вид на ближайшие галактики' },
  'event-horizon': { name: 'Горизонт событий', desc: 'Гравитационное искривление' },
  'edge-of-universe': { name: 'Край вселенной', desc: 'Мифический финальный фон' },
};

export const STAR_TYPES_RU: Record<string, CatalogEntry> = {
  'yellow-dwarf': { name: 'Жёлтый карлик', desc: 'Стабильная звезда солнечного типа.' },
  'red-giant': { name: 'Красный гигант', desc: 'Огромный и спокойный. Медленный пульс, тёплое гало.' },
  'white-dwarf': { name: 'Белый карлик', desc: 'Плотный и яркий. Чёткое гало, быстрый пульс.' },
  'blue-giant': { name: 'Голубой гигант', desc: 'Энергичный и горячий. Видимая корона.' },
  'neutron-star': { name: 'Нейтронная звезда', desc: 'Пульсар с вращающимися лучами.' },
  'binary-system': { name: 'Двойная система', desc: 'Две звезды на общей орбите.' },
  'black-hole': { name: 'Чёрная дыра', desc: 'Аккреционный диск с яркими джетами.' },
};

// --- Missions ---
export const MISSIONS_RU: Record<string, string> = {
  // daily
  'sessions-3': 'Заверши 3 рабочих сессии за день',
  'perfect-1': 'Сделай чистую сессию сегодня',
  'morning-2h': '2 часа фокуса до полудня',
  'survive-flare': 'Переживи вспышку без затмения',
  'switch-star': 'Смени тип звезды сегодня',
  'stardust-100': 'Заработай 100 пыли за день',
  'early-7': 'Сессия до 7:00',
  'late-21': 'Сессия после 21:00',
  'no-distract-3': '3 сессии подряд без отвлечений',
  'next-stage': 'Достигни следующей стадии',
  // weekly
  'sessions-25': 'Звёздный архитектор: 25 сессий за неделю',
  'perfect-6': 'Космический паломник: 6 чистых сессий подряд',
  'hours-12': 'Марафонец: 12 часов фокуса за неделю',
  'switch-star-3': 'Разнообразие форм: смени тип звезды 3 раза',
  'streak-7': 'Терпеливый астроном: серия 7 дней',
  // monthly
  'sessions-80': 'Мастерство: 80 сессий за месяц',
  'perfect-50': 'Космическая дисциплина: 50 чистых сессий за месяц',
  'hours-50': 'Преданный времени: 50 часов фокуса за месяц',
  'stage-4': 'Архитектор системы: достигни стадии 4 за месяц',
  'streak-28': 'Галактический паломник: серия 28 дней',
};

// --- Achievements ---
export const ACHIEVEMENTS_RU: Record<string, CatalogEntry> = {
  'first-light': { name: 'Первый свет', desc: 'Первая завершённая сессия' },
  'stable-orbit': { name: 'Стабильная орбита', desc: 'Возврат во вкладку за 3 сек при вспышке' },
  'cosmic-patience': { name: 'Космическое терпение', desc: 'Серия 7 дней' },
  'old-star': { name: 'Старая звезда', desc: 'Достичь стадии 5 в любой системе' },
  'galactic': { name: 'Галактический', desc: 'Достичь стадии 6 (Галактика)' },
  'constellation-master': { name: 'Мастер созвездий', desc: '5 разных типов звёзд после стадии 4' },
  'untouchable': { name: 'Неприкасаемый', desc: '50 чистых сессий всего' },
  'centurion': { name: 'Центурион', desc: '100 сессий завершено' },
  'multi-system': { name: 'Архитектор многих систем', desc: '3 галактики в архиве' },
  'cartographer': { name: 'Космический картограф', desc: '7 галактик в архиве' },
  'universe-builder': { name: 'Строитель вселенной', desc: '12 галактик в архиве' },
  'insomniac': { name: 'Бессонный', desc: 'Сессия после полуночи' },
  'early-riser': { name: 'Ранняя пташка', desc: 'Сессия до 6:00' },
  'marathoner': { name: 'Марафонец', desc: 'Завершить расширенную сессию (90 мин)' },
  'mythic-tier': { name: 'Мифический ранг', desc: 'Купить любой апгрейд 5 уровня' },
  'endgame': { name: 'Эндгейм', desc: 'Достичь уровня зрелости 60' },
};
