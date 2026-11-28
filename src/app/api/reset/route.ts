import { NextResponse } from 'next/server';
import { resetDatabase } from '@/lib/db';

export async function POST() {
  try {
    const data = resetDatabase();
    return NextResponse.json({
      success: true,
      message: 'Database reset to default seed state.',
      eventCount: data.events.length,
      registrationCount: data.registrations.length
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error resetting database';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
