import fs from 'fs';
import path from 'path';
import { EventItem, Registration } from './types';
import { INITIAL_EVENTS, INITIAL_REGISTRATIONS } from './seed-data';

interface DatabaseSchema {
  events: EventItem[];
  registrations: Registration[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// In-memory fallback
let memoryDb: DatabaseSchema = {
  events: [...INITIAL_EVENTS],
  registrations: [...INITIAL_REGISTRATIONS]
};

function ensureDbFile(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      const initial: DatabaseSchema = {
        events: INITIAL_EVENTS,
        registrations: INITIAL_REGISTRATIONS
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      memoryDb = initial;
      return initial;
    }

    const content = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(content) as DatabaseSchema;
    memoryDb = parsed;
    return parsed;
  } catch (err) {
    console.warn('File DB read failed, using in-memory store:', err);
    return memoryDb;
  }
}

function writeDbFile(data: DatabaseSchema): void {
  try {
    memoryDb = data;
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn('File DB write failed, updating in-memory only:', err);
    memoryDb = data;
  }
}

export function getEvents(): EventItem[] {
  const db = ensureDbFile();
  return db.events;
}

export function getEventById(id: string): EventItem | undefined {
  const db = ensureDbFile();
  return db.events.find(e => e.id === id);
}

export function createEvent(eventData: Omit<EventItem, 'id' | 'registeredCount' | 'createdAt'>): EventItem {
  const db = ensureDbFile();
  const newEvent: EventItem = {
    ...eventData,
    id: `evt-${Date.now()}`,
    registeredCount: 0,
    createdAt: new Date().toISOString()
  };
  
  db.events.unshift(newEvent);
  writeDbFile(db);
  return newEvent;
}

export function updateEvent(id: string, updates: Partial<EventItem>): EventItem | null {
  const db = ensureDbFile();
  const index = db.events.findIndex(e => e.id === id);
  if (index === -1) return null;

  db.events[index] = {
    ...db.events[index],
    ...updates
  };
  writeDbFile(db);
  return db.events[index];
}

export function deleteEvent(id: string): boolean {
  const db = ensureDbFile();
  const index = db.events.findIndex(e => e.id === id);
  if (index === -1) return false;

  db.events.splice(index, 1);
  // Also clean up registrations for this event
  db.registrations = db.registrations.filter(r => r.eventId !== id);
  writeDbFile(db);
  return true;
}

export function getRegistrations(eventId?: string): Registration[] {
  const db = ensureDbFile();
  if (eventId) {
    return db.registrations.filter(r => r.eventId === eventId);
  }
  return db.registrations;
}

export function createRegistration(params: {
  eventId: string;
  participantName: string;
  participantEmail: string;
  participantPhone: string;
  organization?: string;
  ticketsCount: number;
}): { success: boolean; registration?: Registration; error?: string } {
  const db = ensureDbFile();
  const event = db.events.find(e => e.id === params.eventId);

  if (!event) {
    return { success: false, error: 'Event not found.' };
  }

  if (event.status !== 'published') {
    return { success: false, error: 'Registration is not open for this event.' };
  }

  // Check duplicate registration for the same email on this event
  const existing = db.registrations.find(
    r => r.eventId === params.eventId && r.participantEmail.toLowerCase() === params.participantEmail.toLowerCase() && r.status === 'confirmed'
  );

  if (existing) {
    return { success: false, error: 'This email is already registered for this event.' };
  }

  // Check capacity
  const requested = params.ticketsCount || 1;
  if (event.registeredCount + requested > event.capacity) {
    const remaining = Math.max(0, event.capacity - event.registeredCount);
    return {
      success: false,
      error: remaining === 0
        ? 'Sorry, this event is already sold out!'
        : `Only ${remaining} ticket(s) remaining for this event.`
    };
  }

  const newReg: Registration = {
    id: `reg-${Date.now()}`,
    eventId: event.id,
    eventTitle: event.title,
    eventDate: event.date,
    eventLocation: event.location,
    participantName: params.participantName.trim(),
    participantEmail: params.participantEmail.trim().toLowerCase(),
    participantPhone: params.participantPhone.trim(),
    organization: params.organization?.trim(),
    ticketsCount: requested,
    registeredAt: new Date().toISOString(),
    status: 'confirmed'
  };

  db.registrations.unshift(newReg);
  event.registeredCount += requested;
  writeDbFile(db);

  return { success: true, registration: newReg };
}

export function cancelRegistration(registrationId: string): boolean {
  const db = ensureDbFile();
  const reg = db.registrations.find(r => r.id === registrationId);
  if (!reg || reg.status === 'cancelled') return false;

  reg.status = 'cancelled';
  const event = db.events.find(e => e.id === reg.eventId);
  if (event) {
    event.registeredCount = Math.max(0, event.registeredCount - reg.ticketsCount);
  }

  writeDbFile(db);
  return true;
}

export function resetDatabase(): DatabaseSchema {
  const initial: DatabaseSchema = {
    events: [...INITIAL_EVENTS],
    registrations: [...INITIAL_REGISTRATIONS]
  };
  writeDbFile(initial);
  return initial;
}
