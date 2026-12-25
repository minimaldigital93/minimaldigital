import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="guide">
      <h1>This page doesn’t exist</h1>
      <Link className="next" href="/">Go to the home page</Link>
    </main>
  );
}
