# UM Rocketry Website

The official website for the University of Malta Rocketry team.  
Built with **Next.js 14**, **Sanity CMS**, **Tailwind CSS**, and deployed on **Vercel**.

> Originally designed and developed by [Luigi Camilleri](https://github.com/LuigiCamilleri05) (2024–2026).

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Framework  | Next.js 14 (React 18, TypeScript) |
| CMS        | Sanity (headless, GROQ queries)   |
| Styling    | Tailwind CSS, styled-components   |
| Contact    | EmailJS                           |
| Hosting    | Vercel                            |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env.local` file in the project root with the following keys:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=<your-sanity-project-id>
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_EMAILJS_SERVICE_ID=<your-emailjs-service-id>
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=<your-emailjs-template-id>
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=<your-emailjs-public-key>
```

> **Note:** Ask the project admin for the actual values. Never commit `.env.local` to the repo.

### 3. Run the development server

```bash
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm start
```

---

## Sanity Studio

The Sanity Studio for managing content lives in the `sanity-studio/` folder.

### Running the Studio locally

```bash
cd sanity-studio
npm install
npx sanity dev
```

The studio will open at [http://localhost:3333](http://localhost:3333).

To manage team access, go to [manage.sanity.io](https://manage.sanity.io).

---

## Project Structure

```
├── app/                # Next.js app router pages
│   ├── contact/        # Contact page
│   ├── departments/    # Department pages
│   ├── partners/       # Partners page
│   ├── projects/       # Projects page
│   └── team/           # Team pages
├── components/         # Reusable React components
├── sanity/             # Sanity client, helpers, and desk structure
├── sanity-studio/      # Standalone Sanity Studio (CMS admin)
│   └── schemaTypes/    # Content schemas (18 types)
├── styles/             # Global CSS
├── public/             # Static assets
└── .env.local          # Environment variables (not committed)
```

---

## Deployment

The project is deployed automatically via **Vercel** on push to `main`.

To transfer the Vercel project, the current owner needs to go to:  
**Project Settings → General → Transfer Project**.

---

## Services & Accounts

| Service   | Purpose                    | Access                                        |
|-----------|----------------------------|-----------------------------------------------|
| GitHub    | Source code                 | [Repo](https://github.com/LuigiCamilleri05/RocketryTest) |
| Sanity    | Content management (CMS)   | [manage.sanity.io](https://manage.sanity.io)  |
| Vercel    | Hosting & deployment       | [vercel.com](https://vercel.com)              |
| EmailJS   | Contact form email service | [emailjs.com](https://www.emailjs.com/)       |

---

## Contributing

See [CONTRIBUTORS.md](CONTRIBUTORS.md) for the list of contributors.

When contributing:

1. Create a feature branch from `main`
2. Make your changes
3. Open a pull request
4. Ensure the Vercel preview build succeeds before merging
