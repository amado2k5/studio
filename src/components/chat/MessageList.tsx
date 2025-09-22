'use client';

import * as React from 'react';
import { type Message } from '@/lib/types';
import { formatRelative } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';

interface MessageListProps {
  messages: Message[];
  loading: boolean;
}

export default function MessageList({ messages, loading }: MessageListProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto">
      <div className="flex flex-col gap-4">
        {loading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-40" />
              </div>
            </div>
          ))}

        {!loading &&
          messages.map((message) => (
            <div
              key={message.id}
              className="flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-secondary text-primary font-bold">
                A
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-sm">Anonymous</span>
                  <span className="text-xs text-muted-foreground">
                    {message.timestamp
                      ? formatRelative(message.timestamp.toDate(), new Date())
                      : ''}
                  </span>
                </div>
                <div className="mt-1 rounded-lg bg-primary text-primary-foreground p-3 max-w-md break-words">
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
