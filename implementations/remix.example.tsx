/**
 * Example: Remix Implementation
 */

// app/root.tsx
import { SpeedInsights } from '@vercel/speed-insights/remix';

export default function App() {
  return (
    <html lang="en">
      <body>
        {/* Your app content here */}
        <SpeedInsights />
      </body>
    </html>
  );
}
