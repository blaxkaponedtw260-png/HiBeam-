/**
 * Example: Next.js Pages Router Implementation
 * 
 * For Next.js versions before 13.5 or if you're using the Pages Router
 */

// pages/_app.tsx
import type { AppProps } from 'next/app';
import { SpeedInsights } from '@vercel/speed-insights/react';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <SpeedInsights />
    </>
  );
}

export default MyApp;
