import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, company, email, phone, quantity, notes, items = [] } = body || {};

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    const referenceId = `MCS-RFQ-${Date.now().toString().slice(-6)}`;
    const itemsList = Array.isArray(items) && items.length > 0
      ? items.join(', ')
      : 'Custom / General Fastener Enquiry';

    const adminEmail = process.env.ADMIN_RFQ_EMAIL || process.env.SMTP_USER;

    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !adminEmail
    ) {
      return NextResponse.json(
        {
          error:
            'Email server is not configured yet. Add SMTP_HOST, SMTP_USER, SMTP_PASS, and ADMIN_RFQ_EMAIL in .env.local.',
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const summaryText = [
      `Reference ID: ${referenceId}`,
      `Client Name: ${name}`,
      `Company: ${company || 'Not specified'}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || 'Not specified'}`,
      `Selected Items: ${itemsList}`,
      `Estimated Quantity: ${quantity || 'Not specified'}`,
      `Notes / Specs: ${notes || 'None'}`,
    ].join('\n');

    // 1. Send RFQ to Admin
    await transporter.sendMail({
      from: `"MCS Fasteners RFQ Portal" <${process.env.SMTP_USER}>`,
      to: adminEmail,
      replyTo: email,
      subject: `[New OEM RFQ ${referenceId}] ${company || name} — ${itemsList}`,
      text: `A new RFQ has been submitted on the MCS Fasteners website:\n\n${summaryText}`,
    });

    // 2. Send Confirmation Copy to User
    await transporter.sendMail({
      from: `"MCS Fasteners India Ltd" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `RFQ Copy & Confirmation (${referenceId}) — MCS Fasteners India Ltd`,
      text: `Hello ${name},\n\nThank you for contacting MCS Fasteners India Ltd. Here is a copy of your submitted Request for Quotation:\n\n${summaryText}\n\nOur engineering & sales team will review your requirement and respond promptly.\n\nRegards,\nMCS Fasteners India Ltd`,
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      message: 'RFQ sent to both admin and user.',
    });
  } catch (err) {
    console.error('RFQ email dispatch error:', err);
    return NextResponse.json(
      { error: 'Failed to send email. Please check SMTP settings and try again.' },
      { status: 500 }
    );
  }
}