# Vercel Speed Insights Setup Guide

This guide will help you get started with using Vercel Speed Insights on your project, showing you how to enable it, add the package to your project, deploy your app to Vercel, and view your data in the dashboard.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Framework-Specific Implementation](#framework-specific-implementation)
4. [Deployment](#deployment)
5. [Viewing Your Data](#viewing-your-data)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (sign up for free if you don't have one)
- A [Vercel project](https://vercel.com/new) (create one if you don't have one)
- The [Vercel CLI](https://vercel.com/cli) installed

### Installing Vercel CLI

```bash
# Using pnpm
pnpm i -g vercel

# Using yarn
yarn global add vercel

# Using npm
npm i -g vercel

# Using bun
bun i -g vercel
```

## Step 1: Enable Speed Insights in Vercel

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your Project
3. Navigate to the **Speed Insights** tab
4. Click **Enable** from the dialog

> **💡 Note:** Enabling Speed Insights will add new routes (scoped at `/_vercel/speed-insights/*`) after your next deployment.

## Step 2: Install `@vercel/speed-insights` Package

### For Most Frameworks

Using the package manager of your choice, add the `@vercel/speed-insights` package to your project:

**pnpm:**
```bash
pnpm i @vercel/speed-insights
```

**yarn:**
```bash
yarn add @vercel/speed-insights
```

**npm:**
```bash
npm install @vercel/speed-insights
```

**bun:**
```bash
bun add @vercel/speed-insights
```

### For HTML Projects

> **💡 Note:** When using the HTML implementation, there is no need to install the `@vercel/speed-insights` package. Simply add the script tags directly.

## Step 3: Add Speed Insights to Your App

### Next.js (App Router - Version 13.5+)

Add the following component to your root layout:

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
      <head>
        <title>Next.js</title>
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

```javascript
// app/layout.jsx
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Next.js</title>
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

#### For Next.js versions older than 13.5

Create a dedicated component to avoid opting out from SSR:

```typescript
// app/insights.tsx
"use client";

import { SpeedInsights } from "@vercel/speed-insights/react";
import { usePathname } from "next/navigation";

export function Insights() {
  const pathname = usePathname();
  return <SpeedInsights route={pathname} />;
}
```

Then import it in your layout:

```typescript
// app/layout.tsx
import { Insights } from "./insights";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Insights />
      </body>
    </html>
  );
}
```

### Next.js (Pages Router)

Add the following component to your `_app` file:

```typescript
// pages/_app.tsx
import type { AppProps } from 'next/app';
import { SpeedInsights } from '@vercel/speed-insights/next';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <SpeedInsights />
    </>
  );
}

export default MyApp;
```

For versions before 13.5, use `@vercel/speed-insights/react`:

```typescript
// pages/example.tsx
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useRouter } from "next/router";

export default function Layout() {
  const router = useRouter();
  return <SpeedInsights route={router.pathname} />;
}
```

### React / Create React App

```typescript
// src/App.tsx
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <div>
      {/* ... */}
      <SpeedInsights />
    </div>
  );
}
```

### Remix

```typescript
// app/root.tsx
import { SpeedInsights } from '@vercel/speed-insights/remix';

