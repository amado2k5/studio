'use client';

import { useChat } from '@/hooks/use-chat';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

export default function ChatLayout({ chatId }: { chatId: string }) {
  const { messages, sendMessage, loading } = useChat(chatId);

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto bg-card shadow-lg">
      <ChatHeader />
      <MessageList messages={messages} loading={loading} />
      <MessageInput onSendMessage={sendMessage} />
    </div>
  );
}
