# Order Email Alerts Setup (Resend via Supabase Edge Function — 2 Minutes)

Your site is live on GitHub Pages with custom domain `https://octalsolution.com/` and **Supabase** backend. Since GitHub Pages is static hosting (no PHP), Resend runs securely inside a **Supabase Edge Function** named **`order-alert`**.

## Step 1 — Add Your Resend Secret(s) in Supabase
1. Open your **Supabase Dashboard → Edge Functions → Secrets** (or Project Settings → Edge Functions).
2. Add your Resend API key secret:
   - **Name:** `RESEND_API_KEY`
   - **Value:** *(your `re_...` Resend API key)*
3. *(Optional override)* By default alerts send from `<store_name> <orders@octalsolution.com>` (using your verified domain). To change the sender address without re-deploying code, add a secret `RESEND_FROM_EMAIL` (e.g. `Octal Solution <orders@octalsolution.com>`).

## Step 2 — Deploy the `order-alert` Function
1. In Supabase Dashboard → **Edge Functions → Deploy a new function → Via Editor**.
2. Name it **`order-alert`**.
3. Copy the entire contents of `supabase/functions/order-alert/index.ts` and paste it in.
4. Make sure **Verify JWT** is turned **OFF** (or leave default with `anon` Bearer header — this function works either way and accepts browser requests from `https://octalsolution.com`).
5. Click **Deploy**.

## Step 3 — Test from Admin
1. Open `https://octalsolution.com/admin` → **Settings → Order Email Alerts (Resend)**.
2. Enter your **Order Alert Email** (the Gmail registered on the Resend account), click **Save settings**, and click **Send test alert**!
