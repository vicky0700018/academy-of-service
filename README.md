# Academy of Service

Create a premium, fully dynamic and responsive **Police Academy portfolio demo website** using Lovable AI. The website should showcase a professional police training institution with a strong identity, disciplined visual design, training programs, campus facilities, admissions, achievements, news and an extensive admin panel.

## 1. Academy information

- Academy name: Police Academy (demo name, editable)
- Founder / Director: Use an editable demo placeholder.
- Location: Use an editable demo location.
- Phone and email: Editable placeholders.
- Academy type: Police training and educational institution.

Use realistic sample content for demonstration. Do not claim government recognition, official affiliation or actual achievements. Avoid using official government seals or police insignia without authorization.

## 2. Strict technology requirements

- React + Vite + Tailwind CSS only.
- Use JavaScript, React state, mock data and localStorage.
- No database, backend, Firebase, Supabase, MongoDB or Next.js.
- Do not install additional libraries for icons, routing, animations or UI components.
- Use inline SVG icons, CSS transitions and React-based routing with browser history.
- Build a fully functional frontend demo, not a static landing page.

## 3. Premium UI/UX and color palette

Create a prestigious, professional institutional identity.

- Midnight navy: `#101D35`
- Royal blue: `#244A83`
- Antique gold: `#C5A35A`
- Off-white: `#F5F4F0`
- Charcoal: `#202630`

Use elegant headings, readable body typography, generous spacing, cinematic imagery, subtle gold borders, polished cards and smooth hover effects. The entire website must feel premium and professional on desktop, tablet and mobile.

Create a temporary academy emblem using a generic shield, book and laurel motif, editable through admin. Do not copy official police insignia.

## 4. Hero section

Create a full-width cinematic banner slider with 3 distinct high-quality images:

- Academy campus and training grounds.
- Classroom education and professional instruction.
- Parade-ground fitness and ceremonial training.

Use a navy gradient overlay for readable text, elegant transitions, slide indicators and previous/next controls.

Suggested headline: **Discipline. Integrity. Service.**

Supporting text: “Explore a professional training environment focused on leadership, discipline, education and public service.”

Add working buttons: **Explore Training Programs** and **Admission Enquiry**. Make all banner images, text and buttons editable from admin.

## 5. Separate navigation pages

Keep a maximum of six main navigation tabs:

- Home — `/`
- About Academy — `/about`
- Training Programs — `/training`
- Admissions — `/admissions`
- Gallery — `/gallery`
- Contact — `/contact`

Create separate routes for Director’s Message, Faculty, Facilities, Events, News and Notices. Link them through homepage sections and footer quick links.

**Critical:** Every navigation item must open its own distinct page, not the Home page. Support active navigation, browser back/forward, direct URL access and mobile navigation.

## 6. Homepage sections

Build a rich, image-led homepage with:

- Academy introduction, vision, mission and core values.
- Director’s message with editable photo and profile.
- Training program previews.
- Physical fitness, law and ethics education, leadership, communication, community service and professional development.
- Campus facilities: classrooms, library, auditorium, fitness center and training grounds.
- Faculty and instructors preview.
- Upcoming events and training schedules.
- Latest news and notices.
- Gallery preview with image lightbox.
- Academy milestones and optional editable demo statistics.
- Admission enquiry CTA and contact section.

Use alternating layouts, image grids, elegant timelines and subtle scroll animations. Avoid repeating the same card design everywhere.

## 7. Dedicated page features

- **About:** Introduction, vision, mission, values, director’s message and academy history with editable demo content.
- **Training:** Program cards with descriptions, duration, learning outcomes and individual detail pages. Focus on educational and professional development.
- **Admissions:** Eligibility, application process, required documents, FAQs and enquiry form.
- **Gallery:** Category filters, responsive image grid, lightbox and next/previous controls.
- **Faculty:** Editable instructor profiles, qualifications and departments using clearly labeled sample data.
- **Facilities:** Image-led descriptions of campus resources.
- **Events:** Upcoming and past events with dates, categories and detail pages.
- **News and Notices:** Search, category filters and individual notice details.
- **Contact:** Editable contact information, enquiry form and map link when a location is provided.

## 8. Admin login and dashboard

Create `/admin/login` and `/admin` routes. Add an **Admin Login** redirect link in the public footer.

Display demo credentials on the login screen:

- Username: `admin`
- Password: `Academy@$`4939

Include a one-click **Auto Fill Demo Credentials** button, password visibility toggle, validation, login, logout and session persistence. Clearly label this as demo-only client-side authentication.

Create a premium admin dashboard with sidebar, summary cards, search, quick actions and responsive navigation.

Admin must manage:

- Academy branding, logo, contact details and social links.
- Hero banners, headings, images and CTA buttons.
- About content, director profile and messages.
- Training programs and admissions information.
- Faculty, facilities, events and notices.
- Gallery categories, images, captions and alt text.
- Homepage sections and footer content.
- Admission and contact enquiries with New, Contacted and Resolved statuses.

Every content module must support working create, view, edit and delete actions using eye, pencil and trash icons. Add confirmation dialogs, validation, success messages and a confirmed reset-to-demo-data action.

Changes must appear immediately on public pages and persist after refresh using localStorage. Enquiries are browser-local demo records, not actual submitted emails.

## 9. Floating contact buttons

Add three floating buttons at the bottom-right:

- Instagram
- WhatsApp
- Call

Use recognizable inline SVG icons, tooltips and smooth hover effects. Make contact links editable in admin. Until real details are entered, display a setup message instead of using invented contact information.

## 10. Images and Vercel deployment

Use approximately 18 distinct, professional academy-themed images: 3 hero banners, 3 academy/about images, 4 program/facility images and 8 gallery/event images. Prefer relevant Indian institutional imagery, including campus buildings, classrooms, fitness activities and ceremonial events.

- Bundle optimized images in `public/images` with stable, case-correct filenames.
- Avoid temporary preview URLs, localhost paths and expiring image links.
- Include descriptive alt text, lazy loading and fallback images.
- Support editable image URLs and size-limited uploads with localStorage capacity handling.
- Configure Vercel build command `npm run build` and output directory `dist`.
- Add SPA rewrites in `vercel.json` for direct route access and refreshes without breaking static assets.
- Verify that all images load in the production build and on Vercel when deployment is available. Do not claim live verification if it has not been performed.

## 11. Footer and final checks

Create a premium footer with academy branding, quick links, contact details, social links and Admin Login.

Include this exact credit:

**Designed and development by SOSynch Ai Tech**

Before completing, test all routes, navigation, mobile responsiveness, hero slides, images, gallery filters, admin credentials, auto-fill, CRUD actions, forms and floating buttons. Run the production build and fix errors. No dead links, broken images, duplicated Home routes or nonfunctional controls.

The final result must be a polished, fully dynamic Police Academy portfolio demo ready for client presentation, with most content controlled through the admin panel.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/874f7ca1-e7df-4ebd-82c4-27f90d8e79c9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
