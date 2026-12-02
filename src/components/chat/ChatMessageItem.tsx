import { SignedUrlImage } from "@/components/shared/SignedUrl";
import { Bot, User } from "lucide-react";
import { Message } from "./types";

interface ChatMessageItemProps {
  msg: Message;
}

export const ChatMessageItem = ({ msg }: ChatMessageItemProps) => {
  const isUser = msg.sender === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""} animate-fade-in`}>
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
          !isUser ? "bg-primary/10 text-primary promo-avatar" : "bg-muted text-foreground"
        }`}
      >
        {!isUser ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5 text-muted-foreground" />}
      </div>
      <div
        className={`max-w-[80%] md:max-w-[65%] rounded-2xl px-4 py-3 ${
          !isUser
            ? "bg-muted/50 border border-border text-foreground shadow-sm rounded-tr-sm"
            : "bg-primary text-primary-foreground shadow-sm rounded-tl-sm promo-bubble-user"
        }`}
      >
        <p className="text-sm md:text-base leading-relaxed">{msg.text}</p>
        {msg.attachmentUrl && (
          <div className="mt-2 rounded-xl overflow-hidden border border-border/40">
            <SignedUrlImage fileRef={msg.attachmentUrl} alt="Attachment" className="max-h-48 w-full object-cover" />
          </div>
        )}
        <span
          className={`text-[10px] mt-1 block ${
            !isUser ? "text-muted-foreground" : "text-primary-foreground/80"
          }`}
        >
          {msg.time}
        </span>
      </div>
    </div>
  );
};

export default ChatMessageItem;
