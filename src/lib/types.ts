export type EventCategory = 
  | 'Technology' 
  | 'Design' 
  | 'Business' 
  | 'Workshop' 
  | 'Networking' 
  | 'AI & Data';

export type EventStatus = 'published' | 'draft' | 'completed' | 'cancelled';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  location: string;
  isVirtual: boolean;
  virtualLink?: string;
  capacity: number;
  registeredCount: number;
  bannerUrl: string;
  speaker: {
    name: string;
    role: string;
    avatar?: string;
  };
  status: EventStatus;
  createdAt: string;
}

export interface Registration {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventLocation: string;
  participantName: string;
  participantEmail: string;
  participantPhone: string;
  organization?: string;
  ticketsCount: number;
  registeredAt: string;
  status: 'confirmed' | 'cancelled';
}

export interface EventFormData {
  title: string;
  description: string;
  category: EventCategory;
  date: string;
  time: string;
  location: string;
  isVirtual: boolean;
  virtualLink?: string;
  capacity: number;
  bannerUrl?: string;
  speakerName: string;
  speakerRole: string;
  status: EventStatus;
}
