import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="top-space bottom-space text-center" style={{ minHeight: '50vh', paddingTop: 160 }}>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/" className="thrico-btns mt-3">Back to Home</Link>
    </section>
  );
}
