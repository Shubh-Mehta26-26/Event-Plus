import { NextRequest, NextResponse } from 'next/server';
import { getEventById, updateEvent, deleteEvent } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const event = getEventById(id);
    if (!event) {
      return NextResponse.json({ success: false, error: 'Event not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, event });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error fetching event';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updates: Record<string, unknown> = {};
    if (body.title !== undefined) updates.title = body.title;
    if (body.description !== undefined) updates.description = body.description;
    if (body.category !== undefined) updates.category = body.category;
    if (body.date !== undefined) updates.date = body.date;
    if (body.time !== undefined) updates.time = body.time;
    if (body.location !== undefined) updates.location = body.location;
    if (body.isVirtual !== undefined) updates.isVirtual = Boolean(body.isVirtual);
    if (body.virtualLink !== undefined) updates.virtualLink = body.virtualLink;
    if (body.capacity !== undefined) updates.capacity = Number(body.capacity);
    if (body.bannerUrl !== undefined) updates.bannerUrl = body.bannerUrl;
    if (body.status !== undefined) updates.status = body.status;

    if (body.speakerName || body.speakerRole || body.speakerAvatar) {
      const existing = getEventById(id);
      updates.speaker = {
        name: body.speakerName ?? existing?.speaker.name ?? 'Guest Speaker',
        role: body.speakerRole ?? existing?.speaker.role ?? '',
        avatar: body.speakerAvatar ?? existing?.speaker.avatar ?? ''
      };
    }

    const updated = updateEvent(id, updates);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Event not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, event: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error updating event';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = deleteEvent(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'Event not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Event successfully deleted' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error deleting event';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
