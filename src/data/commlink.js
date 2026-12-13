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
    tag: 'КАСКАД КОЛЬЦА',
    freq: '709.14-RIM',
    latency: '420 МС',
    clarity: '91.4%',
    shield: 'ТРИ ПРЫЖКА · ЧИСТО',
    targetLabel: 'РЕТРАНСЛЯТОР ВНЕШНЕГО КОЛЬЦА · КАСКАД'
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
    sender: 'ДЕЖУРНЫЙ ШЛЮЗ [ИББ]',
    channel: 'СЕРЫЙ ШЛЮЗ ИББ',
    priority: 'КОНТРАКТ',
    text: 'Расчёт по северному доку Варлос-IV зачислен на временный счёт. Статус кода VK-1609-RIM продлён на один цикл.'
  },
  {
    id: 'log-2',
    time: '16:9 GrS · 02:48',
    sender: 'АВТОМАЯК [КОЛЬЦО]',
    channel: 'РЕТРАНСЛЯТОР ВНЕШНЕГО КОЛЬЦА',
    priority: 'РУТИНА',
    text: 'Пакет маршрутизации транспондеров верифицирован на пограничном буе Салукемая. Посторонних пеленгов не выявлено.'
  },
  {
    id: 'log-3',
    time: '16:9 GrS · 01:05',
    sender: 'ЯЧЕЙКА ХРАНЕНИЯ #09',
    channel: 'ПРЯМОЙ КОМЛИНК',
    priority: 'РУТИНА',
    text: 'Автоматическое уведомление порта Варлос-IV: аренда изолированного бокса #09 продлена на 14 стандартных циклов.'
  }
];
