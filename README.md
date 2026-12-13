This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [https://aicruter-pi.vercel.app](https://aicruter-pi.vercel.app) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The app uses a system font stack to avoid a network dependency during production builds.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Application configuration

Copy `.env.example` to `.env.local` and provide credentials for Supabase, OpenRouter, and Vapi before running or building the app. `NEXT_PUBLIC_*` values are exposed to the browser; only use the Supabase anon key and Vapi public key there. Keep `OPENROUTER_API_KEY` server-side and never commit real credentials.

The app expects Supabase `users`, `interview`, and `interview-feedback` tables, with row-level security policies allowing recruiters to manage their own data and candidates to read interview details and submit feedback. Configure Google OAuth and the local/deployed callback URLs in Supabase Auth. `npm run build` runs the production build; `npx tsc --noEmit` runs the TypeScript check.
