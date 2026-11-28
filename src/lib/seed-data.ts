import { EventItem, Registration } from './types';

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Global AI & Cloud Summit 2026',
    description: 'Join industry pioneers to explore the next generation of generative AI models, cloud-native architectures, and ethical AI deployment in enterprise applications.',
    category: 'AI & Data',
    date: '2026-12-15',
    time: '10:00 AM - 05:00 PM',
    location: 'Convention Center, Hall A, San Francisco & Online',
    isVirtual: true,
    virtualLink: 'https://meet.google.com/ai-summit-2026',
    capacity: 250,
    registeredCount: 184,
    bannerUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Dr. Elena Rostova',
      role: 'VP of AI Research, DeepMind Tech',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-10-01T09:00:00Z'
  },
  {
    id: 'evt-2',
    title: 'Full-Stack Next.js 16 & Serverless Masterclass',
    description: 'A hands-on coding workshop covering Turbopack optimizations, Server Actions, modern state management, and edge deployments with real-world project builds.',
    category: 'Technology',
    date: '2026-12-20',
    time: '02:00 PM - 06:30 PM',
    location: 'Tech Hub Auditorium, Level 3, Austin TX',
    isVirtual: false,
    capacity: 60,
    registeredCount: 52,
    bannerUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Marcus Vance',
      role: 'Principal Engineer & Open Source Author',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-10-10T14:30:00Z'
  },
  {
    id: 'evt-3',
    title: 'Design Systems & UX Craft Expo',
    description: 'Master the art of scalable UI component libraries, accessibility compliance (WCAG 2.2), and seamless collaboration between product designers and frontend developers.',
    category: 'Design',
    date: '2026-12-28',
    time: '11:00 AM - 04:00 PM',
    location: 'Creative District Loft, New York NY & Virtual Stream',
    isVirtual: true,
    virtualLink: 'https://stream.designexpo.io/live',
    capacity: 120,
    registeredCount: 120, // Full capacity example!
    bannerUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Sophia Chen',
      role: 'Head of Product Experience, Studio Lumina',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-10-15T11:00:00Z'
  },
  {
    id: 'evt-4',
    title: 'Startup Pitch & Founders Networking Night',
    description: 'Connect with top angel investors, venture capitalists, and high-growth tech founders. Features live 3-minute pitches followed by an open networking dinner.',
    category: 'Networking',
    date: '2027-01-10',
    time: '06:00 PM - 09:30 PM',
    location: 'Skyline Terrace Lounge, Seattle WA',
    isVirtual: false,
    capacity: 100,
    registeredCount: 38,
    bannerUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Alexander Ward',
      role: 'Managing Partner, Horizon Ventures',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-10-25T16:00:00Z'
  },
  {
    id: 'evt-5',
    title: 'Cybersecurity Threat Defense Workshop',
    description: 'Hands-on offensive and defensive cybersecurity simulation. Learn zero-trust architecture, API protection, and real-time vulnerability mitigation strategies.',
    category: 'Workshop',
    date: '2027-01-18',
    time: '09:30 AM - 03:30 PM',
    location: 'Cyber Lab 4, CyberPort Tower, Chicago IL',
    isVirtual: false,
    capacity: 40,
    registeredCount: 14,
    bannerUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Kavita Patel',
      role: 'Chief Information Security Officer, SecGuard',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-11-01T10:15:00Z'
  },
  {
    id: 'evt-6',
    title: 'FinTech Revolution & Web3 Payments',
    description: 'Deep dive into digital banking trends, high-frequency settlement systems, regulatory compliance frameworks, and modern cross-border financial rails.',
    category: 'Business',
    date: '2027-02-05',
    time: '01:00 PM - 05:00 PM',
    location: 'Financial Center Hall B, Boston MA & Webcast',
    isVirtual: true,
    virtualLink: 'https://fintechsummit.org/webcast-2027',
    capacity: 150,
    registeredCount: 45,
    bannerUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'David O\'Connor',
      role: 'Director of Fintech Innovation, Apex Group',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    status: 'draft',
    createdAt: '2026-11-05T08:00:00Z'
  }
];

export const INITIAL_REGISTRATIONS: Registration[] = [
  {
    id: 'reg-101',
    eventId: 'evt-1',
    eventTitle: 'Global AI & Cloud Summit 2026',
    eventDate: '2026-12-15',
    eventLocation: 'Convention Center, Hall A, San Francisco & Online',
    participantName: 'Liam Jackson',
    participantEmail: 'liam.jackson@example.com',
    participantPhone: '+1 (555) 234-5678',
    organization: 'NeuralWave Dynamics',
    ticketsCount: 1,
    registeredAt: '2026-11-20T10:30:00Z',
    status: 'confirmed'
  },
  {
    id: 'reg-102',
    eventId: 'evt-1',
    eventTitle: 'Global AI & Cloud Summit 2026',
    eventDate: '2026-12-15',
    eventLocation: 'Convention Center, Hall A, San Francisco & Online',
    participantName: 'Ananya Sharma',
    participantEmail: 'ananya.s@techcorp.io',
    participantPhone: '+1 (555) 987-6543',
    organization: 'TechCorp International',
    ticketsCount: 2,
    registeredAt: '2026-11-22T14:15:00Z',
    status: 'confirmed'
  },
  {
    id: 'reg-103',
    eventId: 'evt-2',
    eventTitle: 'Full-Stack Next.js 16 & Serverless Masterclass',
    eventDate: '2026-12-20',
    eventLocation: 'Tech Hub Auditorium, Level 3, Austin TX',
    participantName: 'Carlos Ramirez',
    participantEmail: 'carlos.r@devlab.com',
    participantPhone: '+1 (555) 345-6789',
    organization: 'DevLab Studio',
    ticketsCount: 1,
    registeredAt: '2026-11-25T16:45:00Z',
    status: 'confirmed'
  }
];
