# Hi Beam - Vercel Web Analytics Integration

This is a [Next.js](https://nextjs.org/) application integrated with [Vercel Web Analytics](https://vercel.com/analytics).

## Getting Started

First, install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Vercel Web Analytics Setup

This project includes Vercel Web Analytics integration via the `@vercel/analytics` package. The Analytics component is already integrated into the root layout at `app/layout.tsx`.

### Prerequisites

- A Vercel account. If you don't have one, you can [sign up for free](https://vercel.com/signup).
- A Vercel project. If you don't have one, you can [create a new project](https://vercel.com/new).

### Enable Web Analytics in Vercel

1. Go to the [Vercel dashboard](https://vercel.com/dashboard)
2. Select your Project
3. Click the **Analytics** tab
4. Click **Enable** from the dialog

> **Note:** Enabling Web Analytics will add new routes (scoped at `/_vercel/insights/*`) after your next deployment.

### Deploy to Vercel

Deploy your app using the Vercel CLI:

```bash
vercel deploy
```

Or, we recommend [connecting your project's Git repository](/docs/git#deploying-a-git-repository), which will enable Vercel to deploy your latest commits to main automatically.

Once your app is deployed, it will start tracking visitors and page views. You should see a Fetch/XHR request to `/_vercel/insights/view` in your browser's Network tab when you visit any page.

### View Analytics

After deployment and a few days of traffic, you can view your analytics data in the Vercel dashboard:

1. Go to your [dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Analytics** tab
4. Explore your data and apply filters

## Learn More

To learn more about Next.js and Vercel Web Analytics, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Web Analytics Documentation](https://vercel.com/docs/analytics)
- [Deploy on Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme)
