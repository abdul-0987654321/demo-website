const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DASHBOARD_URL = 'https://abdul-0987654321.github.io/demo-website/#/admin';

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/`/g, '&#96;');
}

async function timingSafeEqual(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const va = new Uint8Array(ha);
  const vb = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < va.length; i++) {
    diff |= va[i] ^ vb[i];
  }
  return diff === 0;
}

interface OrderRecord {
  ref?: string;
  is_quote?: boolean;
  product_name?: string;
  quantity?: number;
  total?: number;
  method?: string;
  customer_name?: string;
  customer_whatsapp?: string;
  customer_email?: string;
  customer_city?: string;
  customer_organization?: string;
  notes?: string;
}

function buildEmailHtml(record: OrderRecord): string {
  const isQuote = Boolean(record.is_quote);
  const ref = escapeHtml(record.ref || '—');
  const productName = escapeHtml(record.product_name || '—');
  const qtyNum = Number(record.quantity) || 1;
  const quantity = escapeHtml(isQuote ? `${qtyNum}+ seats` : String(qtyNum));
  const totalDisplay = isQuote
    ? 'Quote request'
    : escapeHtml(`Rs. ${Number(record.total || 0).toLocaleString('en-US')}`);
  const method = escapeHtml(record.method || '—');
  const customerName = escapeHtml(record.customer_name || '—');
  const rawWa = String(record.customer_whatsapp ?? '');
  const waDigits = rawWa.replace(/\D/g, '');
  const waDisplay = escapeHtml(rawWa || '—');
  const waCell = waDigits
    ? `<a href="https://wa.me/${escapeHtml(waDigits)}" style="color:#059669;font-weight:600;text-decoration:none;">${waDisplay}</a>`
    : waDisplay;
  const customerEmail = escapeHtml(record.customer_email || '—');
  const customerCity = escapeHtml(record.customer_city || '—');
  const organization = record.customer_organization
    ? `<tr><td style="padding:8px 0;color:#64748b;font-size:13px;">Organization</td><td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(record.customer_organization)}</td></tr>`
    : '';
  const notesBlock = record.notes
    ? `<div style="margin-top:16px;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
         <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#64748b;margin-bottom:4px;">Notes</div>
         <div style="font-size:14px;color:#0f172a;white-space:pre-wrap;">${escapeHtml(record.notes)}</div>
       </div>`
    : '';

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:24px;">
      <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#d97706;">
        ${isQuote ? 'New Quote Request' : 'New Order'}
      </p>
      <h1 style="margin:0 0 18px;font-size:20px;line-height:1.3;color:#0f172a;">
        ${ref} &mdash; ${productName}
      </h1>

      <table style="width:100%;border-collapse:collapse;border-top:1px solid #e2e8f0;">
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;width:40%;">Order reference</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:700;font-family:monospace;">${ref}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">Product</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:600;">${productName}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">Quantity</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:600;">${quantity}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">Total</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:700;">${totalDisplay}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">Payment method</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:600;">${method}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">Customer name</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:600;">${customerName}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">WhatsApp</td>
          <td style="padding:8px 0;font-size:14px;">${waCell}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">Email</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;">${customerEmail}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#64748b;font-size:13px;">City</td>
          <td style="padding:8px 0;color:#0f172a;font-size:14px;">${customerCity}</td>
        </tr>
        ${organization}
      </table>

      ${notesBlock}

      <div style="margin-top:22px;padding-top:16px;border-top:1px solid #e2e8f0;">
        <a href="${DASHBOARD_URL}" style="display:inline-block;background:#f59e0b;color:#070b14;font-weight:700;font-size:14px;text-decoration:none;padding:10px 18px;border-radius:8px;">
          Open dashboard
        </a>
      </div>
    </div>
  </body>
</html>`;
}

Deno.serve(async (req: Request): Promise<Response> => {
  try {
    if (req.method !== 'POST') {
      return json({ error: 'Method not allowed' }, 405);
    }

    const expectedSecret = Deno.env.get('ALERT_WEBHOOK_SECRET');
    if (!expectedSecret) {
      console.error('ALERT_WEBHOOK_SECRET is not set.');
      return json({ error: 'ALERT_WEBHOOK_SECRET is missing' }, 500);
    }

    const providedSecret = req.headers.get('x-alert-secret');
    if (!providedSecret || !(await timingSafeEqual(providedSecret, expectedSecret))) {
      return json({ error: 'Unauthorized' }, 401);
    }

    let body: { record?: OrderRecord };
    try {
      body = await req.json();
    } catch {
      return json({ error: 'Invalid JSON payload' }, 400);
    }

    const record = body?.record;
    if (!record || typeof record !== 'object') {
      return json({ error: 'Missing record in webhook payload' }, 400);
    }

    const resendKey = Deno.env.get('RESEND_API_KEY');
    const alertEmail = Deno.env.get('ORDER_ALERT_EMAIL');
    if (!resendKey || !alertEmail) {
      console.error('Missing RESEND_API_KEY or ORDER_ALERT_EMAIL environment variable.');
      return json({ error: 'Missing RESEND_API_KEY or ORDER_ALERT_EMAIL' }, 500);
    }

    const ref = String(record.ref ?? 'Order');
    const productName = String(record.product_name ?? 'Item');
    const subject = `New order ${ref} — ${productName}`;

    const resendRes = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'NovaKey Orders <onboarding@resend.dev>',
        to: [alertEmail],
        subject,
        html: buildEmailHtml(record),
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text().catch(() => '');
      console.error('Resend API error:', resendRes.status, errText);
      return json({ error: 'Failed to send email via Resend' }, 500);
    }

    const resendData = await resendRes.json().catch(() => ({}));
    return json({ ok: true, id: resendData?.id ?? null }, 200);
  } catch (err) {
    console.error('Unhandled order-alert error:', err);
    return json({ error: 'Internal server error' }, 500);
  }
});
