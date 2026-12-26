import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

const DEFAULT_TO_EMAIL = 'info@grandeurengineeringworks.co.in';
const DEFAULT_FROM_EMAIL = 'Grandeur Engineering RFQ <rfq@grandeurengineeringworks.in>';
const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_EXTENSIONS = new Set([
	'.pdf',
	'.png',
	'.jpg',
	'.jpeg',
	'.webp',
	'.step',
	'.stp',
	'.iges',
	'.igs',
	'.dwg',
	'.dxf',
	'.zip',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface RfqFields {
	name: string;
	company: string;
	email: string;
	phone: string;
	product: string;
	specifications: string;
	quantity: string;
	delivery: string;
	website: string; // honeypot
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store',
		},
	});
}

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function cleanText(raw: FormDataEntryValue | null, maxLength: number): string {
	if (typeof raw !== 'string') return '';
	return raw.trim().slice(0, maxLength);
}

function sanitizeFilename(name: string): string {
	const cleaned = name
		.replace(/[/\\]/g, '_')
		.replace(/[^a-zA-Z0-9._-]/g, '_')
		.replace(/_+/g, '_')
		.slice(0, 120);
	return cleaned || 'attachment';
}

function generateReferenceId(): string {
	const now = new Date();
	const y = now.getUTCFullYear();
	const m = String(now.getUTCMonth() + 1).padStart(2, '0');
	const d = String(now.getUTCDate()).padStart(2, '0');
	const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `GEW-${y}${m}${d}-${suffix}`;
}

