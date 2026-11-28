import { EventItem, Registration } from './types';

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'India AI & Cloud Summit 2026',
    description: 'Join industry pioneers to explore the next generation of generative AI models, cloud-native architectures, and ethical AI deployment across Indian enterprise ecosystems.',
    category: 'AI & Data',
    date: '2026-12-15',
    time: '10:00 AM - 05:00 PM',
    location: 'BIEC Convention Centre, Tumkur Road, Bengaluru & Virtual',
    isVirtual: true,
    virtualLink: 'https://meet.google.com/ai-summit-india-2026',
    capacity: 250,
    registeredCount: 184,
    bannerUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Dr. Aditi Sengupta',
      role: 'VP of AI Research, IndicBrain Tech',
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
    location: 'T-Hub Innovation Complex, Gachibowli, Hyderabad',
    isVirtual: false,
    capacity: 60,
    registeredCount: 52,
    bannerUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Rohan Deshmukh',
      role: 'Principal Architect & Open Source Contributor',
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
    location: 'Nesco Centre, Western Express Highway, Goregaon, Mumbai',
    isVirtual: true,
    virtualLink: 'https://stream.designexpo.in/live',
    capacity: 120,
    registeredCount: 120, // Full capacity example!
    bannerUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Tanvi Kulkarni',
      role: 'Head of Product Design, Studio Kraft',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-10-15T11:00:00Z'
  },
  {
    id: 'evt-4',
    title: 'Startup Pitch & Founders Networking Night',
    description: 'Connect with top angel investors, venture capitalists, and high-growth Indian tech founders. Features live 3-minute pitches followed by an open networking dinner.',
    category: 'Networking',
    date: '2027-01-10',
    time: '06:00 PM - 09:30 PM',
    location: 'Aerocity Grand Ballroom, New Delhi',
    isVirtual: false,
    capacity: 100,
    registeredCount: 38,
    bannerUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Vikramaditya Singhania',
      role: 'Managing Partner, Bharat Seed Fund',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-10-25T16:00:00Z'
  },
  {
    id: 'evt-5',
    title: 'Cybersecurity & Zero-Trust Defense Workshop',
    description: 'Hands-on offensive and defensive cybersecurity simulation. Learn zero-trust architecture, API protection, and real-time vulnerability mitigation strategies.',
    category: 'Workshop',
    date: '2027-01-18',
    time: '09:30 AM - 03:30 PM',
    location: 'IIT Madras Research Park, Taramani, Chennai',
    isVirtual: false,
    capacity: 40,
    registeredCount: 14,
    bannerUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Kavita Iyer',
      role: 'Chief Information Security Officer, CyberSuraksha',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80'
    },
    status: 'published',
    createdAt: '2026-11-01T10:15:00Z'
  },
  {
    id: 'evt-6',
    title: 'FinTech Revolution & Digital Rupee Conclave',
    description: 'Deep dive into digital banking trends, high-frequency settlement systems, regulatory sandbox frameworks, and modern cross-border financial rails.',
    category: 'Business',
    date: '2027-02-05',
    time: '01:00 PM - 05:00 PM',
    location: 'Bandra-Kurla Complex (BKC), Mumbai & Webcast',
    isVirtual: true,
    virtualLink: 'https://fintechconclave.org.in/webcast-2027',
    capacity: 150,
    registeredCount: 45,
    bannerUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    speaker: {
      name: 'Arjun Narang',
      role: 'Director of Payments Innovation, BharatPay Gateway',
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
    eventTitle: 'India AI & Cloud Summit 2026',
    eventDate: '2026-12-15',
    eventLocation: 'BIEC Convention Centre, Tumkur Road, Bengaluru & Virtual',
    participantName: 'Aarav Mehta',
    participantEmail: 'aarav.mehta@example.com',
    participantPhone: '+91 98201 23456',
    organization: 'IndicWave Systems',
    ticketsCount: 1,
    registeredAt: '2026-11-20T10:30:00Z',
    status: 'confirmed'
  },
  {
    id: 'reg-102',
    eventId: 'evt-1',
    eventTitle: 'India AI & Cloud Summit 2026',
    eventDate: '2026-12-15',
    eventLocation: 'BIEC Convention Centre, Tumkur Road, Bengaluru & Virtual',
    participantName: 'Ananya Sharma',
    participantEmail: 'ananya.s@techcorp.in',
    participantPhone: '+91 98450 98765',
    organization: 'TechCorp Digital Labs',
    ticketsCount: 2,
    registeredAt: '2026-11-22T14:15:00Z',
    status: 'confirmed'
  },
  {
    id: 'reg-103',
    eventId: 'evt-2',
    eventTitle: 'Full-Stack Next.js 16 & Serverless Masterclass',
    eventDate: '2026-12-20',
    eventLocation: 'T-Hub Innovation Complex, Gachibowli, Hyderabad',
    participantName: 'Devendra Verma',
    participantEmail: 'devendra.v@devhub.in',
    participantPhone: '+91 98110 34567',
    organization: 'DevHub Studio Hyderabad',
    ticketsCount: 1,
    registeredAt: '2026-11-25T16:45:00Z',
    status: 'confirmed'
  }
];