export default function App() {
  return (
    <html lang="en">
      <body>
        {/* ... */}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### SvelteKit

```typescript
// src/routes/+layout.ts
import { injectSpeedInsights } from "@vercel/speed-insights/sveltekit";

injectSpeedInsights();
```

### Vue

```vue
<!-- src/App.vue -->
<script setup lang="ts">
import { SpeedInsights } from '@vercel/speed-insights/vue';
</script>

<template>
  <SpeedInsights />
</template>
```

### Nuxt

```vue
<!-- layouts/default.vue -->
<script setup lang="ts">
import { SpeedInsights } from '@vercel/speed-insights/vue';
</script>

<template>
  <SpeedInsights />
</template>
```

### Astro

```astro
---
// BaseHead.astro
import SpeedInsights from '@vercel/speed-insights/astro';
const { title, description } = Astro.props;
---
<title>{title}</title>
<meta name="title" content={title} />
<meta name="description" content={description} />

<SpeedInsights />
```

#### Astro with Custom `beforeSend` Function

```astro
---
import SpeedInsights from '@vercel/speed-insights/astro';
const { title, description } = Astro.props;
---
<title>{title}</title>
<meta name="title" content={title} />
<meta name="description" content={description} />

<script is:inline>
  function speedInsightsBeforeSend(data){
    console.log("Speed Insights before send", data)
    return data;
  }
</script>
<SpeedInsights />
```

### HTML

Add the following scripts before the closing `</body>` tag:

```html
<!-- index.html -->
<script>
  window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
</script>
<script defer src="/_vercel/speed-insights/script.js"></script>
```

### Other Frameworks / Generic JavaScript

```typescript
// main.ts
import { injectSpeedInsights } from "@vercel/speed-insights";

injectSpeedInsights();
```

> **Note:** This must be called once in your app and must run in the client.

## Step 4: Deploy Your App to Vercel

You can deploy your app to Vercel's global CDN by running:

```bash
vercel deploy
```

Alternatively, [connect your project's git repository](https://vercel.com/docs/git), which will enable Vercel to deploy your latest pushes and merges automatically.

Once your app is deployed, it's ready to begin tracking performance metrics.

> **💡 Note:** If everything is set up correctly, you should be able to find the `/_vercel/speed-insights/script.js` script inside the body tag of your page.

## Step 5: View Your Data in the Dashboard

Once your app is deployed and users have visited your site, you can view the data in the dashboard:

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Speed Insights** tab

After a few days of visitors, you'll be able to start exploring your metrics.

> **Note:** It may take 24-48 hours for initial data to appear after your first deployment.

## What is Tracked?

Speed Insights tracks the following metrics:

### Core Web Vitals
- **LCP (Largest Contentful Paint)** - How quickly the main content loads
- **FID (First Input Delay)** - Response time to user interaction
- **CLS (Cumulative Layout Shift)** - Visual stability during page load

### Additional Metrics
- **TTFB (Time to First Byte)** - Server response time
- **FCP (First Contentful Paint)** - Time to first paint
- **DCP (DOM Content Parsed)** - When the DOM is fully loaded

## Customizing Data Collection

### Using `beforeSend` Callback

You can customize what data is sent to Vercel using the `beforeSend` callback:

```typescript
// In your app
window.speedInsightsBeforeSend = (data) => {
  // Remove sensitive information from URL
  if (data.url) {
    data.url = data.url.split('?')[0]; // Remove query params
  }
  return data;
};
```

Supported in: Astro, Next.js, React, Vue, Nuxt, Remix, and others.

## Troubleshooting

### Speed Insights Script Not Loading

**Check:**
- Speed Insights is enabled in your Vercel project dashboard
- You're viewing the app on a Vercel deployment (not localhost)
- Your deployment completed successfully

### No Data Appearing

**Solutions:**
- Wait 24-48 hours for initial data to populate
- Ensure your site has received visitor traffic
- Check that your deployment was successful
- Verify Speed Insights is enabled in the dashboard

### Performance Issues

**Tips:**
- Speed Insights has minimal performance impact (~1-2 KB gzipped)
- The tracking script loads asynchronously and doesn't block page rendering
- Data is batched and sent efficiently

## Privacy & Compliance

Vercel Speed Insights respects user privacy:
- ✅ No personally identifiable information (PII) is collected
- ✅ Data is anonymized
- ✅ GDPR and other privacy regulations are respected
- ✅ You can customize what data is sent using callbacks
- ✅ EU data residency options available

Learn more: [Privacy & Compliance](https://vercel.com/docs/speed-insights/privacy-policy)

## Additional Resources

- [Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- [Package API Reference](https://vercel.com/docs/speed-insights/package)
- [Metrics Guide](https://vercel.com/docs/speed-insights/metrics)
- [Limits & Pricing](https://vercel.com/docs/speed-insights/limits-and-pricing)
- [Full Troubleshooting Guide](https://vercel.com/docs/speed-insights/troubleshooting)

## Next Steps

Now that you have Speed Insights set up:

1. **Monitor your metrics** - Watch how your performance evolves
2. **Identify bottlenecks** - Use the data to find optimization opportunities
3. **Optimize your app** - Implement improvements based on insights
4. **Track improvements** - Verify that your optimizations work

Start by checking your [Speed Insights dashboard](https://vercel.com/dashboard) regularly to understand your application's performance patterns.
