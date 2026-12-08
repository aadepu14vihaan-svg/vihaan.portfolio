# Vihaan — Developer Portfolio

Responsive static portfolio made with HTML, CSS, and JavaScript.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive dark/purple styling
- `script.js` — mobile navigation, price estimator, contact-form demo

## Preview
Open `index.html` in a browser. No build step is required.

## Deploy with Vercel
1. Upload the contents of this folder to the root of a GitHub repository.
2. Import that repository in Vercel.
3. Choose **Other** as the framework preset if prompted.
4. Leave the build command empty.
5. If an output directory is required, use `.` (the project root).
6. Deploy.

## Supabase
Supabase is not connected yet. The contact form is only a local demo; it does not send or store submissions. Before enabling it, create a separate Supabase project and a `contact_messages` table with validation, Row Level Security, and spam/rate protection. Prefer a server-side endpoint or Edge Function for public submissions. Never put a Supabase service-role key or other secret in browser JavaScript.

## Before publishing
- Confirm the display name, descriptions, skills, and project status.
- Add only real project links.
- Do not publish a personal phone number or private contact details.
- Review and adjust the indicative prices before offering any paid work.
- Project statuses are deliberately labelled as in development, experiment, or concept.
