/**
 * URL внешнего вебхука для реальной передачи сообщений.
 * Если строка пустая (''), комлинк работает в автономном режиме локального буфера
 * и добавляет запись в Журнал перехвата.
 */
export const DISCORD_WEBHOOK_URL = '';

export const COMM_RELAYS = [
  {
    id: 'direct',
    name: '01. ПРЯМОЙ КОМЛИНК',
    tag: 'ЗАШИФР. ЛИНК · КОДАШИ',
    freq: '412.88-KOD',
    latency: '12 МС',
    clarity: '98.6%',
    shield: 'СКРЕМБЛЕР АКТИВЕН',
    targetLabel: 'ПРЯМОЙ КОМЛИНК · ВЕКСИС КИР’АН'
  },
  {
    id: 'outer-rim',
    name: '02. РЕТРАНСЛЯТОР ВНЕШНЕГО КОЛЬЦА',
    tag: 'КАСКАД СЕТКИ',
    freq: '709.14-RIM',
    latency: '420 МС',
    clarity: '91.4%',
    shield: 'ТРИ ПРЫЖКА · ЧИСТО',
    targetLabel: 'РЕТРАНСЛЯТОР ВНЕШНЕГО КОЛЬЦА · СЕТКА'
  },
  {
    id: 'isb-gray',
    name: '03. СЕРЫЙ ШЛЮЗ ИББ',
    tag: 'СЛУЖЕБНЫЙ КАНАЛ',
    freq: '190.66-ISB',
    latency: '85 МС',
    clarity: '99.1%',
    shield: 'ЛОГИРОВАНИЕ КУРАТОРА',
    targetLabel: 'СЕРЫЙ ШЛЮЗ ИББ · ОТДЕЛ ЛОГИСТИКИ'
  }
];

export const COMM_PRIORITIES = [
  { id: 'ROUTINE', label: 'РУТИНА', sub: 'Штатный', alert: false },
  { id: 'TACTICAL', label: 'ОПЕРАТИВ.', sub: 'Полевой', alert: false },
  { id: 'CONTRACT', label: 'КОНТРАКТ', sub: 'Заказ', alert: false },
  { id: 'PRIORITY', label: 'ПРИОРИТЕТ', sub: 'Срочный', alert: false },
  { id: 'SEVER', label: 'ОБРЫВ', sub: 'Cin Vhetin', alert: true }
];

export const INITIAL_INTERCEPT_LOG = [
  {
    id: 'log-1',
    time: '16:9 GrS · 04:12',
    sender: 'КУРАТОР КЕЛЛАН [ИББ]',
    channel: 'СЕРЫЙ ШЛЮЗ ИББ',
    priority: 'КОНТРАКТ',
    text: 'Пакет по северному доку Варлос-IV закрыт. Оплата зачислена. Ожидайте новых вводных к следующему циклу.'
  },
  {
    id: 'log-2',
    time: '16:9 GrS · 02:48',
    sender: 'НАЙРА СОЛЛ [СЕТКА]',
    channel: 'РЕТРАНСЛЯТОР ВНЕШНЕГО КОЛЬЦА',
    priority: 'ОПЕРАТИВ.',
    text: 'Второй шаблон транспондера проверен на границе Салукемая. Оплату принимаю дробным траншем.'
  },
  {
    id: 'log-3',
    time: '16:9 GrS · 01:05',
    sender: 'БРЕНН ТАГГ [ТЫЛ]',
    channel: 'ПРЯМОЙ КОМЛИНК',
    priority: 'РУТИНА',
    text: 'Вольфрамовые слаги для KD-30 и запасной фильтр лежат в ячейке 09. Забирай в тихое окно смены караула.'
  }
];
