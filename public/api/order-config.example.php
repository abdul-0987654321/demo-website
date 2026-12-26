<?php
// Copy this file to order-config.php in your Hostinger public_html/api/ folder
// and fill in your real Resend API key. Never commit order-config.php to Git.
return [
    'resend_api_key' => 're_YOUR_RESEND_API_KEY',
    // Keep onboarding@resend.dev if you only send to the Resend account owner's email.
    // Change to orders@yourdomain.com after verifying your domain in Resend + Hostinger DNS.
    'from_email' => 'Orders <onboarding@resend.dev>',
    // Optional fallback recipient email if Settings email is empty:
    'default_to_email' => '',
];
