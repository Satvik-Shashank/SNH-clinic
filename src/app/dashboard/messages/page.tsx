'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Send,
  Plus,
  Search,
  MessageSquare,
  ArrowLeft,
  Loader2,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { formatTime } from '@/lib/utils';

type Conversation = {
  id: string;
  title: string;
  otherParticipants: { id: string; name: string; role: string }[];
  lastMessage?: { content: string; senderId: string; createdAt: string; isRead: boolean } | null;
  lastMessageAt: string;
};

type Message = {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
};

type Recipient = {
  id: string;
  name: string;
  role: string;
};

export default function PatientMessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loadingConvs, setLoadingConvs] = useState(true);
  const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);

  // New Chat states
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [loadingRecipients, setLoadingRecipients] = useState(false);
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [currentUserId, setCurrentUserId] = useState<string>('');

  // Load conversations on mount
  async function loadConversations() {
    try {
      const savedUser = localStorage.getItem('snh_user');
      if (savedUser) {
        setCurrentUserId(JSON.parse(savedUser).id);
      }

      const res = await fetch('/api/messages');
      if (!res.ok) throw new Error('Failed to load conversations');
      const data = await res.json();
      setConversations(data.conversations || []);
    } catch {
      toast.error('Failed to load chats.');
    } finally {
      setLoadingConvs(false);
    }
  }

  useEffect(() => {
    loadConversations();
    
    // Poll conversations every 10 seconds for real-time feel
    const interval = setInterval(loadConversations, 10000);
    return () => clearInterval(interval);
  }, []);

  // Load messages when selected conversation changes
  useEffect(() => {
    if (!selectedConvId) {
      setMessages([]);
      return;
    }

    async function loadMessages() {
      setLoadingMsgs(true);
      try {
        const res = await fetch(`/api/messages/${selectedConvId}`);
        if (!res.ok) throw new Error('Failed to load messages');
        const data = await res.json();
        setMessages(data.messages || []);
      } catch {
        toast.error('Failed to retrieve chat history.');
      } finally {
        setLoadingMsgs(false);
      }
    }

    loadMessages();

    // Poll messages in active conversation every 5 seconds
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/messages/${selectedConvId}`);
        if (res.ok) {
          const data = await res.json();
          setMessages(data.messages || []);
        }
      } catch {
        // Fail silently on polling
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedConvId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load recipients for starting new chat
  const handleNewChatClick = async () => {
    setNewChatOpen(true);
    setLoadingRecipients(true);
    try {
      const res = await fetch('/api/messages/recipients');
      if (!res.ok) throw new Error('Failed to load recipients');
      const data = await res.json();
      setRecipients(data.recipients || []);
    } catch {
      toast.error('Failed to load chat recipients.');
    } finally {
      setLoadingRecipients(false);
    }
  };

  const handleStartChat = async (recipientId: string) => {
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiverId: recipientId, content: 'Chat initialized.' }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to start chat');

      setNewChatOpen(false);
      await loadConversations();
      setSelectedConvId(data.data.conversationId);
    } catch (err: any) {
      toast.error(err.message || 'Could not initialize chat.');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConvId) return;

    setSending(true);
    const contentToSend = newMessage;
    setNewMessage('');
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: selectedConvId, content: contentToSend }),
      });

      if (!res.ok) throw new Error('Failed to send');

      // Optimistic update
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          senderId: currentUserId,
          content: contentToSend,
          createdAt: new Date().toISOString(),
        },
      ]);
      loadConversations(); // Update last message in sidebar
    } catch {
      toast.error('Message failed to send.');
      setNewMessage(contentToSend); // Restore
    } finally {
      setSending(false);
    }
  };

  const selectedConv = conversations.find((c) => c.id === selectedConvId);
  const filteredRecipients = recipients.filter((r) =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card className="border-0 shadow-lg rounded-2xl overflow-hidden bg-white h-[calc(100vh-140px)] flex flex-col md:flex-row">
      {/* Conversations Sidebar (Left) */}
      <div className={`w-full md:w-80 shrink-0 border-r border-slate-100 flex flex-col h-full ${
        selectedConvId ? 'hidden md:flex' : 'flex'
      }`}>
        <CardHeader className="p-4 border-b border-slate-50 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-bold text-slate-900">Conversations</CardTitle>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleNewChatClick}
            className="size-8 rounded-lg text-teal-600 hover:bg-teal-50"
          >
            <Plus className="size-4" />
          </Button>
        </CardHeader>
        <ScrollArea className="flex-1">
          {loadingConvs ? (
            <div className="flex justify-center p-6">
              <Loader2 className="size-5 animate-spin text-teal-600" />
            </div>
          ) : conversations.length === 0 ? (
            <div className="text-center p-8 text-slate-400 space-y-2">
              <MessageSquare className="size-8 mx-auto text-slate-200" />
              <p className="text-xs font-semibold">No chats found.</p>
              <Button
                variant="link"
                size="sm"
                onClick={handleNewChatClick}
                className="text-teal-600 text-xs font-bold"
              >
                Start a conversation
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-slate-50 p-2 space-y-1">
              {conversations.map((conv) => {
                const isSelected = selectedConvId === conv.id;
                const isUnread = conv.lastMessage && !conv.lastMessage.isRead && conv.lastMessage.senderId !== currentUserId;
                return (
                  <div
                    key={conv.id}
                    onClick={() => setSelectedConvId(conv.id)}
                    className={`p-3 rounded-xl cursor-pointer transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'bg-teal-50/50 border border-teal-100'
                        : 'bg-white hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-200">
                      {conv.title[0]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs font-bold text-slate-950 truncate ${isUnread ? 'font-black' : ''}`}>
                          {conv.title}
                        </p>
                        <span className="text-[9px] text-slate-400">
                          {formatTime(conv.lastMessageAt)}
                        </span>
                      </div>
                      <p className={`text-xs truncate mt-0.5 ${isUnread ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                        {conv.lastMessage?.content || 'No messages yet'}
                      </p>
                    </div>
                    {isUnread && (
                      <span className="size-2 rounded-full bg-teal-500 mt-2 self-start shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Chat Window (Right) */}
      <div className={`flex-1 flex flex-col h-full bg-slate-50/50 ${
        !selectedConvId ? 'hidden md:flex items-center justify-center' : 'flex'
      }`}>
        {selectedConvId ? (
          <>
            {/* Header */}
            <div className="h-14 bg-white border-b border-slate-100 px-4 flex items-center gap-3 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedConvId(null)}
                className="md:hidden size-8"
              >
                <ArrowLeft className="size-4" />
              </Button>
              <div className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-bold border border-slate-200">
                {selectedConv?.title[0]}
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">{selectedConv?.title}</h4>
                <p className="text-[9px] text-slate-400 font-medium capitalize">
                  {selectedConv?.otherParticipants.map((p) => p.role.toLowerCase()).join(', ')}
                </p>
              </div>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {loadingMsgs ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="size-6 animate-spin text-teal-600" />
                </div>
              ) : messages.length === 0 ? (
                <p className="text-center text-xs text-slate-400 pt-10">No messages in this chat yet.</p>
              ) : (
                messages.map((msg) => {
                  const isMe = msg.senderId === currentUserId;
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[70%] rounded-2xl px-4 py-3 text-xs shadow-sm leading-relaxed ${
                        isMe
                          ? 'bg-teal-600 text-white rounded-br-none'
                          : 'bg-white text-slate-800 rounded-bl-none border border-slate-100'
                      }`}>
                        <p>{msg.content}</p>
                        <span className={`text-[8px] mt-1 block text-right ${
                          isMe ? 'text-teal-200' : 'text-slate-400'
                        }`}>
                          {formatTime(msg.createdAt)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0">
              <Input
                placeholder="Type a message..."
                required
                className="rounded-lg border-slate-200 focus:border-teal-500 flex-1"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button
                type="submit"
                disabled={sending || !newMessage.trim()}
                className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg size-10 flex items-center justify-center shrink-0 p-0"
              >
                {sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center p-8 space-y-3">
            <MessageSquare className="size-12 mx-auto text-slate-200" />
            <h3 className="text-sm font-bold text-slate-800">Select a Conversation</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Select an existing chat from the sidebar, or start a new one to communicate with the clinic.
            </p>
            <Button
              onClick={handleNewChatClick}
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs"
            >
              Start New Chat
            </Button>
          </div>
        )}
      </div>

      {/* New Chat Modal Dialogue */}
      <Dialog open={newChatOpen} onOpenChange={setNewChatOpen}>
        <DialogContent className="rounded-2xl max-w-sm max-h-[450px] flex flex-col">
          <DialogHeader className="shrink-0">
            <DialogTitle className="text-base font-bold text-slate-900">New Conversation</DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Select a staff member or doctor to start messaging.
            </DialogDescription>
          </DialogHeader>

          {/* Search bar */}
          <div className="relative shrink-0 mt-2 mb-2">
            <Search className="absolute left-3 top-3 size-4 text-slate-400" />
            <Input
              placeholder="Search by name..."
              className="rounded-lg pl-9 border-slate-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* List area */}
          <ScrollArea className="flex-1 min-h-[200px]">
            {loadingRecipients ? (
              <div className="flex justify-center p-6">
                <Loader2 className="size-6 animate-spin text-teal-600" />
              </div>
            ) : filteredRecipients.length === 0 ? (
              <p className="text-center text-xs text-slate-400 py-6">No matching recipients found.</p>
            ) : (
              <div className="divide-y divide-slate-50 space-y-1">
                {filteredRecipients.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => handleStartChat(r.id)}
                    className="p-3 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{r.name}</p>
                      <p className="text-slate-400 mt-0.5 capitalize">{r.role.toLowerCase()}</p>
                    </div>
                    <Badge variant="outline" className="text-[9px] uppercase tracking-wider py-0.5 px-2 font-semibold">
                      Select
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
