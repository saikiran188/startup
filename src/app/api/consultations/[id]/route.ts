import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status, meetingLink } = body;

    const updated = db.updateConsultationStatus(id, status, meetingLink);

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Consultation not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, consultation: updated });
  } catch (error) {
    console.error('Error updating consultation:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
