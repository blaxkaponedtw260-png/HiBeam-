/**
 * Example: Next.js Pages Router with Route Tracking
 * 
 * For Next.js versions before 13.5 with custom route tracking
 */

// pages/example-component.tsx
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useRouter } from "next/router";

export default function Layout() {
  const router = useRouter();

  return <SpeedInsights route={router.pathname} />;
}
