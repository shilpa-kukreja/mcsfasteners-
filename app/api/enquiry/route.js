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

/* ── Attachment rules ─────────────────────────────────────── */
const MAX_FILES = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

export async function POST(request) {
  try {
    /* ── 1. Parse multipart form ──────────────────────────── */
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return NextResponse.json(
        { error: 'Invalid request format. Expected multipart/form-data.' },
        { status: 400 }
      );
    }

    const formData = await request.formData();

    const rawProducts = formData.get('selectedProducts');
    let selectedProducts = [];
    try {
      selectedProducts = JSON.parse(rawProducts || '[]');
    } catch {
      selectedProducts = [];
    }

    const fullName = String(formData.get('fullName') || '');
    const companyName = String(formData.get('companyName') || '');
    const email = String(formData.get('email') || '');
    const phone = String(formData.get('phone') || '');
    const quantity = String(formData.get('quantity') || '');
    const notes = String(formData.get('notes') || '');

    /* ── 2. Validate fields ───────────────────────────────── */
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

    /* ── 3. Process uploaded files → nodemailer attachments ── */
    const rawFiles = formData.getAll('images').filter((f) => f && typeof f !== 'string');

    if (rawFiles.length > MAX_FILES) {
      return NextResponse.json(
        { error: `You can attach up to ${MAX_FILES} files.` },
        { status: 400 }
      );
    }

    const attachments = [];
    for (const file of rawFiles) {
      const fileType = file.type || '';
      const fileSize = file.size || 0;
      if (!ALLOWED_MIME.has(fileType)) {
        return NextResponse.json(
          { error: `Unsupported file type: ${file.name}. Use JPG, PNG, WEBP or PDF.` },
          { status: 400 }
        );
      }
      if (fileSize > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: `"${file.name}" exceeds the 5 MB limit.` },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({
        filename: file.name,
        content: buffer,
        contentType: fileType,
      });
    }

    /* ── 4. Reference code & meta ─────────────────────────── */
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

    const attachmentNamesHtml = attachments.length
      ? attachments
          .map(
            (a) =>
              `<li style="margin-bottom:4px;color:#0B1F33;">${escapeHtml(
                a.filename
              )} <span style="color:#64748B;font-size:11px;">(${Math.round(
                a.content.length / 1024
              )} KB)</span></li>`
          )
          .join('')
      : '<li style="color:#64748B;">No files attached.</li>';

    /* ── 5. Admin Notification Email ──────────────────────── */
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
              ${attachments.length ? `<strong style="color:#F26B21;">${attachments.length} attachment${attachments.length > 1 ? 's' : ''}</strong> included.` : ''}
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

            <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:16px;margin-bottom:14px;">
              <p style="margin:0 0 10px;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#F26B21;font-weight:700;">
                Selected Products (${selectedProducts.length})
              </p>
              <ul style="margin:0;padding-left:18px;font-size:13px;">
                ${productListHtml}
              </ul>
            </div>

            <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:16px;">
              <p style="margin:0 0 10px;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#F26B21;font-weight:700;">
                Attachments (${attachments.length})
              </p>
              <ul style="margin:0;padding-left:18px;font-size:13px;">
                ${attachmentNamesHtml}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    /* ── 6. User Confirmation Email ───────────────────────── */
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

            ${
              attachments.length
                ? `<div style="background:#FFF7F0;border:1px solid #F26B21;border-radius:10px;padding:14px;margin-bottom:18px;">
                     <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#F26B21;font-weight:700;">
                       Attachments Received (${attachments.length})
                     </p>
                     <ul style="margin:0;padding-left:18px;font-size:12.5px;">
                       ${attachments.map((a) => `<li>${escapeHtml(a.filename)}</li>`).join('')}
                     </ul>
                   </div>`
                : ''
            }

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

    /* ── 7. Send both emails with attachments ────────────── */
    await Promise.all([
      transporter.sendMail({
        from: `"MCS Fasteners RFQ Desk" <${process.env.SMTP_USER}>`,
        to: adminEmail,
        replyTo: email.trim(),
        subject: `[${refCode}] New Product Enquiry – ${companyName.trim()} (${selectedProducts.length} Item${selectedProducts.length > 1 ? 's' : ''}${attachments.length ? `, ${attachments.length} File${attachments.length > 1 ? 's' : ''}` : ''})`,
        html: adminHtml,
        attachments,
      }),
      transporter.sendMail({
        from: `"MCS Fasteners India Ltd" <${process.env.SMTP_USER}>`,
        to: email.trim(),
        subject: `Enquiry Received [${refCode}] – MCS Fasteners India Ltd`,
        html: userHtml,
        attachments,
      }),
    ]);

    return NextResponse.json({ success: true, refCode });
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