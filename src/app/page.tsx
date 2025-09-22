import { redirect } from 'next/navigation';
import { randomUUID } from 'crypto';

export default function Home() {
  // Generate a unique ID for the new chat room.
  const chatId = randomUUID();
  // Redirect to the new chat room.
  redirect(`/chat/${chatId}`);
}
