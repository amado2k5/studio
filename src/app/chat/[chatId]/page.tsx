import ChatLayout from '@/components/chat/ChatLayout';

export default function ChatPage({ params }: { params: { chatId: string } }) {
  return <ChatLayout chatId={params.chatId} />;
}
