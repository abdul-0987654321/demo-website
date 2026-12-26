# Hostinger Main Domain + Resend Order Email Setup

EmailJS has been completely removed. Order alerts now run securely on your Hostinger server through **`api/order-alert.php`** using **Resend** (with the dark obsidian & deep violet HTML email built right in).

## 1. Build the Site
Run:
```bash
npm run build
```
This creates the production `dist/` folder (including `dist/api/order-alert.php`).

## 2. Add Your Resend API Key on Hostinger (Safe & Untracked)
In your Hostinger **File Manager → `public_html/api/`**, create **`order-config.php`** (copied from `api/order-config.example.php`):
```php
<?php
return [
    'resend_api_key' => 're_YOUR_RESEND_API_KEY',
    'from_email' => 'Orders <onboarding@resend.dev>',
    'default_to_email' => '',
];
```
*(Important: Never commit `order-config.php` or any `re_...` API key to GitHub — it stays only inside `dist/api/order-config.php` / Hostinger.)*

## 3. Upload `dist/` to Hostinger `public_html/`
Upload all contents inside `dist/` (including `.htaccess` so routes like `/admin` and `/products` work directly without `#`) into `public_html/` on your main domain.

## 4. Set the Recipient Email in Admin
1. Open `https://yourdomain.com/admin` → **Settings → Order Email Alerts (Resend)**.
2. Enter your **Order Alert Email** (the email address registered on your Resend account if using `onboarding@resend.dev`).
3. Click **Save settings** and click **Send test alert**.
