import { useState } from 'react';
import { Bot, Copy, RotateCcw, ThumbsDown, ThumbsUp, User, Zap } from 'lucide-react';
import { CitationCard } from './CitationCard';
import { formatLatency } from '@/utils/formatters';
import { cn } from '@/utils/cn';
import type { ChatMessage } from '@/types';

interface ChatBubbleProps {
  message: ChatMessage;
  onRegenerate?: (id: string) => void;
  onFeedback?: (id: string, feedback: 'up' | 'down') => void;
}

export function ChatBubble({ message, onRegenerate, onFeedback }: ChatBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (isUser) {
    return (
      <div className="flex justify-end gap-3 px-6 py-3">
        <div className="max-w-[70%] rounded-lg bg-primary px-4 py-2.5 text-sm text-white shadow-subtle">
          {message.content}
        </div>
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
          <User className="h-3.5 w-3.5" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 px-6 py-3">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">
        <Bot className="h-3.5 w-3.5" />
      </div>
      <div className="max-w-[80%] flex-1">
        <div className="rounded-lg border border-border bg-white px-4 py-3 text-sm leading-relaxed text-slate-800 shadow-subtle">
          {message.isStreaming ? (
            <span className="inline-flex gap-1">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-slate-400" />
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-slate-400 [animation-delay:0.2s]" />
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-slate-400 [animation-delay:0.4s]" />
            </span>
          ) : (
            message.content
          )}
        </div>

        {!message.isStreaming && (message.latencyMs || message.confidence) && (
          <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-400">
            {message.latencyMs && (
              <span className="inline-flex items-center gap-1">
                <Zap className="h-3 w-3" /> {formatLatency(message.latencyMs)}
              </span>
            )}
            {message.confidence && <span>Confidence {message.confidence}%</span>}
          </div>
        )}

        {message.citations && message.citations.length > 0 && (
          <div className="mt-3">
            <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-400">
              Retrieved sources
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {message.citations.map((citation) => (
                <CitationCard key={citation.id} citation={citation} />
              ))}
            </div>
          </div>
        )}

        {!message.isStreaming && (
          <div className="mt-2 flex items-center gap-1">
            <button
              onClick={handleCopy}
              className="flex h-6 items-center gap-1 rounded-md px-1.5 text-[11px] text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <Copy className="h-3 w-3" /> {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              onClick={() => onRegenerate?.(message.id)}
              className="flex h-6 items-center gap-1 rounded-md px-1.5 text-[11px] text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <RotateCcw className="h-3 w-3" /> Regenerate
            </button>
            <button
              onClick={() => onFeedback?.(message.id, 'up')}
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-md hover:bg-slate-100',
                message.feedback === 'up' ? 'text-success' : 'text-slate-400'
              )}
            >
              <ThumbsUp className="h-3 w-3" />
            </button>
            <button
              onClick={() => onFeedback?.(message.id, 'down')}
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-md hover:bg-slate-100',
                message.feedback === 'down' ? 'text-danger' : 'text-slate-400'
              )}
            >
              <ThumbsDown className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
