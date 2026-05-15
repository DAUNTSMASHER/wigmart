"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Search, Send, User, CheckCheck, MoreVertical, Phone, Video, Paperclip, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { db } from "@/lib/firebase";
import { collection, query, where, orderBy, onSnapshot, limit, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { sendChatMessage } from "@/lib/firebaseUtils";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";

function MessagesContent() {
  const { user } = useAuthStore();
  const searchParams = useSearchParams();
  const activeParam = searchParams.get("active");
  
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(activeParam);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeParam) {
      setActiveChatId(activeParam);
    }
  }, [activeParam]);

  useEffect(() => {
    if (!user?.id) return;

    const q = query(
      collection(db, "conversations"),
      where("participants", "array-contains", user.id),
      orderBy("updatedAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const convs = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setConversations(convs);
      
      if (convs.length > 0 && !activeChatId && !activeParam) {
        setActiveChatId(convs[0].id);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user?.id, activeParam]);

  useEffect(() => {
    if (!activeChatId || !user?.id) return;

    // Mark as read when opening
    const markAsRead = async () => {
      const convRef = doc(db, "conversations", activeChatId);
      await updateDoc(convRef, {
        [`unreadCount.${user.id}`]: 0,
        updatedAt: serverTimestamp() // Refresh activity
      });
    };
    markAsRead();

    const q = query(
      collection(db, "conversations", activeChatId, "messages"),
      orderBy("createdAt", "asc"),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const msgs = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
      }, 100);
    });

    return () => unsubscribe();
  }, [activeChatId, user?.id]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChatId || !user?.id) return;

    setIsSending(true);
    try {
      await sendChatMessage(activeChatId, user.id, newMessage.trim());
      setNewMessage("");
    } catch (error: any) {
      toast.error("Failed to send message: " + error.message);
    } finally {
      setIsSending(false);
    }
  };

  const activeConv = conversations.find(c => c.id === activeChatId);

  return (
    <div className="h-[calc(100vh-160px)] flex bg-white rounded-[2.5rem] border border-border shadow-deep overflow-hidden">
      {/* Contacts Sidebar */}
      <div className="w-80 border-r border-border flex flex-col bg-white">
        <div className="p-8 border-b border-border">
          <h3 className="text-2xl font-black text-secondary tracking-tight mb-6">Concierge</h3>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/30" />
            <input
              type="text"
              placeholder="Search consults..."
              className="w-full pl-12 pr-4 py-3 bg-surface border border-border rounded-2xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-primary/5 outline-none transition-all"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
               <Loader2 className="h-8 w-8 text-primary animate-spin" />
               <p className="text-[10px] font-black text-foreground/20 uppercase tracking-widest">Opening Portal...</p>
            </div>
          ) : conversations.length === 0 ? (
            <div className="p-8 text-center">
               <p className="text-xs font-bold text-foreground/30 italic">No active consultations found.</p>
            </div>
          ) : (
            conversations.map((conv) => {
              const otherName = conv.participantNames.find((n: string, i: number) => conv.participants[i] !== user?.id) || "Concierge Agent";
              return (
                <button
                  key={conv.id}
                  onClick={() => setActiveChatId(conv.id)}
                  className={`w-full p-6 flex items-start gap-4 transition-all border-b border-border/50 ${activeChatId === conv.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-surface'}`}
                >
                  <div className="relative">
                    <div className="h-12 w-12 rounded-full bg-white shadow-soft flex items-center justify-center text-primary font-black border border-border">
                      {otherName[0]}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 h-4 w-4 bg-accent border-2 border-white rounded-full" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-black text-secondary truncate uppercase tracking-wider">{otherName}</p>
                      <span className="text-[9px] font-bold text-foreground/30">
                        {conv.updatedAt?.toDate() ? new Date(conv.updatedAt.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Active"}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-foreground/40 truncate mt-1 italic">{conv.lastMessage || "Start a consultation"}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-surface/20">
        {activeConv ? (
          <>
            {/* Chat Header */}
            <div className="h-20 px-8 border-b border-border flex items-center justify-between bg-white/80 backdrop-blur-md z-10">
              <div className="flex items-center gap-4">
                 <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-sm">
                   {activeConv.participantNames.find((n: string, i: number) => activeConv.participants[i] !== user?.id)?.[0] || "A"}
                 </div>
                 <div>
                    <p className="text-sm font-black text-secondary leading-none">
                      {activeConv.participantNames.find((n: string, i: number) => activeConv.participants[i] !== user?.id) || "Concierge Agent"}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                       <div className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                       <p className="text-[9px] font-black text-accent uppercase tracking-widest">Secured Line Active</p>
                    </div>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                 <button className="p-3 text-foreground/20 hover:text-primary transition-all rounded-xl border border-transparent hover:border-border hover:bg-white shadow-sm"><Phone className="h-4 w-4" /></button>
                 <button className="p-3 text-foreground/20 hover:text-primary transition-all rounded-xl border border-transparent hover:border-border hover:bg-white shadow-sm"><Video className="h-4 w-4" /></button>
                 <button className="p-3 text-foreground/20 hover:text-secondary transition-all rounded-xl border border-transparent hover:border-border hover:bg-white shadow-sm"><MoreVertical className="h-4 w-4" /></button>
              </div>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 p-8 overflow-y-auto space-y-8 scroll-smooth"
            >
               <div className="flex justify-center">
                  <span className="px-4 py-1.5 bg-white border border-border rounded-full text-[9px] font-black text-foreground/20 uppercase tracking-[0.3em] shadow-soft">Consultation Transcript</span>
               </div>
               
               {messages.map((msg) => {
                 const isMe = msg.senderId === user?.id;
                 return (
                  <div key={msg.id} className={`flex items-end gap-3 max-w-[75%] ${isMe ? 'ml-auto flex-row-reverse' : ''}`}>
                     <div className={`h-8 w-8 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 border border-border ${isMe ? 'bg-secondary text-white' : 'bg-white text-primary'}`}>
                        {isMe ? 'ME' : 'A'}
                     </div>
                     <div className={`p-5 rounded-[1.8rem] shadow-soft border ${isMe ? 'bg-secondary text-white border-secondary rounded-br-none' : 'bg-white text-secondary border-border rounded-bl-none'}`}>
                        <p className="text-sm font-medium leading-relaxed tracking-tight">
                          {msg.text}
                        </p>
                        <div className={`flex items-center gap-2 mt-3 ${isMe ? 'justify-end opacity-60' : 'opacity-30'}`}>
                           <p className="text-[9px] font-black uppercase tracking-widest">
                             {msg.createdAt?.toDate() ? new Date(msg.createdAt.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now"}
                           </p>
                           {isMe && <CheckCheck className="h-3 w-3" />}
                        </div>
                     </div>
                  </div>
                 );
               })}
            </div>

            {/* Input Area */}
            <div className="p-8 border-t border-border bg-white/80 backdrop-blur-md">
               <form 
                 onSubmit={handleSendMessage}
                 className="flex items-center gap-4 bg-surface border border-border rounded-[2rem] p-3 pl-6 shadow-inner focus-within:ring-4 focus-within:ring-primary/5 transition-all"
               >
                  <button type="button" className="p-2 text-foreground/20 hover:text-primary transition-all"><Paperclip className="h-5 w-5" /></button>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Discuss custom specifications..."
                    className="flex-1 bg-transparent border-none outline-none text-sm font-bold text-secondary py-2 placeholder:text-foreground/20"
                  />
                  <button 
                    type="submit"
                    disabled={isSending || !newMessage.trim()}
                    className="h-12 w-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-medium hover:bg-primary-dark transition-all disabled:opacity-50 hover:scale-[1.05] active:scale-95"
                  >
                     {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                  </button>
               </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
             <div className="h-24 w-24 bg-surface rounded-full flex items-center justify-center mb-8 border-2 border-dashed border-border">
                <User className="h-10 w-10 text-foreground/10" />
             </div>
             <h4 className="text-xl font-black text-secondary uppercase tracking-widest mb-4">Select a Consultation</h4>
             <p className="text-sm font-medium text-foreground/30 max-w-xs leading-relaxed">
               Choose an active agent or seller consultation from the sidebar to begin secure communication.
             </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BuyerMessagesPage() {
  return (
    <DashboardLayout>
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }>
        <MessagesContent />
      </Suspense>
    </DashboardLayout>
  );
}
