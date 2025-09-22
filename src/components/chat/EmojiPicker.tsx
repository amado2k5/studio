'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';

const emojis = [
  '😀', '😂', '😍', '🤔', '👍', '❤️', '🎉', '🔥', 
  '😊', '😭', '🤯', '🙏', '🚀', '💯', '👋', '👀'
];

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
}

export function EmojiPicker({ onEmojiSelect }: EmojiPickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open emoji picker">
          <Smile className="h-5 w-5 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2 border-none bg-secondary shadow-lg rounded-xl">
        <div className="grid grid-cols-4 gap-2">
          {emojis.map((emoji) => (
            <Button
              key={emoji}
              variant="ghost"
              size="icon"
              className="text-2xl rounded-lg hover:bg-primary/20"
              onClick={() => onEmojiSelect(emoji)}
            >
              {emoji}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
