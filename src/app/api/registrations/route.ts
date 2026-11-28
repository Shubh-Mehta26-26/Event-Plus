import { NextRequest, NextResponse } from 'next/server';
import { getRegistrations, createRegistration } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get('eventId') || undefined;
    const email = searchParams.get('email')?.toLowerCase();

    let list = getRegistrations(eventId);
    if (email) {
      list = list.filter(r => r.participantEmail.toLowerCase() === email);
    }

    return NextResponse.json({ success: true, registrations: list });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error fetching registrations';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.eventId || !body.participantName || !body.participantEmail || !body.participantPhone) {
      return NextResponse.json(
        { success: false, error: 'Please provide all mandatory participant fields.' },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.participantEmail)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const result = createRegistration({
      eventId: body.eventId,
      participantName: body.participantName,
      participantEmail: body.participantEmail,
      participantPhone: body.participantPhone,
      organization: body.organization,
      ticketsCount: Math.max(1, Number(body.ticketsCount) || 1)
    });

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      registration: result.registration,
      message: 'Registration confirmed!'
    }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Registration failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
