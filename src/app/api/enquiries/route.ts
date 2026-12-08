import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search')?.toLowerCase();

    let enquiries = db.getEnquiries();

    if (status && status !== 'All') {
      enquiries = enquiries.filter((e) => e.status.toLowerCase() === status.toLowerCase());
    }

    if (search) {
      enquiries = enquiries.filter(
        (e) =>
          e.fullName.toLowerCase().includes(search) ||
          e.email.toLowerCase().includes(search) ||
          (e.companyName && e.companyName.toLowerCase().includes(search)) ||
          e.referenceId.toLowerCase().includes(search) ||
          e.serviceRequired.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({ success: true, enquiries });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot check for spam protection
    if (body.website_url_honeypot) {
      return NextResponse.json({ success: true, message: 'Enquiry received' }, { status: 200 });
    }

    // Required fields validation
    const { fullName, email, phone, country, serviceRequired, projectBudget, expectedTimeline, projectDescription } = body;

    if (!fullName || !email || !phone || !serviceRequired || !projectDescription) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required fields (Name, Email, Phone, Service, and Project Description).' },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const enquiry = db.createEnquiry({
      fullName: fullName.trim(),
      companyName: body.companyName?.trim() || '',
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      country: country?.trim() || 'Global / Remote',
      serviceRequired,
      projectBudget: projectBudget || 'Not specified',
      expectedTimeline: expectedTimeline || 'Flexible',
      projectDescription: projectDescription.trim(),
      attachmentLink: body.attachmentLink?.trim() || ''
    });

    // Forward enquiry to Google Sheets webhook if configured
    const sheetWebhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    let sheetSynced = false;
    if (sheetWebhookUrl) {
      try {
        const istTimestamp = new Date(enquiry.createdAt).toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          dateStyle: 'medium',
          timeStyle: 'medium',
        });
        const sheetRes = await fetch(sheetWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp: istTimestamp,
            createdAt: enquiry.createdAt,
            referenceId: enquiry.referenceId,
            fullName: enquiry.fullName,
            companyName: enquiry.companyName,
            email: enquiry.email,
            phone: enquiry.phone,
            country: enquiry.country,
            serviceRequired: enquiry.serviceRequired,
            projectBudget: enquiry.projectBudget,
            expectedTimeline: enquiry.expectedTimeline,
            projectDescription: enquiry.projectDescription,
            attachmentLink: enquiry.attachmentLink,
            status: enquiry.status,
          }),
        });
        const contentType = sheetRes.headers.get('content-type') || '';
        if (sheetRes.ok && contentType.includes('application/json')) {
          const sheetData = await sheetRes.json();
          sheetSynced = sheetData?.status === 'ok';
        } else {
          console.error('Google Sheet webhook returned non-JSON response (check Web App access is set to Anyone).');
        }
      } catch (sheetError) {
        console.error('Google Sheet webhook sync failed:', sheetError);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Your project inquiry has been received successfully.',
      referenceId: enquiry.referenceId,
      sheetSynced,
      enquiry
    });
  } catch (error) {
    console.error('Error creating enquiry:', error);
    return NextResponse.json({ success: false, error: 'Failed to submit inquiry' }, { status: 500 });
  }
}
