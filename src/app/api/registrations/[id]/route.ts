import { NextRequest, NextResponse } from 'next/server';
import { cancelRegistration } from '@/lib/db';

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const ok = cancelRegistration(id);
    if (!ok) {
      return NextResponse.json({ success: false, error: 'Registration not found or already cancelled' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Registration cancelled successfully' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error cancelling registration';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
