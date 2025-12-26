export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Welcome to HiBeam</h1>
      <p>Getting started with Vercel Speed Insights</p>

      <section style={{ marginTop: "2rem" }}>
        <h2>Prerequisites</h2>
        <ul>
          <li>A Vercel account</li>
          <li>A Vercel project</li>
          <li>The Vercel CLI installed</li>
        </ul>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Setup Steps</h2>
        <ol>
          <li>Enable Speed Insights in your Vercel project dashboard</li>
          <li>Install the @vercel/speed-insights package</li>
          <li>Add the SpeedInsights component to your app</li>
          <li>Deploy your app to Vercel</li>
          <li>View your data in the Speed Insights dashboard</li>
        </ol>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>What is Speed Insights?</h2>
        <p>
          Vercel Speed Insights is a performance monitoring tool that helps you
          understand how your users experience your website. It measures real-world
          performance metrics from your actual users and provides insights to help
          you optimize your application.
        </p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Speed Insights Integration</h2>
        <p>
          The SpeedInsights component has been integrated into this application.
          Once deployed to Vercel and enabled in your project dashboard, it will
          automatically track and report performance metrics.
        </p>
        <p>
          Metrics are sent to Vercel's servers and can be viewed in your project's
          Speed Insights dashboard.
        </p>
      </section>

      <footer style={{ marginTop: "3rem", borderTop: "1px solid #e0e0e0", paddingTop: "1rem" }}>
        <p>
          Learn more: <a href="https://vercel.com/docs/speed-insights">Speed Insights Documentation</a>
        </p>
      </footer>
    </main>
  );
}
