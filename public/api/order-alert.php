<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$configPath = __DIR__ . '/order-config.php';
$config = file_exists($configPath) ? (array) require $configPath : [];

$apiKey = trim((string) ($config['resend_api_key'] ?? getenv('RESEND_API_KEY') ?: ''));
$fromEmail = trim((string) ($config['from_email'] ?? getenv('RESEND_FROM_EMAIL') ?: 'Orders <onboarding@resend.dev>'));
$fallbackTo = trim((string) ($config['default_to_email'] ?? getenv('ORDER_ALERT_EMAIL') ?: ''));

if ($apiKey === '' || $apiKey === 're_YOUR_RESEND_API_KEY') {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Resend API key is not configured in api/order-config.php on the server.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '{}', true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

$ref = trim((string) ($data['order_ref'] ?? ''));
if (!preg_match('/^NK-[A-Za-z0-9_-]{3,24}$/', $ref)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid order reference']);
    exit;
}

$toEmail = trim((string) ($data['to_email'] ?? ''));
if (!filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
    $toEmail = $fallbackTo;
}
if (!filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid Order Alert Email in Admin Settings.']);
    exit;
}

$esc = static fn($v): string => htmlspecialchars((string) $v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

$storeName = $esc($data['store_name'] ?? 'Store');
$orderType = $esc($data['order_type'] ?? 'New Order');
$productName = $esc($data['product_name'] ?? 'Product');
$quantity = $esc($data['quantity'] ?? '1');
$total = $esc($data['total'] ?? '');
$paymentMethod = $esc($data['payment_method'] ?? '—');
$customerName = $esc($data['customer_name'] ?? '—');
$customerWhatsapp = $esc($data['customer_whatsapp'] ?? '—');
$waDigits = preg_replace('/\D+/', '', (string) ($data['customer_whatsapp'] ?? ''));
$customerEmailRaw = trim((string) ($data['customer_email'] ?? ''));
$customerEmail = $esc($customerEmailRaw !== '' ? $customerEmailRaw : '—');
$customerCity = $esc($data['customer_city'] ?? '—');
$customerOrg = $esc($data['customer_organization'] ?? '—');
$notes = nl2br($esc($data['notes'] ?? '—'));

$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? '';
$dashboardUrl = $host !== '' ? "$scheme://$host/#/admin" : '#/admin';

$waHref = $waDigits !== '' ? "https://wa.me/{$waDigits}" : '#';

$html = <<<HTML
<div style="margin:0;padding:24px 12px;background-color:#070B14;font-family:'Segoe UI',Arial,sans-serif;color:#E2E8F0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background-color:#0B1220;border:1px solid #2E264E;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="height:4px;background:linear-gradient(90deg,#8B5CF6,#7C3AED,#5B21B6);"></td>
    </tr>
    <tr>
      <td style="padding:26px 28px 20px;border-bottom:1px solid #1E293B;background-color:#0F172A;">
        <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#1E1B4B;border:1px solid #5B21B6;color:#DDD6FE;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
          {$orderType}
        </span>
        <h1 style="margin:12px 0 4px;font-size:22px;line-height:1.25;font-weight:800;color:#FFFFFF;">
          {$productName}
        </h1>
        <p style="margin:0;font-size:13px;color:#94A3B8;">
          {$storeName} &middot; Order Ref <strong style="color:#A78BFA;font-family:monospace;">{$esc($ref)}</strong>
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:22px 28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0F172A;border:1px solid #1E293B;border-radius:12px;">
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;width:45%;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Order Reference</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:700;color:#A78BFA;font-family:monospace;">{$esc($ref)}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Product</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:700;color:#FFFFFF;">{$productName}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Quantity</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{$quantity}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Total</td>
            <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:16px;font-weight:800;color:#DDD6FE;">{$total}</td>
          </tr>
          <tr>
            <td style="padding:14px 18px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Payment Method</td>
            <td style="padding:14px 18px;font-size:14px;color:#E2E8F0;">{$paymentMethod}</td>
          </tr>
        </table>

        <h2 style="margin:24px 0 10px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#A78BFA;">Customer Details</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0F172A;border:1px solid #1E293B;border-radius:12px;">
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;width:45%;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Name</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:600;color:#FFFFFF;">{$customerName}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">WhatsApp</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:600;color:#10B981;">{$customerWhatsapp}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Email</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{$customerEmail}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">City</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{$customerCity}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Organization</td>
            <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{$customerOrg}</td>
          </tr>
          <tr>
            <td style="padding:12px 18px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Notes</td>
            <td style="padding:12px 18px;font-size:14px;color:#CBD5E1;">{$notes}</td>
          </tr>
        </table>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:22px;">
          <tr>
            <td align="left" style="padding-right:8px;">
              <a href="{$esc($waHref)}" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#10B981;color:#052E22;font-size:13px;font-weight:800;text-decoration:none;">
                Reply on WhatsApp &rarr;
              </a>
            </td>
            <td align="right">
              <a href="{$esc($dashboardUrl)}" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#7C3AED;color:#FFFFFF;font-size:13px;font-weight:700;text-decoration:none;">
                Open Dashboard
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 28px;border-top:1px solid #1E293B;background-color:#070B14;text-align:center;font-size:11px;color:#64748B;">
        Sent automatically from {$storeName}
      </td>
    </tr>
  </table>
</div>
HTML;

$payload = [
    'from' => $fromEmail,
    'to' => [$toEmail],
    'subject' => html_entity_decode("{$orderType} {$ref} — {$productName}", ENT_QUOTES, 'UTF-8'),
    'html' => $html,
];

if (filter_var($customerEmailRaw, FILTER_VALIDATE_EMAIL)) {
    $payload['reply_to'] = $customerEmailRaw;
}

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
]);

$response = curl_exec($ch);
$curlErr = curl_error($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false || $curlErr !== '') {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Could not reach Resend: ' . $curlErr]);
    exit;
}

$decoded = json_decode($response, true);
if ($status < 200 || $status >= 300) {
    http_response_code($status >= 400 ? $status : 500);
    $errMsg = is_array($decoded) ? ($decoded['message'] ?? $decoded['error'] ?? $response) : $response;
    echo json_encode(['ok' => false, 'error' => 'Resend error (' . $status . '): ' . $errMsg]);
    exit;
}

echo json_encode(['ok' => true, 'id' => $decoded['id'] ?? null]);
