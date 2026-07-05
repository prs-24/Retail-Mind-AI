import { useState } from 'react';
import { Send } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface MessageInputProps {
  onSend: (content: string) => void;
  disabled?: boolean;
}

export function MessageInput({ onSend, disabled }: MessageInputProps) {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (!value.trim() || disabled) return;
    onSend(value.trim());
    setValue('');
  };

  return (
    <div className="border-t border-border bg-white px-6 py-4">
      <div className="flex items-end gap-2 rounded-lg border border-border bg-white p-2 shadow-subtle focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
        <Textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask about policies, SOPs, vendor data, or analytics…"
          rows={1}
          className="max-h-32 min-h-[38px] border-none shadow-none focus-visible:ring-0"
        />
        <Button size="icon" onClick={handleSend} disabled={!value.trim() || disabled}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
      <p className="mt-2 text-[11px] text-slate-400">
        RetailMind AI retrieves answers from indexed knowledge sources. Responses may be incomplete — verify critical decisions.
      </p>
    </div>
  );
}
