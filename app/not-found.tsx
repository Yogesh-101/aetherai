import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-secondary-dark p-6 text-center">
      <h2 className="text-4xl font-heading font-bold mb-4">404 - Page Not Found</h2>
      <p className="text-secondary-dark/60 mb-6">The page you are looking for does not exist.</p>
      <Link href="/" className="px-5 py-2.5 rounded-full bg-primary text-background font-medium hover:opacity-90 transition-opacity">
        Return Home
      </Link>
    </div>
  );
}
