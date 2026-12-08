import { useEffect, useRef, useState, type FormEvent } from 'react';

import { cn } from '@/lib/utils';
import type { Content } from '@/types/site';
import { value } from '@/types/site';

interface Message {
    role: 'user' | 'assistant';
    message: string;
}

const STORAGE_KEY = 'lumiere-chat-session';

export function ChatWidget({ content }: { content: Content }) {
    const [open, setOpen] = useState(false);
    const [sending, setSending] = useState(false);
    const [input, setInput] = useState('');
    const [sessionId, setSessionId] = useState('');
    const [messages, setMessages] = useState<Message[]>(() => [
        { role: 'assistant', message: value(content, 'chatbot_greeting') },
    ]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        const id = stored || crypto.randomUUID();
        window.localStorage.setItem(STORAGE_KEY, id);
        setSessionId(id);
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, open, sending]);

    if (content.chatbot_enabled !== true) {
        return null;
    }

    const quickReplies = value(content, 'chatbot_quick_replies')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

    const showQuickReplies = !messages.some(
        (message) => message.role === 'user',
    );

    async function send(text: string) {
        const message = text.trim();

        if (!message || sending) {
            return;
        }

        setMessages((current) => [...current, { role: 'user', message }]);
        setInput('');
        setSending(true);

        try {
            const token = document
                .querySelector('meta[name="csrf-token"]')
                ?.getAttribute('content');

            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': token ?? '',
                },
                body: JSON.stringify({ message, session_id: sessionId }),
            });

            if (!response.ok) {
                throw new Error('Chat unavailable');
            }

            const data = (await response.json()) as {
                reply: string;
                session_id: string;
            };

            if (data.session_id) {
                setSessionId(data.session_id);
                window.localStorage.setItem(STORAGE_KEY, data.session_id);
            }

            setMessages((current) => [
                ...current,
                { role: 'assistant', message: data.reply },
            ]);
        } catch {
            setMessages((current) => [
                ...current,
                {
                    role: 'assistant',
                    message: `I'm sorry, I couldn't connect just now. Please call ${value(content, 'contact_phone')} or use our booking form.`,
                },
            ]);
        } finally {
            setSending(false);
        }
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void send(input);
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-label={
                    open ? 'Close concierge chat' : 'Open concierge chat'
                }
                className={cn(
                    'fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-[0_12px_40px_-10px_rgba(23,20,15,0.6)] transition-all duration-500 md:right-8 md:bottom-8',
                    open
                        ? 'bg-gold text-ivory'
                        : 'bg-ink text-ivory hover:bg-gold',
                )}
            >
                {open ? (
                    <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden
                    >
                        <path
                            d="M5 5l14 14M19 5L5 19"
                            stroke="currentColor"
                            strokeWidth="1.4"
                        />
                    </svg>
                ) : (
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden
                    >
                        <path
                            d="M12 3.5c.7 4.6 2.2 6.1 6.8 6.8-4.6.7-6.1 2.2-6.8 6.8-.7-4.6-2.2-6.1-6.8-6.8 4.6-.7 6.1-2.2 6.8-6.8Z"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M18.5 15.5c.35 2.3 1.1 3.05 3.4 3.4-2.3.35-3.05 1.1-3.4 3.4-.35-2.3-1.1-3.05-3.4-3.4 2.3-.35 3.05-1.1 3.4-3.4Z"
                            stroke="currentColor"
                            strokeWidth="1.1"
                            strokeLinejoin="round"
                        />
                    </svg>
                )}
            </button>

            {open ? (
                <div className="chat-pop fixed right-4 bottom-24 z-50 flex max-h-[70vh] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-sm border border-line bg-ivory shadow-[0_30px_80px_-20px_rgba(23,20,15,0.45)] md:right-8 md:bottom-28">
                    <div className="flex items-start justify-between bg-ink px-5 py-4 text-ivory">
                        <div>
                            <p className="font-serif text-lg">
                                {value(content, 'chatbot_name')}
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-[9px] tracking-[0.2em] text-ivory/50 uppercase">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#8fbf8f]" />
                                Online now
                            </p>
                        </div>
                        <span className="font-serif text-xs tracking-[0.3em] text-ivory/30">
                            L
                        </span>
                    </div>

                    <div
                        ref={scrollRef}
                        className="no-scrollbar flex-1 space-y-3.5 overflow-y-auto px-4 py-5"
                    >
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={cn(
                                    'max-w-[85%] px-4 py-3 text-[13px] leading-6 whitespace-pre-line',
                                    message.role === 'user'
                                        ? 'ml-auto bg-ink text-ivory'
                                        : 'border border-line bg-white/70 text-ink-soft',
                                )}
                            >
                                {message.message}
                            </div>
                        ))}
                        {sending ? (
                            <div className="flex w-16 items-center justify-center gap-1 border border-line bg-white/70 px-4 py-4">
                                <span className="h-1 w-1 animate-bounce rounded-full bg-stone [animation-delay:-0.2s]" />
                                <span className="h-1 w-1 animate-bounce rounded-full bg-stone [animation-delay:-0.1s]" />
                                <span className="h-1 w-1 animate-bounce rounded-full bg-stone" />
                            </div>
                        ) : null}
                    </div>

                    {showQuickReplies && quickReplies.length > 0 ? (
                        <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
                            {quickReplies.map((reply) => (
                                <button
                                    key={reply}
                                    type="button"
                                    onClick={() => void send(reply)}
                                    className="border border-line bg-white/60 px-3 py-1.5 text-[10px] tracking-[0.08em] text-stone transition hover:border-gold hover:text-ink"
                                >
                                    {reply}
                                </button>
                            ))}
                        </div>
                    ) : null}

                    <form
                        onSubmit={submit}
                        className="flex items-center gap-2 border-t border-line bg-white/60 px-3 py-2.5"
                    >
                        <input
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask about treatments, hours…"
                            aria-label="Message the clinic concierge"
                            className="min-w-0 flex-1 bg-transparent px-2 py-2 text-[13px] outline-none placeholder:text-stone/50"
                        />
                        <button
                            type="submit"
                            disabled={sending || !input.trim()}
                            aria-label="Send message"
                            className="flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-ivory transition hover:bg-gold disabled:opacity-30"
                        >
                            <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden
                            >
                                <path
                                    d="M4 12h15M13 6l6 6-6 6"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                />
                            </svg>
                        </button>
                    </form>

                    <p className="border-t border-line px-4 py-2.5 text-center text-[8.5px] tracking-[0.12em] text-stone/60 uppercase">
                        {value(content, 'chatbot_note')}
                    </p>
                </div>
            ) : null}
        </>
    );
}
