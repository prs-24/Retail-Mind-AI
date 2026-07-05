import { useEffect, useRef, useState } from 'react';
import { MessageSquarePlus, Pin, Trash2 } from 'lucide-react';
import { ChatBubble } from '@/components/shared/ChatBubble';
import { MessageInput } from '@/components/shared/MessageInput';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';
import { useConversations, useMessages, useSendMessage } from '@/hooks/useChat';
import { chatService } from '@/services/chatService';
import { formatRelativeTime } from '@/utils/formatters';
import { SUGGESTED_QUESTIONS } from '@/constants/mockData';
import { cn } from '@/utils/cn';
import type { ChatMessage } from '@/types';

export function EnterpriseChat() {
  const { data: conversations } = useConversations();
  const [activeId, setActiveId] = useState<string | null>(null);
  const { data: initialMessages } = useMessages(activeId ?? 'c1');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const sendMessage = useSendMessage(activeId ?? 'c1');
  const { showToast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMessages) setMessages(initialMessages);
  }, [initialMessages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (content: string) => {
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    const streamingPlaceholder: ChatMessage = {
      id: `s-${Date.now()}`,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true,
    };
    setMessages((prev) => [...prev, userMessage, streamingPlaceholder]);

    const response = await chatService.sendMessage(activeId, content);
    setMessages((prev) => [...prev.slice(0, -1), response]);
    sendMessage.reset();
  };

  const handleFeedback = (id: string, feedback: 'up' | 'down') => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, feedback } : m)));
    chatService.submitFeedback(id, feedback);
    showToast({ title: feedback === 'up' ? 'Marked as helpful' : 'Thanks for the feedback', variant: 'success' });
  };

  const handleRegenerate = async (id: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, isStreaming: true } : m)));
    const target = messages.find((m) => m.id === id);
    const response = await chatService.sendMessage(activeId, target?.content ?? '');
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...response, id } : m)));
  };

  const handleClear = () => {
    setMessages([]);
    showToast({ title: 'Conversation cleared', variant: 'info' });
  };

  return (
    <div className="flex h-full">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-white lg:flex">
        <div className="border-b border-border p-3">
          <Button size="sm" className="w-full justify-center" onClick={() => { setActiveId(null); handleClear(); }}>
            <MessageSquarePlus className="h-3.5 w-3.5" /> New conversation
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {conversations?.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveId(conv.id)}
              className={cn(
                'flex w-full flex-col gap-0.5 rounded-md px-3 py-2 text-left transition-colors',
                (activeId ?? 'c1') === conv.id ? 'bg-primary-50' : 'hover:bg-slate-50'
              )}
            >
              <span className="flex items-center gap-1.5 truncate text-sm font-medium text-slate-800">
                {conv.pinned && <Pin className="h-3 w-3 shrink-0 text-primary" />}
                {conv.title}
              </span>
              <span className="text-xs text-slate-400">
                {conv.messageCount} messages · {formatRelativeTime(conv.updatedAt)}
              </span>
            </button>
          ))}
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-border bg-white px-6 py-2.5">
          <p className="text-xs text-slate-400">
            Grounded in <span className="font-medium text-slate-600">27 knowledge sources</span>
          </p>
          <Button variant="ghost" size="sm" onClick={handleClear}>
            <Trash2 className="h-3.5 w-3.5" /> Clear chat
          </Button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto py-4">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <p className="text-sm font-medium text-slate-900">Ask RetailMind AI anything about your operations</p>
              <p className="mt-1 text-xs text-slate-500">Answers are grounded in your indexed knowledge base with citations.</p>
              <div className="mt-6 grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => handleSend(q.text)}
                    className="rounded-md border border-border bg-white px-3 py-2.5 text-left text-xs text-slate-600 shadow-subtle hover:border-primary hover:text-slate-900"
                  >
                    <span className="mb-1 block text-[10px] font-medium uppercase tracking-wide text-primary">{q.category}</span>
                    {q.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <ChatBubble key={message.id} message={message} onFeedback={handleFeedback} onRegenerate={handleRegenerate} />
            ))
          )}
        </div>

        <MessageInput onSend={handleSend} />
      </div>
    </div>
  );
}
