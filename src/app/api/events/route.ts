import { NextRequest, NextResponse } from 'next/server';
import { getEvents, createEvent } from '@/lib/db';
import { EventItem } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search')?.toLowerCase();
    const status = searchParams.get('status');

    let events = getEvents();

    if (status && status !== 'all') {
      events = events.filter(e => e.status === status);
    }

    if (category && category !== 'All') {
      events = events.filter(e => e.category === category);
    }

    if (search) {
      events = events.filter(e => 
        e.title.toLowerCase().includes(search) || 
        e.description.toLowerCase().includes(search) ||
        e.location.toLowerCase().includes(search) ||
        e.speaker.name.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({ success: true, events });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to fetch events';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.title || !body.date || !body.time || !body.location || !body.capacity) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required event details.' },
        { status: 400 }
      );
    }

    const defaultBanners = [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80'
    ];

    const newEvent = createEvent({
      title: body.title,
      description: body.description || '',
      category: body.category || 'Technology',
      date: body.date,
      time: body.time,
      location: body.location,
      isVirtual: Boolean(body.isVirtual),
      virtualLink: body.virtualLink || '',
      capacity: Number(body.capacity),
      bannerUrl: body.bannerUrl || defaultBanners[Math.floor(Math.random() * defaultBanners.length)],
      speaker: {
        name: body.speakerName || 'Featured Guest Speaker',
        role: body.speakerRole || 'Industry Specialist',
        avatar: body.speakerAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
      },
      status: body.status || 'published'
    } as Omit<EventItem, 'id' | 'registeredCount' | 'createdAt'>);

    return NextResponse.json({ success: true, event: newEvent }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create event';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
