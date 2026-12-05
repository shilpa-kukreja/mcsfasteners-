import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      selectedProducts = [],
      fullName = '',
      companyName = '',
      email = '',
      phone = '',
      quantity = '',
      notes = '',
    } = body;

    if (!Array.isArray(selectedProducts) || selectedProducts.length === 0) {
      return NextResponse.json(
        { error: 'Please select at least one product.' },
        { status: 400 }
      );
    }

    if (
      !fullName.trim() ||
      !companyName.trim() ||
      !email.trim() ||
      !phone.trim()
    ) {
      return NextResponse.json(
        { error: 'Full name, company name, email, and phone are required.' },
        { status: 400 }
      );
    }

    const refCode = `MCS-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const adminEmail =
      process.env.ADMIN_ENQUIRY_EMAIL || process.env.SMTP_USER;

    const productListHtml = selectedProducts
      .map(
        (item) =>
          `<li style="margin-bottom:6px;color:#0B1F33;font-weight:600;">${escapeHtml(
            item
          )}</li>`
      )
      .join('');

    /* ── 1. Admin Notification Email ─────────────────────────── */
    const adminHtml = `
      <div style="font-family:Arial,Helvetica,sans-serif;background:#F4F6F9;padding:24px;color:#0B1F33;">
        <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #DCE3EC;">
          <div style="background:#0B1F33;padding:20px 24px;border-bottom:4px solid #F26B21;">
            <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">
              New Website RFQ Lead · ${refCode}
            </p>
            <h1 style="margin:6px 0 0;font-size:20px;color:#FFFFFF;">
              Product Enquiry from ${escapeHtml(companyName)}
            </h1>
          </div>

          <div style="padding:24px;">
            <p style="margin:0 0 16px;font-size:13px;color:#475569;">
              Submitted on <strong>${submittedAt} IST</strong> via the Quick Product Enquiry widget.
            </p>

            <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px;">
              <tr>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#64748B;width:36%;">Contact Person</td>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;font-weight:700;">${escapeHtml(fullName)}</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#64748B;">Company / OEM</td>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;font-weight:700;">${escapeHtml(companyName)}</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#64748B;">Work Email</td>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;">
                  <a href="mailto:${escapeHtml(email)}" style="color:#F26B21;font-weight:700;text-decoration:none;">${escapeHtml(email)}</a>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#64748B;">Phone / WhatsApp</td>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;font-weight:700;">${escapeHtml(phone)}</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#64748B;">Est. Qty / Grade</td>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;">${escapeHtml(quantity || 'Not specified')}</td>
              </tr>
              <tr>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;color:#64748B;">Spec / CAD Notes</td>
                <td style="padding:8px 10px;border-bottom:1px solid #E2E8F0;">${escapeHtml(notes || 'None provided')}</td>
              </tr>
            </table>

            <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:16px;">
              <p style="margin:0 0 10px;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#F26B21;font-weight:700;">
                Selected Products (${selectedProducts.length})
              </p>
              <ul style="margin:0;padding-left:18px;font-size:13px;">
                ${productListHtml}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    /* ── 2. User Confirmation Email ──────────────────────────── */
    const userHtml = `
      <div style="font-family:Arial,Helvetica,sans-serif;background:#F4F6F9;padding:24px;color:#0B1F33;">
        <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #DCE3EC;">
          <div style="background:#0B1F33;padding:22px 24px;border-bottom:4px solid #F26B21;">
            <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">
              MCS Fasteners India Ltd · RFQ Acknowledgement
            </p>
            <h1 style="margin:6px 0 0;font-size:20px;color:#FFFFFF;">
              We Have Received Your Product Enquiry
            </h1>
          </div>

          <div style="padding:24px;font-size:13.5px;line-height:1.6;color:#334155;">
            <p style="margin:0 0 12px;">Dear <strong>${escapeHtml(fullName)}</strong>,</p>
            <p style="margin:0 0 16px;">
              Thank you for contacting <strong>MCS Fasteners India Ltd</strong> on behalf of <strong>${escapeHtml(companyName)}</strong>. Your enquiry has been logged under reference ID <strong style="color:#0B1F33;">${refCode}</strong>.
            </p>

            <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:16px;margin-bottom:18px;">
              <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#F26B21;font-weight:700;">
                Enquiry Summary
              </p>
              <ul style="margin:0 0 12px;padding-left:18px;font-size:13px;">
                ${productListHtml}
              </ul>
              ${
                quantity
                  ? `<p style="margin:4px 0;font-size:12.5px;"><strong>Est. Qty / Grade:</strong> ${escapeHtml(quantity)}</p>`
                  : ''
              }
              ${
                notes
                  ? `<p style="margin:4px 0;font-size:12.5px;"><strong>Spec / CAD Notes:</strong> ${escapeHtml(notes)}</p>`
                  : ''
              }
            </div>

            <p style="margin:0 0 16px;">
              Our engineering and sales team across our <strong>IMT Manesar</strong> and <strong>MET Badli (Jhajjar)</strong> facilities will review your specifications and respond with pricing, MOQ, and lead-time details shortly.
            </p>

            <p style="margin:0;font-size:12px;color:#64748B;">
              Warm regards,<br/>
              <strong style="color:#0B1F33;">Sales &amp; Engineering Desk</strong><br/>
              MCS Fasteners India Ltd · IATF 16949:2016 &amp; BIS Certified
            </p>
          </div>
        </div>
      </div>
    `;

    await Promise.all([
      transporter.sendMail({
        from: `"MCS Fasteners RFQ Desk" <${process.env.SMTP_USER}>`,
        to: adminEmail,
        replyTo: email.trim(),
        subject: `[${refCode}] New Product Enquiry – ${companyName.trim()} (${selectedProducts.length} Item${selectedProducts.length > 1 ? 's' : ''})`,
        html: adminHtml,
      }),
      transporter.sendMail({
        from: `"MCS Fasteners India Ltd" <${process.env.SMTP_USER}>`,
        to: email.trim(),
        subject: `Enquiry Received [${refCode}] – MCS Fasteners India Ltd`,
        html: userHtml,
      }),
    ]);

    return NextResponse.json({
      success: true,
      refCode,
    });
  } catch (err) {
    console.error('Enquiry email error:', err);
    return NextResponse.json(
      {
        error:
          'Unable to send enquiry right now. Please verify SMTP settings or try again shortly.',
      },
      { status: 500 }
    );
  }
}