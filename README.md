# WeMark

A web application for personalized gifts and creative stationery, designed to help customers explore product categories, customize orders, and complete their purchases.

**[Visit the website](https://we-mark.vercel.app)**

## Project overview

WeMark brings a customized gifting experience online, combining a visual product catalog with product options and a checkout flow. The project is actively maintained and evolves as the business requirements change.

## Key features

- Product catalog organized by gift category, with photo galleries.
- Product customization and pricing workflows.
- Checkout with server-side price calculation.
- Contact and order-related email workflows.
- Responsive web interface.

## Technology stack

| Area | Tools |
| --- | --- |
| Application | Next.js, React, TypeScript |
| UI | Tailwind CSS, Radix UI |
| Payments | Stripe |
| Media | Cloudinary |
| Email | Nodemailer |
| Deployment | Vercel |
| Package manager | pnpm |

## Repository structure

| Folder | Purpose |
| --- | --- |
| `app/` | Application routes, pages, and server-side endpoints |
| `components/` | Reusable interface components |
| `hooks/` | React hooks |
| `lib/` | Shared logic and utilities |
| `public/` | Static assets |
| `styles/` | Stylesheets |

## Local development

Install Node.js and pnpm, then clone this repository:

```bash
git clone https://github.com/rachelpairol/WeMark.git
cd WeMark
pnpm install
cp .env.local.example .env.local
pnpm dev
```

Open http://localhost:3000 to view the application. Configure the variables listed in `.env.local.example` before using integrations. Use test credentials and never commit real API keys or secrets.

Available scripts (see `package.json`):

- `pnpm dev` — development server
- `pnpm build` — production build
- `pnpm start` — run the production build
- `pnpm lint` — lint source files

## Development notes

The project uses Git and pull requests to track changes. Recent work has focused on checkout pricing validation, contact and order emails, media upload handling, and product catalog organization. Development is AI-assisted, with ongoing review and iteration.

---

Maintained by [Rachel Pairol](https://github.com/rachelpairol).
