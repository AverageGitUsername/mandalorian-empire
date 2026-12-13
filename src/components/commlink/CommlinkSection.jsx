import { useMemo, useState } from 'react';
import {
  COMM_PRIORITIES,
  COMM_RELAYS,
  DISCORD_WEBHOOK_URL,
  INITIAL_INTERCEPT_LOG
} from '../../data/commlink.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SubspaceRadar from './SubspaceRadar.jsx';

function computeHexHash(str) {
  let h = 0x1609;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) & 0xffff;
  }
  return `0x${h.toString(16).toUpperCase().padStart(4, '0')}`;
}

export default function CommlinkSection({ active }) {
  const [relayId, setRelayId] = useState(COMM_RELAYS[0].id);
  const [priorityId, setPriorityId] = useState('CONTRACT');
  const [sender, setSender] = useState('');
  const [replyTag, setReplyTag] = useState('');
  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState({ text: '', isError: false });
  const [sending, setSending] = useState(false);
  const [transmitSeq, setTransmitSeq] = useState(0);
  const [feed, setFeed] = useState(INITIAL_INTERCEPT_LOG);

  const relay = COMM_RELAYS.find(r => r.id === relayId) || COMM_RELAYS[0];
  const priority = COMM_PRIORITIES.find(p => p.id === priorityId) || COMM_PRIORITIES[0];
  const isOffline = !DISCORD_WEBHOOK_URL;

  const { byteCount, packetHash } = useMemo(() => {
    const raw = `${relay.id}|${priority.id}|${sender}|${replyTag}|${message}`;
    const bytes = new TextEncoder().encode(raw).length;
    return { byteCount: bytes, packetHash: computeHexHash(raw) };
  }, [relay.id, priority.id, sender, replyTag, message]);

  const handleSubmit = async event => {
    if (event) event.preventDefault();
    if (isOffline) return;
    const cleanMsg = message.trim();
    const cleanSender = sender.trim() || 'НЕИЗВЕСТНЫЙ АБОНЕНТ';

    if (!cleanMsg) {
      audioEngine.alertPulse();
      setStatusMsg({ text: 'ОШИБКА: Текст пакета пуст.', isError: true });
      return;
    }

    setSending(true);
    setStatusMsg({ text: 'ШИФРОВАНИЕ И ПЕРЕДАЧА ПАКЕТА...', isError: false });

    try {
      if (DISCORD_WEBHOOK_URL) {
        const res = await fetch(DISCORD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'ВЕКСИС КИР’АН // КОМЛИНК',
            embeds: [
              {
                title: `[${priority.label}] Входящий пакет · ${relay.name}`,
                description: cleanMsg,
                color: priority.alert ? 12073006 : 15526367,
                fields: [
                  { name: 'Отправитель', value: cleanSender, inline: true },
                  { name: 'Обратный канал', value: replyTag.trim() || 'Не указан', inline: true },
                  { name: 'Хэш пакета', value: `${packetHash} (${byteCount} байт)`, inline: true }
                ]
              }
            ]
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      }

      audioEngine.transmit();
      setTransmitSeq(s => s + 1);
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');

      setFeed(prev => [
        {
          id: `log-${Date.now()}`,
          time: `16:9 GrS · ${hh}:${mm}`,
          sender: cleanSender.toUpperCase(),
          channel: relay.name.replace(/^\d+\.\s*/, ''),
          priority: priority.label,
          text: cleanMsg
        },
        ...prev
      ]);
      setMessage('');
      setStatusMsg({
        text: DISCORD_WEBHOOK_URL
          ? `ПАКЕТ ПЕРЕДАН В ШЛЮЗ · ХЭШ ${packetHash}`
          : `ПАКЕТ ЗАПИСАН В ЛОКАЛЬНЫЙ БУФЕР (ЛОГ #${feed.length + 1}) · ХЭШ ${packetHash}`,
        isError: false
      });
    } catch (err) {
      audioEngine.alertPulse();
      setStatusMsg({ text: `СБОЙ ПЕРЕДАЧИ: ${err.message}`, isError: true });
    } finally {
      setSending(false);
    }
  };

  return (
    <section aria-labelledby="comm-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>ПОДПРОСТРАНСТВЕННАЯ СВЯЗЬ · ШИФРОВАНИЕ КЛАССА «КОДАШИ»</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="KODASHI" height={11} />
            <span>///</span>
            <span>COMM // {relay.freq}</span>
          </span>
        </div>
        <div className="pg-title">
          <h1 id="comm-heading" style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <KarTaBeskar size={18} />
            <span>Шифрованный Комлинк</span>
          </h1>
          <ChamferBox size="sm" variant="bone" className="status-badge-shell">
            <div className="status-badge">
              <span className={`class-sq${priority.alert ? '' : ' is-bone'}`} aria-hidden="true" />
              <span>ПРИОРИТЕТ: {priority.label}</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      <div className="comm-workspace">
        <div className="tech-panel comm-beacon-panel">
          <div className="card-head">
            <span>РАДАР ПОДПРОСТРАНСТВЕННОЙ СВЯЗИ</span>
            <span style={{ color: 'var(--ash-light)' }}>{relay.freq}</span>
          </div>

          <SubspaceRadar active={active} relay={relay} transmitSeq={transmitSeq} />

          <div className="comm-telemetry">
            <div className="ni-spec-cell">
              <span className="ni-spec-k">ЧИСТОТА КАНАЛА</span>
              <span className="ni-spec-v" style={{ color: 'var(--ok-bright)' }}>{relay.clarity}</span>
            </div>
            <div className="ni-spec-cell">
              <span className="ni-spec-k">ЗАДЕРЖКА СИГНАЛА</span>
              <span className="ni-spec-v">{relay.latency}</span>
            </div>
          </div>

          <div>
            <div className="data-lbl" style={{ marginBottom: '7px' }}>ВЫБОР КАНАЛА ПЕРЕДАЧИ:</div>
            <div className="relay-list">
              {COMM_RELAYS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`relay-btn${item.id === relay.id ? ' active' : ''}`}
                  onClick={() => {
                    audioEngine.ping(idx);
                    setRelayId(item.id);
                  }}
                >
                  <span>{item.name}</span>
                  <span>[{item.tag}]</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="comm-right-col">
          <form
            className={`tech-panel comm-console-panel${isOffline ? ' is-offline' : ''}`}
            onSubmit={handleSubmit}
          >
            <div className="card-head">
              <span>ФОРМИРОВАНИЕ ПАКЕТА /// {isOffline ? 'НЕТ СВЯЗИ' : 'КОНТРАКТ'}</span>
              {isOffline ? (
                <span style={{ color: 'var(--alert-bright)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span className="class-sq" aria-hidden="true" />
                  <span>НЕТ СВЯЗИ · ОФЛАЙН</span>
                </span>
              ) : (
                <span style={{ color: 'var(--bone)' }}>
                  {byteCount} БАЙТ · ХЭШ: {packetHash}
                </span>
              )}
            </div>

            {isOffline && (
              <div className="comm-offline-banner" role="status">
                &gt; НЕТ НЕСУЩЕЙ ЧАСТОТЫ: шлюз ретрансляции отключён. Исходящая передача пакетов недоступна.
              </div>
            )}

            <div>
              <div className="data-lbl" style={{ marginBottom: '6px' }}>ПРИОРИТЕТ ПАКЕТА:</div>
              <div className="priority-row">
                {COMM_PRIORITIES.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    disabled={isOffline}
                    className={`prio-btn${p.alert ? ' is-alert' : ''}${p.id === priority.id ? ' active' : ''}`}
                    onClick={() => {
                      audioEngine.click();
                      setPriorityId(p.id);
                    }}
                  >
                    <div className="prio-main">{p.label}</div>
                    <div className="prio-sub">{p.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="comm-form-grid">
              <div className="form-field">
                <label htmlFor="comm-sender">Позывной отправителя</label>
                <input
                  id="comm-sender"
                  type="text"
                  disabled={isOffline}
                  className="comm-input"
                  placeholder="Напр.: Брокер / Куратор..."
                  value={sender}
                  onChange={e => setSender(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="comm-reply">Обратный канал / частота</label>
                <input
                  id="comm-reply"
                  type="text"
                  disabled={isOffline}
                  className="comm-input"
                  placeholder="Частота или позывной..."
                  value={replyTag}
                  onChange={e => setReplyTag(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="comm-target">Активный шлюз назначения</label>
              <input
                id="comm-target"
                type="text"
                disabled={isOffline}
                className="comm-input"
                readOnly
                value={isOffline ? 'НЕТ СВЯЗИ // ПЕРЕДАТЧИК ОТКЛЮЧЁН' : `${relay.targetLabel} [${priority.label}]`}
                style={{ color: isOffline ? 'var(--alert-bright)' : 'var(--bone)' }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="comm-msg">Текст сообщения или контракта</label>
              <textarea
                id="comm-msg"
                rows={4}
                disabled={isOffline}
                className="comm-input"
                placeholder="Введите текст сообщения (Ctrl + Enter для отправки)..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={e => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    handleSubmit();
                  }
                }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <TacButton
                type="submit"
                active={!isOffline}
                danger={isOffline}
                disabled={sending || isOffline}
              >
                {isOffline
                  ? '[ ✕ НЕТ СВЯЗИ ]'
                  : sending
                    ? '[ ПЕРЕДАЧА... ]'
                    : '[ ▸ ОТПРАВИТЬ ПАКЕТ ]'}
              </TacButton>
              <span className="micro-stamp" style={isOffline ? { color: 'var(--alert-bright)' } : undefined}>
                {isOffline ? 'ШЛЮЗ: НЕТ СВЯЗИ' : 'ШЛЮЗ: ВНЕШНИЙ РЕТРАНСЛЯТОР'}
              </span>
            </div>

            {statusMsg.text && (
              <div className={`comm-status${statusMsg.isError ? ' is-error' : ''}`} role="status">
                &gt; {statusMsg.text}
              </div>
            )}
          </form>

          <div className="tech-panel comm-log-panel">
            <div className="card-head">
              <span>ЖУРНАЛ ПЕРЕХВАТА И ПЕРЕДАЧ</span>
              <span style={{ color: 'var(--ok-bright)' }}>ЗАПИСЕЙ: {feed.length}</span>
            </div>
            <div className="intercept-feed">
              {feed.map(item => (
                <div className="intercept-item" key={item.id}>
                  <div className="intercept-meta">
                    <span>{item.sender} · {item.channel}</span>
                    <span>[{item.priority}] · {item.time}</span>
                  </div>
                  <div className="intercept-text">{item.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
