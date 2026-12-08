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

const MAX_FILES = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

export async function POST(req) {
  try {
    /* ── 1. Parse multipart form ──────────────────────────── */
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return NextResponse.json(
        { error: 'Invalid request format. Expected multipart/form-data.' },
        { status: 400 }
      );
    }

    const formData = await req.formData();

    const name = String(formData.get('name') || '');
    const company = String(formData.get('company') || '');
    const email = String(formData.get('email') || '');
    const phone = String(formData.get('phone') || '');
    const quantity = String(formData.get('quantity') || '');
    const notes = String(formData.get('notes') || '');
    const enquiryType = String(formData.get('enquiryType') || '');
    const gradeFinish = String(formData.get('gradeFinish') || '');

    let items = [];
    try {
      const rawItems = formData.get('items');
      items = JSON.parse(rawItems || '[]');
    } catch {
      items = [];
    }

    if (!name.trim() || !email.trim()) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    /* ── 2. Process attachments ────────────────────────────── */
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

    /* ── 3. Meta & SMTP config ────────────────────────────── */
    const referenceId = `MCS-RFQ-${Date.now().toString().slice(-6)}`;
    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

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

    const itemsList = Array.isArray(items) && items.length > 0
      ? items
      : ['Custom / General Fastener Enquiry'];

    const itemsHtml = itemsList
      .map(
        (item) =>
          `<tr>
            <td style="padding:6px 10px;border-bottom:1px dashed #E2E8F0;color:#F26B21;font-weight:700;font-size:12px;width:26px;vertical-align:top;">▸</td>
            <td style="padding:6px 10px;border-bottom:1px dashed #E2E8F0;color:#0B1F33;font-weight:600;font-size:13px;">${escapeHtml(item)}</td>
          </tr>`
      )
      .join('');

    const attachmentsHtml = attachments.length
      ? attachments
          .map(
            (a) =>
              `<tr>
                <td style="padding:5px 0;color:#0B1F33;font-size:12.5px;">📎 ${escapeHtml(a.filename)}</td>
                <td style="padding:5px 0;color:#64748B;font-size:11px;text-align:right;">${Math.round(a.content.length / 1024)} KB</td>
              </tr>`
          )
          .join('')
      : `<tr><td style="color:#94A3B8;font-size:12px;font-style:italic;">No files attached.</td></tr>`;

    const shortItems = itemsList.join(', ');
    const shortItemsTrimmed =
      shortItems.length > 90 ? `${shortItems.slice(0, 87)}…` : shortItems;

    /* ── 4. ADMIN EMAIL (rich HTML) ───────────────────────── */
    const adminHtml = `
<!DOCTYPE html>
<html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#F4F6F9;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F6F9;padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DCE3EC;box-shadow:0 6px 24px rgba(11,31,51,0.06);">

        <!-- Header -->
        <tr>
          <td style="background:#0B1F33;padding:24px 28px;border-bottom:4px solid #F26B21;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <p style="margin:0;font-size:10.5px;letter-spacing:2.5px;text-transform:uppercase;color:#F26B21;font-weight:700;">New RFQ · Website Lead</p>
                  <h1 style="margin:6px 0 0;font-size:22px;line-height:1.25;color:#FFFFFF;font-weight:700;">${escapeHtml(company || name)}</h1>
                  <p style="margin:4px 0 0;font-size:12px;color:#94A3B8;">${shortItemsTrimmed}</p>
                </td>
                <td align="right" valign="top">
                  <div style="display:inline-block;padding:6px 12px;border-radius:6px;background:rgba(242,107,33,0.15);border:1px solid rgba(242,107,33,0.4);color:#F26B21;font-family:'Courier New',monospace;font-size:11px;font-weight:700;letter-spacing:1px;">${referenceId}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Sub banner -->
        <tr>
          <td style="background:#F8FAFC;padding:12px 28px;border-bottom:1px solid #E2E8F0;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="font-size:11.5px;color:#475569;">
                  <strong style="color:#0B1F33;">Enquiry Type:</strong> ${escapeHtml(enquiryType || '—')}
                  &nbsp;&nbsp;·&nbsp;&nbsp;
                  <strong style="color:#0B1F33;">Submitted:</strong> ${submittedAt} IST
                </td>
                <td align="right" style="font-size:11.5px;color:#475569;">
                  ${attachments.length
                    ? `<span style="display:inline-block;padding:3px 9px;border-radius:20px;background:#FEF2E8;border:1px solid #F26B21;color:#F26B21;font-weight:700;font-size:10px;">${attachments.length} ATTACHMENT${attachments.length > 1 ? 'S' : ''}</span>`
                    : ''}
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Contact block -->
        <tr>
          <td style="padding:26px 28px 6px;">
            <p style="margin:0 0 14px;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Contact Details</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px;">
              <tr><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#64748B;width:34%;">Contact Person</td><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#0B1F33;font-weight:700;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#64748B;">Company / OEM</td><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#0B1F33;font-weight:700;">${escapeHtml(company || '—')}</td></tr>
              <tr><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#64748B;">Work Email</td><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;"><a href="mailto:${escapeHtml(email)}" style="color:#F26B21;font-weight:700;text-decoration:none;">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#64748B;">Phone / WhatsApp</td><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#0B1F33;font-weight:700;">${escapeHtml(phone || '—')}</td></tr>
              <tr><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#64748B;">Grade &amp; Finish</td><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#0B1F33;">${escapeHtml(gradeFinish || '—')}</td></tr>
              <tr><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#64748B;">Estimated Qty</td><td style="padding:9px 0;border-bottom:1px solid #EEF2F7;color:#0B1F33;font-weight:700;">${escapeHtml(quantity || '—')}</td></tr>
            </table>
          </td>
        </tr>

        <!-- Products -->
        <tr>
          <td style="padding:22px 28px 6px;">
            <p style="margin:0 0 10px;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Requested Items (${itemsList.length})</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;">
              ${itemsHtml}
            </table>
          </td>
        </tr>

        <!-- Notes -->
        ${
          notes
            ? `<tr>
                 <td style="padding:18px 28px 6px;">
                   <p style="margin:0 0 8px;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Spec / CAD Notes</p>
                   <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid #F26B21;border-radius:6px;padding:12px 14px;font-size:12.5px;color:#334155;line-height:1.55;white-space:pre-line;">${escapeHtml(notes)}</div>
                 </td>
               </tr>`
            : ''
        }

        <!-- Attachments -->
        <tr>
          <td style="padding:20px 28px 6px;">
            <p style="margin:0 0 10px;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Attachments (${attachments.length})</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#FFFAF5;border:1px solid #FED7AA;border-radius:10px;padding:10px 14px;">
              ${attachmentsHtml}
            </table>
          </td>
        </tr>

        <!-- CTA -->
        <tr>
          <td style="padding:22px 28px 26px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <a href="mailto:${escapeHtml(email)}?subject=Re:%20${referenceId}" style="display:inline-block;padding:11px 22px;background:#F26B21;color:#FFFFFF;font-size:12px;font-weight:700;text-decoration:none;border-radius:6px;letter-spacing:0.5px;">↩ REPLY TO CUSTOMER</a>
                </td>
                <td align="right" style="font-size:11px;color:#94A3B8;">Response target: <strong style="color:#0B1F33;">≤ 24 hrs</strong></td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#0B1F33;padding:14px 28px;text-align:center;">
            <p style="margin:0;font-size:10.5px;color:#94A3B8;letter-spacing:0.5px;">MCS Fasteners India Ltd · IATF 16949:2016 &amp; BIS Certified</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body></html>
    `;

    /* ── 5. USER EMAIL (rich HTML confirmation) ───────────── */
    const userHtml = `
<!DOCTYPE html>
<html><head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;background:#F4F6F9;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F6F9;padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DCE3EC;box-shadow:0 6px 24px rgba(11,31,51,0.06);">

        <!-- Header -->
        <tr>
          <td style="background:#0B1F33;padding:26px 30px;border-bottom:4px solid #F26B21;">
            <p style="margin:0;font-size:10.5px;letter-spacing:2.5px;text-transform:uppercase;color:#F26B21;font-weight:700;">MCS Fasteners India Ltd · RFQ Acknowledgement</p>
            <h1 style="margin:8px 0 0;font-size:22px;line-height:1.25;color:#FFFFFF;font-weight:700;">We've Received Your Enquiry</h1>
            <p style="margin:8px 0 0;font-size:12.5px;color:#94A3B8;">Reference ID: <strong style="color:#F26B21;">${referenceId}</strong></p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:28px 30px 10px;font-size:13.5px;line-height:1.65;color:#334155;">
            <p style="margin:0 0 12px;">Dear <strong style="color:#0B1F33;">${escapeHtml(name)}</strong>,</p>
            <p style="margin:0 0 18px;">
              Thank you for your enquiry on behalf of <strong style="color:#0B1F33;">${escapeHtml(company || 'your organisation')}</strong>.
              Your request has been logged with our OEM engineering desk and is under review. A copy of what we received is below.
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;margin-bottom:20px;">
              <tr>
                <td style="padding:14px 16px;border-bottom:1px solid #E2E8F0;">
                  <p style="margin:0;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Enquiry Summary</p>
                </td>
              </tr>
              <tr><td style="padding:12px 16px;">
                <p style="margin:0 0 6px;font-size:12.5px;color:#64748B;"><strong style="color:#0B1F33;">Type:</strong> ${escapeHtml(enquiryType || '—')}</p>
                <p style="margin:0 0 6px;font-size:12.5px;color:#64748B;"><strong style="color:#0B1F33;">Grade / Finish:</strong> ${escapeHtml(gradeFinish || '—')}</p>
                <p style="margin:0 0 6px;font-size:12.5px;color:#64748B;"><strong style="color:#0B1F33;">Quantity:</strong> ${escapeHtml(quantity || '—')}</p>
              </td></tr>
            </table>

            <p style="margin:0 0 10px;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Requested Items (${itemsList.length})</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;margin-bottom:20px;">
              ${itemsHtml}
            </table>

            ${
              notes
                ? `<p style="margin:0 0 10px;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Your Spec Notes</p>
                   <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid #F26B21;border-radius:6px;padding:12px 14px;font-size:12.5px;color:#334155;line-height:1.55;white-space:pre-line;margin-bottom:20px;">${escapeHtml(notes)}</div>`
                : ''
            }

            ${
              attachments.length
                ? `<p style="margin:0 0 10px;font-size:10.5px;letter-spacing:2px;text-transform:uppercase;color:#F26B21;font-weight:700;">Your Attachments (${attachments.length})</p>
                   <table width="100%" cellpadding="0" cellspacing="0" style="background:#FFFAF5;border:1px solid #FED7AA;border-radius:10px;padding:10px 14px;margin-bottom:20px;">
                     ${attachmentsHtml}
                   </table>`
                : ''
            }

            <p style="margin:0 0 14px;">
              Our team across <strong style="color:#0B1F33;">IMT Manesar</strong> and <strong style="color:#0B1F33;">MET Badli (Jhajjar)</strong> will review your specifications and respond with pricing, MOQ, lead-times, and PPAP capability details shortly.
            </p>

            <p style="margin:0 0 4px;font-size:12.5px;color:#64748B;">Need to add more information? Simply reply to this email quoting <strong style="color:#0B1F33;">${referenceId}</strong>.</p>
          </td>
        </tr>

        <!-- Sign-off -->
        <tr>
          <td style="padding:10px 30px 28px;font-size:12.5px;color:#64748B;line-height:1.65;">
            Warm regards,<br/>
            <strong style="color:#0B1F33;">Sales &amp; Engineering Desk</strong><br/>
            MCS Fasteners India Ltd
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#0B1F33;padding:16px 30px;text-align:center;">
            <p style="margin:0 0 4px;font-size:10.5px;color:#94A3B8;">IATF 16949:2016 &amp; BIS Certified · Since 1993</p>
            <p style="margin:0;font-size:10.5px;color:#94A3B8;">IMT Manesar · MET Badli (Jhajjar), Haryana, India</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body></html>
    `;

    /* ── 6. Dispatch both emails with attachments ────────── */
    await Promise.all([
      transporter.sendMail({
        from: `"MCS Fasteners RFQ Portal" <${process.env.SMTP_USER}>`,
        to: adminEmail,
        replyTo: email.trim(),
        subject: `[${referenceId}] New ${enquiryType || 'RFQ'} – ${company || name} (${itemsList.length} item${itemsList.length > 1 ? 's' : ''}${attachments.length ? `, ${attachments.length} file${attachments.length > 1 ? 's' : ''}` : ''})`,
        html: adminHtml,
        text: `New RFQ ${referenceId}\nFrom: ${name} (${company || '-'}) <${email}>\nPhone: ${phone || '-'}\nType: ${enquiryType}\nGrade/Finish: ${gradeFinish}\nQty: ${quantity}\nItems: ${itemsList.join(', ')}\nNotes: ${notes || 'None'}\nAttachments: ${attachments.length}`,
        attachments,
      }),
      transporter.sendMail({
        from: `"MCS Fasteners India Ltd" <${process.env.SMTP_USER}>`,
        to: email.trim(),
        subject: `RFQ Confirmation [${referenceId}] – MCS Fasteners India Ltd`,
        html: userHtml,
        text: `Hello ${name},\n\nThank you for contacting MCS Fasteners India Ltd.\n\nReference: ${referenceId}\nType: ${enquiryType}\nItems: ${itemsList.join(', ')}\nGrade/Finish: ${gradeFinish}\nQuantity: ${quantity}\nNotes: ${notes || 'None'}\nAttachments: ${attachments.length}\n\nOur engineering & sales team will review your requirement and respond promptly.\n\nRegards,\nMCS Fasteners India Ltd`,
        attachments,
      }),
    ]);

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