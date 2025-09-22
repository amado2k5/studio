import type { Timestamp } from 'firebase/firestore';

export type Message = {
  id: string;
  content: string;
  timestamp: Timestamp;
};
