import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowLeft, Check } from 'lucide-react';
import { CONVERSATIONS, CLIENTS, type Conversation, type Message } from '../../../lib/crmData';

function clientName(id: string) {
  return CLIENTS.find((c) => c.id === id)?.name ?? 'Cliente';
}
function clientAvatar(id: string) {
  return CLIENTS.find((c) => c.id === id)?.avatar ?? '?';
}

export function Mensajes() {
  const [convos, setConvos] = useState<Conversation[]>(CONVERSATIONS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const active = convos.find((c) => c.id === activeId);

  const openConvo = (id: string) => {
    setActiveId(id);
    setConvos((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const send = () => {
    if (!draft.trim() || !active) return;
    const msg: Message = { id: `m${Date.now()}`, text: draft.trim(), fromClient: false, time: 'Ahora' };
    setConvos((prev) => prev.map((c) => (c.id === active.id ? { ...c, messages: [...c.messages, msg], lastTime: 'Ahora' } : c)));
    setDraft('');
  };

  return (
    <div className="glass rounded-2xl overflow-hidden h-[calc(100dvh-9rem)] flex">
      {/* Conversation list */}
      <div className={`w-full md:w-80 border-r border-[var(--color-border)] flex-col ${active ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-[var(--color-border)]">
          <input
            placeholder="Buscar conversación..."
            className="w-full bg-white/4 border border-[var(--color-border)] rounded-xl px-3 py-2 text-sm outline-none focus:border-[var(--color-gold)]"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {convos.map((c) => {
            const last = c.messages[c.messages.length - 1];
            return (
              <button
                key={c.id}
                onClick={() => openConvo(c.id)}
                className={`w-full flex items-center gap-3 p-4 text-left border-b border-[var(--color-border)]/50 transition-colors cursor-pointer hover:bg-white/3 ${active?.id === c.id ? 'bg-white/4' : ''}`}
              >
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface-3)] flex items-center justify-center text-xs font-semibold shrink-0">
                  {clientAvatar(c.clientId)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium truncate">{clientName(c.clientId)}</span>
                    <span className="text-[10px] text-[var(--color-muted)] shrink-0">{c.lastTime}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-xs text-[var(--color-muted)] truncate">{last?.fromClient ? '' : 'Vos: '}{last?.text}</span>
                    {c.unread > 0 && (
                      <span className="text-[10px] font-semibold bg-[var(--color-gold)] text-[#0A0A0F] rounded-full min-w-5 h-5 px-1.5 flex items-center justify-center shrink-0">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat */}
      <div className={`flex-1 flex-col ${active ? 'flex' : 'hidden md:flex'}`}>
        {active ? (
          <>
            <div className="p-4 border-b border-[var(--color-border)] flex items-center gap-3">
              <button onClick={() => setActiveId(null)} className="md:hidden p-1 -ml-1 text-[var(--color-muted)] cursor-pointer">
                <ArrowLeft size={20} />
              </button>
              <div className="w-9 h-9 rounded-full bg-[var(--color-surface-3)] flex items-center justify-center text-xs font-semibold">
                {clientAvatar(active.clientId)}
              </div>
              <div>
                <div className="text-sm font-medium">{clientName(active.clientId)}</div>
                <div className="text-xs text-green-400">en línea</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {active.messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.fromClient ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm ${
                    m.fromClient
                      ? 'bg-[var(--color-surface-3)] rounded-bl-md'
                      : 'bg-[var(--color-gold)] text-[#0A0A0F] rounded-br-md'
                  }`}>
                    {m.text}
                    <span className={`block text-[10px] mt-0.5 ${m.fromClient ? 'text-[var(--color-muted)]' : 'text-[#0A0A0F]/60'}`}>
                      {m.time} {!m.fromClient && <Check size={11} className="inline" />}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-3 border-t border-[var(--color-border)] flex items-center gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Escribí un mensaje..."
                className="flex-1 bg-white/4 border border-[var(--color-border)] rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--color-gold)]"
              />
              <button onClick={send} className="w-10 h-10 rounded-xl bg-[var(--color-gold)] text-[#0A0A0F] flex items-center justify-center hover:bg-[var(--color-gold-light)] transition-colors cursor-pointer shrink-0">
                <Send size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-sm text-[var(--color-muted)]">
            Seleccioná una conversación para chatear
          </div>
        )}
      </div>
    </div>
  );
}
