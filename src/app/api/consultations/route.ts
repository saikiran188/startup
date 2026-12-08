import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const consultations = db.getConsultations();
    return NextResponse.json({ success: true, consultations });
  } catch (error) {
    console.error('Error fetching consultations:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot check
    if (body.company_fax_honeypot) {
      return NextResponse.json({ success: true, message: 'Consultation request received' });
    }

    const { fullName, email, preferredDate, preferredTime, serviceInterested, discussionTopic } = body;

    if (!fullName || !email || !preferredDate || !preferredTime || !serviceInterested) {
      return NextResponse.json(
        { success: false, error: 'Please fill in your name, email, preferred date, time, and service.' },
        { status: 400 }
      );
    }

    const consultation = db.createConsultation({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: body.phone?.trim() || '',
      companyName: body.companyName?.trim() || '',
      preferredDate,
      preferredTime,
      serviceInterested,
      discussionTopic: discussionTopic?.trim() || 'General Project Discovery'
    });

    return NextResponse.json({
      success: true,
      message: 'Consultation scheduled successfully.',
      referenceId: consultation.referenceId,
      consultation
    });
  } catch (error) {
    console.error('Error scheduling consultation:', error);
    return NextResponse.json({ success: false, error: 'Failed to schedule consultation' }, { status: 500 });
  }
}
