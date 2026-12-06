# Dhiman Enterprises — lead-generation website

A responsive Next.js starter for a furniture and interior design business in Palampur, Himachal Pradesh. It intentionally has **no checkout or payment gateway**.

## Included
- Responsive home page with Furniture and Interior Design journeys
- Category cards and enquiry form
- Required contact consent checkbox and privacy/terms page
- Supabase lead storage and admin dashboard at `/admin`
- Optional Resend email and WhatsApp Cloud API notifications
- LocalBusiness structured data, metadata, sitemap and robots rules
- Admin route excluded from search indexing

## 1. Run locally
Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## 2. Configure Supabase
1. Create a Supabase project.
2. In SQL Editor, run `supabase/schema.sql`.
3. Copy the Project URL, anon key and service-role key into `.env.local`.
4. Create your owner login in Supabase Authentication (email/password).
5. Copy that user's UUID from Authentication and insert it into `public.admin_users` using the SQL comment at the bottom of `schema.sql`.
6. Open `/admin` and sign in.

**Keep `SUPABASE_SERVICE_ROLE_KEY` private.** It must only exist in server-side environment variables. Never prefix it with `NEXT_PUBLIC_`.

## 3. Configure notifications
- Email: create a Resend account, verify a sending domain, then set `RESEND_API_KEY`, `LEAD_NOTIFICATION_EMAIL` and `EMAIL_FROM`.
- WhatsApp: configure a WhatsApp Business Platform Cloud API app and set `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID` and `WHATSAPP_RECIPIENT_NUMBER` in server-side environment variables. Follow Meta's current rules for business-initiated messages and templates. The sample sends a notification text to the configured recipient; test and approve the relevant setup before production.

The lead is saved first. A temporary email/WhatsApp provider outage does not delete the saved lead.

## 4. Production security checklist
This is a starter, not a security audit. Before public launch:
- Deploy to a managed host (for example Vercel) and add environment variables there.
- Use a custom domain and HTTPS.
- Add a persistent rate limiter (Upstash Redis or hosting/WAF rate limiting) to `/api/leads`; the included honeypot and validation are basic spam controls, not a full rate limiter.
- Add CAPTCHA/Turnstile if spam appears.
- Restrict admin account creation; enable MFA for the owner account.
- Keep Supabase RLS enabled; never expose service-role credentials.
- Configure backups, retention/deletion workflow and monitoring.
- Test form submission, admin access, email and WhatsApp notifications end-to-end.
- Publish accurate business contact details and a legally reviewed privacy notice/consent wording.

## 5. Local SEO and social sharing
Set `NEXT_PUBLIC_SITE_URL` to your real canonical HTTPS domain. Add a real brand logo and a dedicated 1200×630 social share image, then set `openGraph.images` in `app/layout.tsx`. Add verified phone/address/opening hours only when ready. Connect Google Search Console and Google Business Profile, submit `/sitemap.xml`, and keep business name/address/phone consistent.

The site starts with Palampur and Kangra district context. Build genuinely useful, unique location pages for other towns only where you actually serve customers; avoid mass-produced doorway pages. A 50 km service radius is a business coverage area, not a ranking guarantee.

## 6. Customise
- Update service categories in `app/page.tsx`.
- Replace stock image URLs with your own product/interior photos.
- Update business details and policy in `app/privacy/page.tsx`.
- Add verified phone, WhatsApp click-to-chat and exact business address when supplied.
- Add service-specific and location-specific pages as your coverage expands.