function buildEmailHtml(fields: RfqFields, referenceId: string, attachmentName?: string): string {
	const safe = {
		ref: escapeHtml(referenceId),
		name: escapeHtml(fields.name),
		company: escapeHtml(fields.company),
		email: escapeHtml(fields.email),
		phone: escapeHtml(fields.phone),
		product: escapeHtml(fields.product),
		quantity: escapeHtml(fields.quantity),
		delivery: escapeHtml(fields.delivery || 'Not specified'),
		specs: escapeHtml(fields.specifications).replace(/\r?\n/g, '<br />'),
		attachment: attachmentName ? escapeHtml(attachmentName) : '',
	};

	const submittedAt = new Date().toLocaleString('en-IN', {
		timeZone: 'Asia/Kolkata',
		dateStyle: 'medium',
		timeStyle: 'short',
	});

	return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>New RFQ Inquiry — ${safe.ref}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F4F6F9;font-family:Inter,Arial,sans-serif;color:#0F1E33;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F6F9;padding:28px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background-color:#FFFFFF;border:1px solid #D9E1EA;border-radius:10px;overflow:hidden;">
            <tr>
              <td style="background-color:#0B2545;padding:24px 28px;border-bottom:3px solid #1D6FA5;">
                <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.14em;color:#7CB4D8;text-transform:uppercase;">
                  Grandeur Engineering Works &bull; Website RFQ
                </p>
                <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#FFFFFF;font-weight:700;">
                  New Quote Request (${safe.ref})
                </h1>
              </td>
            </tr>

            <tr>
              <td style="padding:24px 28px;">
                <p style="margin:0 0 18px;font-size:14px;line-height:1.5;color:#4A5B70;">
                  A new B2B inquiry was submitted on <strong>${escapeHtml(submittedAt)} IST</strong>. Reply directly to this email to respond to <strong>${safe.name}</strong>.
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;width:36%;">Contact Name</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;">${safe.name}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;">Company</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;">${safe.company}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;">Email</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;"><a href="mailto:${safe.email}" style="color:#1D6FA5;text-decoration:none;">${safe.email}</a></td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;">Phone / WhatsApp</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;">${safe.phone}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;">Product / Application</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;"><strong>${safe.product}</strong></td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;">Quantity / Volume</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;">${safe.quantity}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;">Delivery Location / Date</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;">${safe.delivery}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;background-color:#F8FAFC;font-weight:600;color:#0B2545;">Attachment</td>
                    <td style="padding:10px 12px;border:1px solid #E4E9F0;color:#0F1E33;">${safe.attachment || 'None provided'}</td>
                  </tr>
                </table>

                <div style="margin-top:20px;padding:16px;background-color:#F4F6F9;border-left:3px solid #1D6FA5;border-radius:4px;">
                  <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0B2545;">
                    Specifications &amp; Notes
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.6;color:#0F1E33;">${safe.specs}</p>
                </div>
              </td>
            </tr>

            <tr>
              <td style="background-color:#F8FAFC;padding:16px 28px;border-top:1px solid #E4E9F0;">
                <p style="margin:0;font-size:12px;color:#687A8F;">
                  Grandeur Engineering Works &bull; Coimbatore, Tamil Nadu, India &bull; Automated RFQ Notification
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText(fields: RfqFields, referenceId: string, attachmentName?: string): string {
	return [
		`Grandeur Engineering Works — New RFQ (${referenceId})`,
		`====================================================`,
		`Name: ${fields.name}`,
		`Company: ${fields.company}`,
		`Email: ${fields.email}`,
		`Phone / WhatsApp: ${fields.phone}`,
		`Product / Application: ${fields.product}`,
		`Quantity / Volume: ${fields.quantity}`,
		`Delivery Location / Target Date: ${fields.delivery || 'Not specified'}`,
		`Attachment: ${attachmentName || 'None provided'}`,
		``,
		`Specifications & Notes:`,
		fields.specifications,
	].join('\n');
}

export const POST: APIRoute = async ({ request }) => {
	const contentType = request.headers.get('content-type') || '';
	if (!contentType.toLowerCase().includes('multipart/form-data')) {
		return jsonResponse(
			{
				ok: false,
				error: 'Invalid request format. Expected multipart/form-data.',
			},
			415,
		);
	}

	let formData: FormData;
	try {
		formData = await request.formData();
	} catch {
		return jsonResponse(
			{
				ok: false,
				error: 'Could not parse form submission. Please check your input and try again.',
			},
			400,
		);
	}

	const fields: RfqFields = {
		name: cleanText(formData.get('name'), 120),
		company: cleanText(formData.get('company'), 160),
		email: cleanText(formData.get('email'), 180),
		phone: cleanText(formData.get('phone'), 40),
		product: cleanText(formData.get('product'), 160),
		specifications: cleanText(formData.get('specifications'), 4000),
		quantity: cleanText(formData.get('quantity'), 120),
		delivery: cleanText(formData.get('delivery'), 240),
		website: cleanText(formData.get('website'), 100),
	};

	// Honeypot check: silently succeed so automated spam bots don't retry
	if (fields.website.length > 0) {
		return jsonResponse(
			{
				ok: true,
				message: 'Thank you. Your quote request has been received.',
			},
			200,
		);
	}

	// Required field validation
	const missing: string[] = [];
	if (!fields.name) missing.push('Full Name');
	if (!fields.company) missing.push('Company Name');
	if (!fields.email) missing.push('Work Email');
	if (!fields.phone) missing.push('Phone / WhatsApp');
	if (!fields.product) missing.push('Product / Application');
	if (!fields.specifications) missing.push('Specifications');
	if (!fields.quantity) missing.push('Quantity / Volume');

	if (missing.length > 0) {
		return jsonResponse(
			{
				ok: false,
				error: `Please complete all required fields: ${missing.join(', ')}.`,
				fields: missing,
			},
			400,
		);
	}

	if (!EMAIL_REGEX.test(fields.email)) {
		return jsonResponse(
			{
				ok: false,
				error: 'Please enter a valid email address.',
			},
			400,
		);
	}

	// Validate optional file attachment
	const rawAttachment = formData.get('attachment');
	let attachmentPayload: { filename: string; content: Buffer } | undefined;

	if (rawAttachment instanceof File && rawAttachment.size > 0) {
		if (rawAttachment.size > MAX_FILE_BYTES) {
			return jsonResponse(
				{
					ok: false,
					error: 'Attachment exceeds the 4 MB limit. Please upload a smaller file or email it directly.',
				},
				413,
			);
		}

		const extMatch = rawAttachment.name.toLowerCase().match(/\.[^.]+$/);
		const ext = extMatch ? extMatch[0] : '';
		if (!ALLOWED_EXTENSIONS.has(ext)) {
			return jsonResponse(
				{
					ok: false,
					error: `Unsupported attachment format (${ext || 'unknown'}). Allowed: PDF, PNG, JPG, STEP, IGES, DWG, DXF, or ZIP.`,
				},
				400,
			);
		}

		const buffer = Buffer.from(await rawAttachment.arrayBuffer());
		attachmentPayload = {
			filename: sanitizeFilename(rawAttachment.name),
			content: buffer,
		};
	}

	const apiKey = process.env.RESEND_API_KEY || import.meta.env?.RESEND_API_KEY;
	const toEmail =
		process.env.CONTACT_TO_EMAIL || import.meta.env?.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
	const fromEmail =
		process.env.RESEND_FROM_EMAIL || import.meta.env?.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;

	if (!apiKey) {
		console.error('[RFQ API] Missing RESEND_API_KEY environment variable.');
		return jsonResponse(
			{
				ok: false,
				error:
					'Email service is not configured yet. Please send your inquiry directly via WhatsApp (+91 76048 19458) or email info@grandeurengineeringworks.co.in.',
			},
			500,
		);
	}

	const referenceId = generateReferenceId();
	const resend = new Resend(apiKey);

	try {
		const { data, error } = await resend.emails.send({
			from: fromEmail,
			to: [toEmail],
			replyTo: fields.email,
			subject: `[RFQ ${referenceId}] ${fields.company} — ${fields.product}`,
			html: buildEmailHtml(fields, referenceId, attachmentPayload?.filename),
			text: buildEmailText(fields, referenceId, attachmentPayload?.filename),
			attachments: attachmentPayload ? [attachmentPayload] : undefined,
		});

		if (error) {
			console.error('[RFQ API] Resend rejected email:', error);
			return jsonResponse(
				{
					ok: false,
					error:
						'Unable to send your RFQ email at this moment. Please try again shortly or reach us on WhatsApp (+91 76048 19458).',
				},
				502,
			);
		}

		return jsonResponse(
			{
				ok: true,
				referenceId,
				emailId: data?.id ?? null,
				message:
					'Our engineering desk has received your requirement and will review feasibility and pricing shortly.',
			},
			200,
		);
	} catch (err) {
		console.error('[RFQ API] Unexpected error sending email:', err);
		return jsonResponse(
			{
				ok: false,
				error:
					'An unexpected error occurred while submitting your RFQ. Please contact us via WhatsApp (+91 76048 19458).',
			},
			500,
		);
	}
};

export const GET: APIRoute = () => {
	return jsonResponse(
		{
			ok: false,
			error: 'Method not allowed. Submit RFQ inquiries via POST multipart/form-data.',
		},
		405,
	);
};
