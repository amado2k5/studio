'use client';

import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function ChatHeader() {
  const { toast } = useToast();

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(
      () => {
        toast({
          title: 'Link Copied!',
          description: 'You can now share this chat room with others.',
        });
      },
      (err) => {
        toast({
          title: 'Error',
          description: 'Could not copy the link.',
          variant: 'destructive',
        });
        console.error('Could not copy text: ', err);
      }
    );
  };

  return (
    <header className="flex items-center justify-between p-4 border-b bg-secondary/50">
      <h1 className="text-xl font-bold font-headline text-primary">BoozBaalChat</h1>
      <Button variant="ghost" size="icon" onClick={handleShare} aria-label="Share Chat">
        <Share2 className="h-5 w-5" />
      </Button>
    </header>
  );
}
