import { useRef } from "react";
import { Send, Paperclip, Loader2 } from "lucide-react";
import { quickReplies } from "./types";

interface ChatInputBarProps {
  input: string;
  setInput: (val: string) => void;
  sending: boolean;
  onSend: (text: string) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ChatInputBar = ({
  input,
  setInput,
  sending,
  onSend,
  onFileUpload,
}: ChatInputBarProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || sending) return;
    onSend(input);
  };

  return (
    <>
      {/* Quick Replies */}
      <div className="px-4 md:px-6 py-2 border-t border-border/50 bg-background/50 flex gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {quickReplies.map((reply) => (
          <button
            key={reply}
            onClick={() => onSend(reply)}
            className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors shrink-0"
          >
            {reply}
          </button>
        ))}
      </div>

      {/* Chat Input Bar */}
      <div className="p-3 md:p-4 border-t border-border bg-card">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileUpload}
            className="hidden"
            accept="image/*,.pdf"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 rounded-xl border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            title="إرفاق صورة أو وثيقة"
          >
            <Paperclip className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب استفسارك أو رقم القطعة هنا..."
            className="flex-1 bg-muted/40 border border-border rounded-xl px-4 py-3 text-sm md:text-base outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="p-3 bg-primary text-primary-foreground rounded-xl active:scale-95 disabled:opacity-40 transition-all hover:bg-primary/90 promo-cta"
          >
            {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>
      </div>
    </>
  );
};

export default ChatInputBar;
