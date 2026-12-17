# Order Alert Email Setup Guide

This guide walks you through turning on automatic email alerts whenever a customer places a new order or quote request. Everything runs server-side inside Supabase and Resend — no secrets are ever exposed in the website code.

---

## Step 1 — Get Your Resend API Key & Pick a Shared Secret

1. Go to [Resend](https://resend.com) and sign up or log in.
2. Open **API Keys** in the left sidebar and click **Create API Key**.
   - Name it something clear like `novakey-orders`.
   - Choose **Sending access** permission.
   - Copy the key (starts with `re_...`) and keep it handy for Step 3.
   - **Important note on `onboarding@resend.dev`:** While using Resend's default `onboarding@resend.dev` sender without a verified custom domain, Resend only delivers test/alert emails to the email address you used to sign up for Resend. Set `ORDER_ALERT_EMAIL` to that same email address (or verify your own domain in Resend later).
3. Invent a strong random passphrase to act as your webhook secret (for example, 32+ random characters). Keep it handy for Steps 3 and 4.

---

## Step 2 — Deploy the `order-alert` Edge Function in Supabase

1. Open your project in the **Supabase Dashboard**.
2. In the left sidebar, click **Edge Functions**.
3. Click **Deploy a new function** → choose **Via Editor**.
4. Set the **Function name** to exactly:
   ```text
   order-alert
   ```
5. Open `supabase/functions/order-alert/index.ts` from this repository, copy its entire contents, and paste it into the Supabase code editor (replacing any starter code).
6. Before or right after deploying, open the function's **Details / Settings** and **turn OFF JWT Verification** (`Verify JWT with legacy secret` / `Enforce JWT verification` = **OFF**).
   - **Why turn JWT verification off?** Supabase Database Webhooks do not send a user login JWT when an order row is inserted. Turning off JWT verification lets the Database Webhook reach the function, while the function's `x-alert-secret` header check against `ALERT_WEBHOOK_SECRET` keeps it locked down so random callers on the internet get `401 Unauthorized`.
7. Click **Deploy function**.
8. Copy the **Endpoint URL** shown for `order-alert` (it looks like `https://<your-project-ref>.supabase.co/functions/v1/order-alert`).

---

## Step 3 — Add the 3 Edge Function Secrets

1. In the Supabase Dashboard, go to **Edge Functions** → **Secrets** (or **Project Settings** → **Edge Functions**).
2. Add these three secrets one by one:
   - `RESEND_API_KEY` → paste your Resend API key (`re_...`)
   - `ORDER_ALERT_EMAIL` → enter the email address where you want to receive order alerts
   - `ALERT_WEBHOOK_SECRET` → paste the strong random passphrase you created in Step 1
3. Save the secrets.

---

## Step 4 — Create the Database Webhook on `orders`

1. In the Supabase Dashboard left sidebar, click **Database** → **Webhooks**.
2. Click **Create a new hook** (or **Enable Webhooks** first if prompted).
3. Fill in the form with these exact settings:
   - **Name:** `order-alert-email`
   - **Table:** `orders` (in schema `public`)
   - **Events:** check **Insert** only (leave Update and Delete unchecked)
   - **Type:** **HTTP Request**
   - **Method:** **POST**
   - **URL:** paste your `order-alert` Edge Function URL from Step 2 (`https://<your-project-ref>.supabase.co/functions/v1/order-alert`)
4. Under **HTTP Headers**, add:
   - Header 1: Name `Content-Type`, Value `application/json`
   - Header 2: Name `x-alert-secret`, Value `<exact same value as ALERT_WEBHOOK_SECRET>`
5. Click **Create webhook** (or **Confirm**).

---

## Step 5 — Test & Check Logs

### How to Test
1. Open your storefront and place a sample order (or open **Table Editor** → `orders` in Supabase and click **Insert row** with a dummy `ref` like `NK-999999`, `product_name`, `quantity`, `total`, `customer_name`, and `customer_whatsapp`).
2. Within a few seconds, check the inbox (and Spam/Promotions folder) of `ORDER_ALERT_EMAIL` for an email with subject `New order NK-... — ...`.

### If No Email Arrives — Where to Check Logs
1. **Check Webhook Delivery:**
   - Go to **Database** → **Webhooks** → click `order-alert-email` → **Logs** (or **History**).
   - Confirm the webhook fired with status `200`. If it shows `401`, the `x-alert-secret` header does not match `ALERT_WEBHOOK_SECRET`.
2. **Check Edge Function Logs:**
   - Go to **Edge Functions** → click `order-alert` → **Logs** (or **Invocations**).
   - Look for error lines such as:
     - `Missing RESEND_API_KEY or ORDER_ALERT_EMAIL` → verify both secrets in Step 3.
     - `Resend API error: 403 ...` → remember `onboarding@resend.dev` only sends to your own Resend signup email unless you verify a custom domain in Resend.
     - `Resend API error: 401 ...` → double-check your `RESEND_API_KEY`.
