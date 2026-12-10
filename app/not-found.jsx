
import Link from 'next/link';
export const metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="story-container journal-intro" aria-labelledby="missing-title">
      <p className="story-kicker">404</p>
      <h1 id="missing-title">Page not found</h1>
      <p>The page may have moved or the address may have changed.</p>
      <Link className="pill" href="/">Back to home</Link>{' '}
      <Link className="pill" href="/services/">Explore services</Link>
    </section>
  );
}
