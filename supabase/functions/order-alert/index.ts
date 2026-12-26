const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
};

function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
      status: 405,
      headers: CORS_HEADERS,
    });
  }

  const resendKey = (Deno.env.get('RESEND_API_KEY') ?? '').trim();
  const envFromEmail = (Deno.env.get('RESEND_FROM_EMAIL') ?? '').trim();
  const fallbackTo = (Deno.env.get('ORDER_ALERT_EMAIL') ?? '').trim();

  if (!resendKey) {
    return new Response(
      JSON.stringify({ ok: false, error: 'RESEND_API_KEY is not set in Supabase Edge Function secrets.' }),
      { status: 500, headers: CORS_HEADERS },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON payload' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  const ref = String(body.order_ref ?? '').trim();
  if (!/^(NK|NVK)-[A-Za-z0-9_-]{3,24}$/.test(ref)) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid order reference' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  const requestedTo = String(body.to_email ?? '').trim();
  const toEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestedTo) ? requestedTo : fallbackTo;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(toEmail)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Please set a valid Order Alert Email in Admin Settings.' }),
      { status: 400, headers: CORS_HEADERS },
    );
  }

  const storeName = esc(body.store_name || 'Octal Solution');
  const orderType = esc(body.order_type || 'New Order');
  const productName = esc(body.product_name || 'Product');
  const quantity = esc(body.quantity || '1');
  const total = esc(body.total || '');
  const paymentMethod = esc(body.payment_method || '—');
  const customerName = esc(body.customer_name || '—');
  const customerWhatsapp = esc(body.customer_whatsapp || '—');
  const waDigits = String(body.customer_whatsapp ?? '').replace(/\D+/g, '');
  const customerEmailRaw = String(body.customer_email ?? '').trim();
  const customerEmail = esc(customerEmailRaw || '—');
  const customerCity = esc(body.customer_city || '—');
  const customerOrg = esc(body.customer_organization || '—');
  const notes = esc(body.notes || '—').replace(/\r?\n/g, '<br />');
  const waHref = waDigits ? `https://wa.me/${waDigits}` : '#';
  const dashboardUrl = String(body.dashboard_url || 'https://octalsolution.com/admin');

  const html = `
<div style="margin:0;padding:24px 12px;background-color:#070B14;font-family:'Segoe UI',Arial,sans-serif;color:#E2E8F0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background-color:#0B1220;border:1px solid #2E264E;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="height:4px;background:linear-gradient(90deg,#8B5CF6,#7C3AED,#5B21B6);"></td>
    </tr>
    <tr>
      <td style="padding:26px 28px 20px;border-bottom:1px solid #1E293B;background-color:#0F172A;">
        <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#1E1B4B;border:1px solid #5B21B6;color:#DDD6FE;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
          ${orderType}
        </span>
        <h1 style="margin:12px 0 4px;font-size:22px;line-height:1.25;font-weight:800;color:#FFFFFF;">
          ${productName}
        </h1>
        <p style="margin:0;font-size:13px;color:#94A3B8;">
          ${storeName} &middot; Order Ref <strong style="color:#A78BFA;font-family:monospace;">${esc(ref)}</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:22px 28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0F172A;border:1px solid #1E293B;border-radius:12px;">
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;width:45%;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Order Reference</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:700;color:#A78BFA;font-family:monospace;">${esc(ref)}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Product</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:700;color:#FFFFFF;">${productName}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Quantity</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">${quantity}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Total</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:16px;font-weight:800;color:#DDD6FE;">${total}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Payment Method</td>
            <td style="padding:14px 18px;font-size:14px;color:#E2E8F0;">${paymentMethod}</td>
          </tr>
        </table>

        <h2 style="margin:24px 0 10px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#A78BFA;">Customer Details</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0F172A;border:1px solid #1E293B;border-radius:12px;">
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;width:45%;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Name</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:600;color:#FFFFFF;">${customerName}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">WhatsApp</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:600;color:#10B981;">${customerWhatsapp}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Email</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">${customerEmail}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">City</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">${customerCity}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Organization</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">${customerOrg}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Notes</td>
            <td style="padding:12px 18px;font-size:14px;color:#CBD5E1;">${notes}</td>
          </tr>
        </table>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:22px;">
          <tr>
            <td align="left" style="padding-right:8px;">
              <a href="${esc(waHref)}" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#10B981;color:#052E22;font-size:13px;font-weight:800;text-decoration:none;">
                Reply on WhatsApp &rarr;
              </a>
            </td>
            <td align="right">
              <a href="${esc(dashboardUrl)}" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#7C3AED;color:#FFFFFF;font-size:13px;font-weight:700;text-decoration:none;">
                Open Dashboard
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 28px;border-top:1px solid #1E293B;background-color:#070B14;text-align:center;font-size:11px;color:#64748B;">
        Sent automatically from ${storeName}
      </td>
    </tr>
  </table>
</div>`;

  const fromName = String(body.store_name || 'Octal Solution').replace(/[<>"]/g, '').trim() || 'Octal Solution';
  const fromEmail = envFromEmail || `${fromName} <orders@octalsolution.com>`;

  const payload: Record<string, unknown> = {
    from: fromEmail,
    to: [toEmail],
    subject: `${String(body.order_type || 'New Order')} ${ref} — ${String(body.product_name || 'Product')}`,
    html,
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmailRaw)) {
    payload.reply_to = customerEmailRaw;
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    let parsed: Record<string, unknown> = {};
    try { parsed = JSON.parse(text); } catch { /* ignore */ }

    if (!res.ok) {
      return new Response(
        JSON.stringify({ ok: false, error: `Resend error (${res.status}): ${parsed.message || parsed.error || text}` }),
        { status: res.status >= 400 ? res.status : 500, headers: CORS_HEADERS },
      );
    }

    return new Response(JSON.stringify({ ok: true, id: parsed.id ?? null }), {
      status: 200,
      headers: CORS_HEADERS,
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err instanceof Error ? err.message : 'Failed to call Resend' }),
      { status: 500, headers: CORS_HEADERS },
    );
  }
});
