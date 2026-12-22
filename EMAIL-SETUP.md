# Order Email Alerts Setup (EmailJS — 3 Simple Steps)

New orders and business quote requests automatically send an email alert via **EmailJS** directly to whatever email address is set in **Admin → Settings** (no custom domain or server deploy needed).

---

## Step 1 — Connect Your Email Service

1. Go to [EmailJS](https://www.emailjs.com/) and create a free account.
2. Open **Email Services** → **Add New Service** → connect your **Gmail** (or any SMTP/Outlook email).
3. Copy the **Service ID** (looks like `service_xxxxxxx`).

---

## Step 2 — Create the Email Template

1. Open **Email Templates** → **Create New Template**.
2. Set the **To Email** field in the template settings to:
   ```text
   {{to_email}}
   ```
   *(Important: using `{{to_email}}` lets the site deliver alerts to whatever email you type in the Admin Dashboard later!)*
3. Set the **Subject** to:
   ```text
   {{order_type}} {{order_ref}} — {{product_name}}
   ```
4. Paste this clean body into the template **Content**:
   ```text
   {{order_type}} on {{store_name}}

   Order Reference: {{order_ref}}
   Product: {{product_name}}
   Quantity: {{quantity}}
   Total: {{total}}
   Payment Method: {{payment_method}}

   Customer: {{customer_name}}
   WhatsApp: {{customer_whatsapp}}
   Email: {{customer_email}}
   City: {{customer_city}}
   Organization: {{customer_organization}}
   Notes: {{notes}}
   ```
5. Click **Save** and copy the **Template ID** (looks like `template_xxxxxxx`).

---

## Step 3 — Paste IDs into Admin → Settings

1. In EmailJS, go to **Account → API Keys** and copy your **Public Key**.
2. Open your website's **Admin Dashboard (`#/admin`) → Settings → Order Email Alerts (EmailJS)**.
3. Paste:
   - **Service ID**
   - **Template ID**
   - **Public Key**
   - *(Optional)* **Alert recipient email** — leave blank to send to your main **Store Email**, or change it anytime to redirect alerts to a new email.
4. Click **Save settings**, then click **Send test alert** to verify an email arrives in your inbox!
