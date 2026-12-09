export const metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="story-container journal-intro" aria-labelledby="missing-title">
      <p className="story-kicker">404</p>
      <h1 id="missing-title">Page not found</h1>
      <p>The page may have moved or the address may have changed.</p>
      <a className="pill" href="/">Back to home</a>{' '}
      <a className="pill" href="/services/">Explore services</a>
    </section>
  );
}
