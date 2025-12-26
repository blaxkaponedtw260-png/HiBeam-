# HiBeam - Vercel Speed Insights Integration

This project demonstrates how to integrate Vercel Speed Insights into your application for real-time performance monitoring.

## Getting Started

### Prerequisites

- A [Vercel account](https://vercel.com/signup)
- A [Vercel project](https://vercel.com/new)
- The [Vercel CLI](https://vercel.com/cli) installed

### Installation

1. Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

2. Install Speed Insights package (already included in dependencies):

```bash
npm install @vercel/speed-insights
```

### Configuration

1. **Enable Speed Insights in Vercel Dashboard:**
   - Go to your [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your project
   - Navigate to the **Speed Insights** tab
   - Click **Enable**

2. **Speed Insights is already integrated:**
   - The `SpeedInsights` component is imported and used in `app/layout.tsx`
   - It will automatically track performance metrics once deployed

### Running Locally

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
npm run build
npm run start
```

### Deploying to Vercel

You can deploy this project to Vercel using:

```bash
vercel deploy
```

Or connect your Git repository to Vercel for automatic deployments.

## Speed Insights Integration

### Next.js App Router Implementation

The Speed Insights component has been integrated into the root layout:

```typescript
// app/layout.tsx
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### For Other Frameworks

If you're using a different framework, refer to the implementation guides:

- **Next.js Pages Router:** Import from `@vercel/speed-insights/react`
- **React/Create React App:** Import from `@vercel/speed-insights/react`
- **Vue/Nuxt:** Import from `@vercel/speed-insights/vue`
- **Remix:** Import from `@vercel/speed-insights/remix`
- **SvelteKit:** Use `injectSpeedInsights()` from `@vercel/speed-insights/sveltekit`
- **Astro:** Import component from `@vercel/speed-insights/astro`
- **HTML:** Add script tags manually

See [framework-specific implementations](./implementations/) for examples.

## How It Works

Once deployed to Vercel:

1. The Speed Insights tracking script is automatically injected into your pages
2. Real-user metrics are collected from your visitors
3. Data is sent to Vercel's analytics servers
4. Metrics are displayed in your project's Speed Insights dashboard

### What Gets Tracked

Speed Insights tracks:
- **Core Web Vitals:** LCP, FID, CLS
- **Page Load Time**
- **Time to First Byte (TTFB)**
- **First Contentful Paint (FCP)**
- And more...

## Viewing Your Data

After your app is deployed and has received traffic:

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Speed Insights** tab
4. Explore your performance metrics

**Note:** It may take a few hours for data to appear after first deployment.

## Key Features

- ✅ Real User Monitoring (RUM)
- ✅ Automatic Core Web Vitals tracking
- ✅ Privacy-compliant data collection
- ✅ Works across all pages automatically
- ✅ Zero configuration after initial setup
- ✅ Works in production deployments only (localhost excluded)

## Privacy & Compliance

Vercel Speed Insights respects user privacy:
- No personally identifiable information (PII) is collected
- Data is anonymized
- GDPR and other privacy regulations are respected
- You can customize which data to send using `beforeSend` callbacks

## Troubleshooting

### Script not loading?

Check that:
- Speed Insights is enabled in your Vercel project dashboard
- You've deployed to Vercel (not running locally)
- The SpeedInsights component is properly imported and rendered

### No data appearing?

- Wait 24-48 hours for initial data to populate
- Ensure your site has received visitor traffic
- Check that your deployment completed successfully

## Resources

- [Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- [Package Reference](https://vercel.com/docs/speed-insights/package)
- [Metrics Guide](https://vercel.com/docs/speed-insights/metrics)
- [Privacy & Compliance](https://vercel.com/docs/speed-insights/privacy-policy)
- [Troubleshooting](https://vercel.com/docs/speed-insights/troubleshooting)

## License

MIT
