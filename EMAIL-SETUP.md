# Order Email Alerts Setup (EmailJS — 3 Simple Steps)

New orders and business quote requests automatically send a styled HTML email alert via **EmailJS** directly to whatever email address is set in **Admin → Settings** (no custom domain or server deploy needed).

---

## Step 1 — Connect Your Email Service

1. Go to [EmailJS](https://www.emailjs.com/) and sign in or create a free account.
2. Open **Email Services** → **Add New Service** → connect your **Gmail** (or any email provider).
3. Copy the **Service ID** (looks like `service_xxxxxxx`).

---

## Step 2 — Create the HTML Email Template

1. Open **Email Templates** → **Create New Template**.
2. On the right panel, set **To Email** to:
   ```text
   {{to_email}}
   ```
   *(Important: using `{{to_email}}` lets the site send alerts to whatever email you enter in the Admin Dashboard later!)*
3. Set **Subject** to:
   ```text
   {{order_type}} {{order_ref}} — {{product_name}}
   ```
4. In the **Content** editor toolbar, click the **Source code (`</>`)** button, delete any placeholder text, and paste this website-themed HTML template:
   ```html
   <div style="margin:0;padding:24px 12px;background-color:#070B14;font-family:'Segoe UI',Arial,sans-serif;color:#E2E8F0;">
     <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background-color:#0B1220;border:1px solid #2E264E;border-radius:16px;overflow:hidden;">
       <tr>
         <td style="height:4px;background:linear-gradient(90deg,#8B5CF6,#7C3AED,#5B21B6);"></td>
       </tr>
       <tr>
         <td style="padding:26px 28px 20px;border-bottom:1px solid #1E293B;background-color:#0F172A;">
           <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
             <tr>
               <td>
                 <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#1E1B4B;border:1px solid #5B21B6;color:#DDD6FE;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
                   {{order_type}}
                 </span>
                 <h1 style="margin:12px 0 4px;font-size:22px;line-height:1.25;font-weight:800;color:#FFFFFF;">
                   {{product_name}}
                 </h1>
                 <p style="margin:0;font-size:13px;color:#94A3B8;">
                   {{store_name}} · Order Ref <strong style="color:#A78BFA;font-family:monospace;">{{order_ref}}</strong>
                 </p>
               </td>
             </tr>
           </table>
         </td>
       </tr>

       <tr>
         <td style="padding:22px 28px;">
           <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0F172A;border:1px solid #1E293B;border-radius:12px;">
             <tr>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;width:45%;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Order Reference</td>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:700;color:#A78BFA;font-family:monospace;">{{order_ref}}</td>
             </tr>
             <tr>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Product</td>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:700;color:#FFFFFF;">{{product_name}}</td>
             </tr>
             <tr>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Quantity</td>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{{quantity}}</td>
             </tr>
             <tr>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Total</td>
               <td style="padding:14px 18px;border-bottom:1px solid #1E293B;font-size:16px;font-weight:800;color:#DDD6FE;">{{total}}</td>
             </tr>
             <tr>
               <td style="padding:14px 18px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Payment Method</td>
               <td style="padding:14px 18px;font-size:14px;color:#E2E8F0;">{{payment_method}}</td>
             </tr>
           </table>

           <h2 style="margin:24px 0 10px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#A78BFA;">Customer Details</h2>
           <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0F172A;border:1px solid #1E293B;border-radius:12px;">
             <tr>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;width:45%;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Name</td>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:600;color:#FFFFFF;">{{customer_name}}</td>
             </tr>
             <tr>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">WhatsApp</td>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;font-weight:600;color:#10B981;">{{customer_whatsapp}}</td>
             </tr>
             <tr>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Email</td>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{{customer_email}}</td>
             </tr>
             <tr>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">City</td>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{{customer_city}}</td>
             </tr>
             <tr>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Organization</td>
               <td style="padding:12px 18px;border-bottom:1px solid #1E293B;font-size:14px;color:#E2E8F0;">{{customer_organization}}</td>
             </tr>
             <tr>
               <td style="padding:12px 18px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#94A3B8;">Notes</td>
               <td style="padding:12px 18px;font-size:14px;color:#CBD5E1;">{{notes}}</td>
             </tr>
           </table>

           <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:22px;">
             <tr>
               <td align="left" style="padding-right:8px;">
                 <a href="https://wa.me/{{customer_whatsapp_digits}}" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#10B981;color:#052E22;font-size:13px;font-weight:800;text-decoration:none;">
                   Reply on WhatsApp →
                 </a>
               </td>
               <td align="right">
                 <a href="https://abdul-0987654321.github.io/demo-website/#/admin" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#7C3AED;color:#FFFFFF;font-size:13px;font-weight:700;text-decoration:none;">
                   Open Dashboard
                 </a>
               </td>
             </tr>
           </table>
         </td>
       </tr>

       <tr>
         <td style="padding:14px 28px;border-top:1px solid #1E293B;background-color:#070B14;text-align:center;font-size:11px;color:#64748B;">
           Sent automatically from {{store_name}}
         </td>
       </tr>
     </table>
   </div>
   ```
5. Click **Ok** → **Save**, and copy your **Template ID** (`template_xxxxxxx`).

---

## Step 3 — Paste IDs into Admin → Settings

1. In EmailJS, go to **Account → API Keys** and copy your **Public Key**.
2. Open your website's **Admin Dashboard (`#/admin`) → Settings → Order Email Alerts (EmailJS)**.
3. Paste your **Service ID**, **Template ID**, **Public Key**, and **Order Alert Email** → click **Save settings** → click **Send test alert** to verify!
