export const TABS = [
  {
    id: 'profile',
    num: 1,
    deckLabel: '01 ПРОФИЛЬ',
    label: 'Профиль и Beskar’gam',
    shortLabel: 'Профиль',
    mandoa: 'BESKAR',
    code: 'BUY’CE // HUD-01'
  },
  {
    id: 'dossier',
    num: 2,
    deckLabel: '02 ДОСЬЕ',
    label: 'Досье и Хроника',
    shortLabel: 'Досье',
    mandoa: 'VEKSIS',
    code: 'ARCH // 16-GRS'
  },
  {
    id: 'armory',
    num: 3,
    deckLabel: '03 АРСЕНАЛ',
    label: 'Арсенал и Выкладки',
    shortLabel: 'Арсенал',
    mandoa: 'KODASHI',
    code: 'LOADOUT // DLT-20A'
  },
  {
    id: 'operations',
    num: 4,
    deckLabel: '04 ОПЕРАЦИИ',
    label: 'Разборы Операций',
    shortLabel: 'Операции',
    badge: '04',
    mandoa: 'KOT',
    code: 'AAR // LOG-04'
  },
  {
    id: 'contacts',
    num: 5,
    deckLabel: '05 ЛИЦА',
    label: 'Реестр Лиц',
    shortLabel: 'Переменные',
    mandoa: 'ARUE',
    code: 'VAR // MATRIX'
  },
  {
    id: 'ship',
    num: 6,
    deckLabel: '06 БОРТ',
    label: 'Борт · HWK-290',
    shortLabel: 'Борт',
    mandoa: 'TRAAT',
    code: 'SHIP // HWK-290'
  },
  {
    id: 'blackbox',
    num: 7,
    deckLabel: '07 [ ░░░ ]',
    deckRealLabel: '07 ЧЁРНЫЙ ЯЩИК',
    label: 'Чёрный ящик · Cin Vhetin',
    maskedLabel: '[ ░░░ ]',
    shortLabel: 'Чёрный ящик',
    isClassified: true,
    mandoa: 'CIN',
    code: 'BLK-BOX // CIN-VHE'
  },
  {
    id: 'commlink',
    num: 8,
    deckLabel: '08 КОМЛИНК',
    label: 'Шифрованный Комлинк',
    shortLabel: 'Комлинк',
    mandoa: 'KODASHI',
    code: 'COMM // SUBSPACE'
  }
];

export const HOTKEY_HINTS = [
  { keys: 'Space', desc: 'Пропуск кинематографического интро (Фаза 1)' },
  { keys: 'Enter', desc: 'Инициализация датапада (Фаза 0) / вход после калибровки визора (Фаза 2)' },
  { keys: '1 – 8', desc: 'Быстрое переключение между 8 клавишами-разделами датапада' },
  { keys: 'M', desc: 'Включить или отключить процедурный звук (SFX)' },
  { keys: 'Esc', desc: 'Закрыть открытую модалку или диалог датапада' },
  { keys: 'Ctrl + Enter', desc: 'Отправить зашифрованный пакет в разделе «Шифрованный Комлинк»' },
  { keys: '? / F1', desc: 'Открыть или закрыть эту справку по клавишам' }
];
