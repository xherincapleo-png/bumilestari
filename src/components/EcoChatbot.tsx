import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  Leaf,
  MessageSquare,
  RotateCcw,
  SendHorizontal,
  X,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Halo! Saya Asisten Hijau BumiLestari. Tanyakan seputar prinsip 5R, cara membuat kompos tanpa bau, tips hemat listrik PLN, panel surya atap, atau rekomendasi produk ramah lingkungan.',
};

const STARTER_PROMPTS = [
  'Cara mulai kompos di rumah sempit?',
  'Apa itu phantom load dan cara mencegahnya?',
  'Rekomendasi produk hijau untuk pemula',
  'Berapa hemat listrik kalau ganti ke LED?',
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={idx} className="h-2" />;
    }

    const isBullet = /^[-*•]\s+/.test(trimmed);
    const cleanLine = isBullet ? trimmed.replace(/^[-*•]\s+/, '') : trimmed;

    // Safely render **bold** spans without raw HTML
    const segments = cleanLine.split(/(\*\*[^*]+\*\*)/g);
    const renderedSegments = segments.map((seg, sIdx) => {
      if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
        return (
          <strong key={sIdx} className="font-semibold text-[#1B4332]">
            {seg.slice(2, -2)}
          </strong>
        );
      }
      return <span key={sIdx}>{seg}</span>;
    });

    if (isBullet) {
      return (
        <div key={idx} className="flex items-start gap-2 pl-1">
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#52B788] shrink-0" aria-hidden="true" />
          <span className="leading-relaxed">{renderedSegments}</span>
        </div>
      );
    }

    return (
      <p key={idx} className="leading-relaxed">
        {renderedSegments}
      </p>
    );
  });
}

export function EcoChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isStreaming]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    setErrorMsg('');
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const assistantId = `assistant-${Date.now() + 1}`;

    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, { id: assistantId, role: 'assistant', text: '' }]);
    setInputValue('');
    setIsStreaming(true);

    // Send only user & assistant turns (skip initial static welcome greeting)
    const payloadMessages = nextHistory
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadMessages }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverError = 'Gagal terhubung ke asisten. Silakan coba lagi.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) serverError = errJson.error;
        } catch {
          // Keep default error
        }
        throw new Error(serverError);
      }

      if (!response.body) {
        throw new Error('Respons server tidak tersedia.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const dataLine = evt
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!dataLine) continue;

          try {
            const parsed = JSON.parse(dataLine.slice(6)) as {
              text?: string;
              error?: string;
              done?: boolean;
            };

            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.text) {
              accumulated += parsed.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, text: accumulated } : m
                )
              );
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
              throw parseErr;
            }
          }
        }
      }

      if (!accumulated.trim()) {
        throw new Error('Asisten tidak mengembalikan jawaban. Silakan coba kirim ulang.');
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      const message =
        err instanceof Error ? err.message : 'Terjadi kendala saat mengirim pesan.';
      setErrorMsg(message);
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(inputValue);
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setErrorMsg('');
    setMessages([WELCOME_MESSAGE]);
  };

  const showStarters = messages.length === 1 && !isStreaming;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <section
          aria-label="Asisten Hijau BumiLestari"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[540px] max-h-[78vh] flex flex-col rounded-2xl bg-[#F8F9FA] border border-[#1B4332]/18 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-[#1B4332] text-[#F8F9FA] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#132F23] border border-[#52B788]/40 flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-tight truncate">
                  Asisten BumiLestari
                </h2>
                <p className="text-[11px] text-[#D8F3DC]/80 truncate">
                  Tanya Minim Sampah &amp; Hemat Energi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Mulai ulang percakapan"
                title="Mulai ulang percakapan"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#D8F3DC]/80 hover:text-[#F8F9FA] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup jendela obrolan"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#D8F3DC]/80 hover:text-[#F8F9FA] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#F8F9FA]"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                      isUser
                        ? 'bg-[#1B4332] text-[#F8F9FA] rounded-br-sm'
                        : 'bg-[#F4F1DE] text-[#1B4332] border border-[#1B4332]/10 rounded-bl-sm'
                    }`}
                  >
                    {msg.text ? (
                      isUser ? (
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      ) : (
                        <div className="space-y-1">{renderFormattedText(msg.text)}</div>
                      )
                    ) : (
                      <span className="text-xs text-[#2D6A4F]">Mengetik jawaban...</span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Starter Quick Prompts */}
            {showStarters && (
              <div className="pt-2 space-y-2">
                <p className="text-xs font-medium text-[#1B4332]/65">
                  Topik cepat yang sering ditanyakan:
                </p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-3 py-2 rounded-xl bg-white border border-[#1B4332]/15 text-xs font-medium text-[#1B4332] hover:border-[#52B788] hover:bg-[#E8F5EE]/50 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800"
              >
                {errorMsg}
              </div>
            )}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#1B4332]/12 flex items-end gap-2 shrink-0"
          >
            <label htmlFor="eco-chat-input" className="sr-only">
              Tulis pertanyaan lingkungan atau hemat energi
            </label>
            <textarea
              ref={inputRef}
              id="eco-chat-input"
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleTextareaKeyDown}
              disabled={isStreaming}
              placeholder="Tulis pertanyaan Anda..."
              className="flex-1 resize-none max-h-24 px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#1B4332]/18 bg-[#F8F9FA] text-sm text-[#1B4332] placeholder:text-[#1B4332]/45 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isStreaming || !inputValue.trim()}
              aria-label="Kirim pesan"
              className="w-10 h-10 rounded-xl bg-[#1B4332] text-[#FFB703] inline-flex items-center justify-center hover:bg-[#132F23] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
            >
              <SendHorizontal className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup Asisten Hijau' : 'Buka Asisten Hijau'}
        className="inline-flex items-center gap-2.5 px-4 py-3 min-h-[46px] rounded-full bg-[#1B4332] text-[#F8F9FA] text-sm font-semibold shadow-lg border border-[#52B788]/35 hover:bg-[#132F23] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
            <span>Tutup Obrolan</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
            <span>Tanya Asisten Hijau</span>
          </>
        )}
      </button>
    </div>
  );
}
