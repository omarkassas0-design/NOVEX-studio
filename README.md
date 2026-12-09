# NOVEX Studio — Website & Admin

A bilingual English/Arabic portfolio website and private admin dashboard.

## Included
- Responsive homepage and portfolio detail pages
- English / Arabic language switch with RTL layout
- Editable bilingual projects, services, hero/about text and contact links
- Project cover and gallery image uploads to Supabase Storage
- Contact form saved as inquiries
- Admin sign-in via Supabase Auth
- Row Level Security policies for all database and storage operations
- Cloudflare deployment configuration via OpenNext

## 1. Requirements
- Node.js 20.9+ (use a current Node.js LTS release)
- A Supabase project
- A Cloudflare account for deployment

## 2. Configure Supabase
1. Open Supabase → SQL Editor.
2. Run the complete `supabase/schema.sql` file.
3. In Supabase → Authentication → Providers, keep Email enabled.
4. Create your admin user from Authentication → Users → Add user.
5. Give that user the admin role in `app_metadata`. Run this in the Supabase SQL Editor, replacing the email:
   ```sql
   update auth.users
   set raw_app_meta_data =
     coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'YOUR_ADMIN_EMAIL';
   ```
6. Sign out and sign in again after changing the role so the refreshed JWT contains the new claim.
7. Disable public sign-ups in Authentication settings. Only create trusted admin accounts.

Never put the Supabase service-role key in the website or `.env.local`. The site uses only the public anon key; database RLS is the security boundary.

## 3. Run locally
1. Copy `.env.example` to `.env.local`.
2. Fill in your Supabase project URL and anon/public key.
3. Install and start:
   ```bash
   npm install
   npm run dev
   ```
4. Open `http://localhost:3000`.
5. Admin dashboard: `http://localhost:3000/admin`.

## 4. Use the admin dashboard
- Projects: add/edit/delete projects, bilingual descriptions, publish/draft, upload cover and gallery images.
- Services: manage bilingual service cards and display order.
- Inquiries: view client requests and update status.
- Settings: edit homepage hero/about copy, email, WhatsApp and social links.

Project cover and gallery images are stored in the public `portfolio` bucket. Only admins can upload or delete them.

## 5. Deploy to Cloudflare
1. Add the environment variables from `.env.example` to the Cloudflare Worker settings as runtime variables.
2. Authenticate Wrangler:
   ```bash
   npx wrangler login
   ```
3. Install dependencies and build:
   ```bash
   npm install
   npm run cf:build
   ```
4. Test the Worker locally:
   ```bash
   npm run cf:preview
   ```
5. Deploy:
   ```bash
   npm run cf:deploy
   ```
6. Add your custom domain in Cloudflare Workers & Pages → your Worker → Settings → Domains & Routes.

Check the OpenNext Cloudflare deployment documentation if the adapter's required configuration changes in a future release.

## 6. Before accepting real customer leads
- Add Cloudflare Turnstile or another anti-spam mechanism to the contact form.
- Set up a real business email and WhatsApp number in Admin → Settings.
- Add your actual projects and replace all sample content.
- Add your domain, social links, privacy notice and terms.
- Test login, RLS, image upload, bilingual content and form submission on the deployed domain.
- Configure backups and monitor Supabase usage.

## Security notes
- Admin access is enforced by Supabase RLS using `auth.jwt() -> app_metadata ->> role = admin`.
- The browser cannot grant itself this role; only a trusted Supabase administrator can change `app_metadata`.
- Inquiry rows are not publicly readable.
- The storage bucket allows public image viewing but restricts writes to admin users.
- Do not expose service-role credentials, database passwords or private API keys in GitHub.
