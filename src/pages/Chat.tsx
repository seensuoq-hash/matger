import { useState, useRef, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { toast } from "sonner";
import { Message, autoReplies } from "@/components/chat/types";
import ChatMessageItem from "@/components/chat/ChatMessageItem";
import ChatInputBar from "@/components/chat/ChatInputBar";
import ChatHeader from "@/components/chat/ChatHeader";

const Chat = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const fetchMessages = useCallback(async () => {
    if (!user) {
      setMessages([
        {
          id: "welcome",
          text: "مرحباً بك في دعم قطع الغيار! يرجى تسجيل الدخول للاحتفاظ بمحادثتك وتلقي ردود الدعم الفني.",
          sender: "support",
          time: "الآن",
        },
      ]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("support_messages")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });

      if (error) throw error;

      if (data && data.length > 0) {
        setMessages(
          data.map((m) => ({
            id: m.id,
            text: m.message,
            sender: m.sender_role as "user" | "support" | "bot",
            time: new Date(m.created_at).toLocaleTimeString("ar-YE", { hour: "2-digit", minute: "2-digit" }),
            attachmentUrl: m.attachment_url,
          }))
        );
      } else {
        setMessages([
          {
            id: "welcome",
            text: "مرحباً بك في دعم قطع الغيار! كيف يمكننا مساعدتك اليوم؟",
            sender: "support",
            time: "الآن",
          },
        ]);
      }
    } catch (err) {
      console.error("Failed to load chat messages", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  // Realtime subscription for incoming replies
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel(`chat_${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "support_messages",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const m = payload.new as any;
          setMessages((prev) => {
            if (prev.some((p) => p.id === m.id)) return prev;
            return [
              ...prev,
              {
                id: m.id,
                text: m.message,
                sender: m.sender_role as "user" | "support" | "bot",
                time: new Date(m.created_at).toLocaleTimeString("ar-YE", { hour: "2-digit", minute: "2-digit" }),
                attachmentUrl: m.attachment_url,
              },
            ];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string, attachmentUrl?: string) => {
    if (!text.trim() && !attachmentUrl) return;
    if (!user) {
      toast.info("يرجى تسجيل الدخول للتواصل مع الدعم الفني");
      navigate("/auth");
      return;
    }

    setSending(true);
    const tempId = Date.now().toString();
    const userMsg: Message = {
      id: tempId,
      text,
      sender: "user",
      time: "الآن",
      attachmentUrl,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      const { error } = await supabase.from("support_messages").insert({
        user_id: user.id,
        sender_role: "user",
        message: text,
        attachment_url: attachmentUrl || null,
      });

      if (error) throw error;

      // Smart automated response if matching quick replies
      const matchedReply = autoReplies[text.trim()];
      if (matchedReply) {
        setTimeout(async () => {
          await supabase.from("support_messages").insert({
            user_id: user.id,
            sender_role: "bot",
            message: matchedReply,
          });
        }, 600);
      }
    } catch (err: any) {
      toast.error(err.message || "تعذر إرسال الرسالة");
    } finally {
      setSending(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    toast.info("جارِ رفع الملف المرفق...");
    try {
      const url = await uploadToStorage("quotes", file, user.id);
      await sendMessage("مرفق صورة / وثيقة", url);
    } catch (err: any) {
      toast.error(err.message || "فشل رفع الملف");
    }
  };

  return (
    <AppLayout>
      <ChatHeader onBack={() => navigate(-1)} />

      <div className="max-w-4xl mx-auto md:my-4 bg-card md:border md:border-border md:rounded-3xl shadow-sm flex flex-col md:h-[750px] overflow-hidden" dir="rtl">
        {/* Messages Scroll Area */}
        <div className="flex-1 px-4 md:px-6 py-5 space-y-4 overflow-y-auto min-h-[55vh]">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : (
            messages.map((msg) => <ChatMessageItem key={msg.id} msg={msg} />)
          )}
          <div ref={bottomRef} />
        </div>

        <ChatInputBar
          input={input}
          setInput={setInput}
          sending={sending}
          onSend={sendMessage}
          onFileUpload={handleFileUpload}
        />
      </div>
    </AppLayout>
  );
};

export default Chat;
