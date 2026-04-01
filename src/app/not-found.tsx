import Link from "next/link";

export default function NotFound() {
  return (
    <main
      className="min-h-screen bg-surface flex items-center justify-center px-8"
      role="main"
      aria-label="Page not found"
    >
      <div className="text-center space-y-8">
        <p
          className="text-[200px] font-headline font-light text-primary/10 leading-none select-none"
          aria-hidden="true"
          dir="rtl"
        >
          ؟
        </p>
        <div className="-mt-16 space-y-4">
          <h1 className="text-5xl font-headline font-light">
            Page <span className="serif-italic">Not Found</span>
          </h1>
          <p className="text-on-surface-variant">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>
        <Link
          href="/"
          className="inline-block glass-gold-cta text-white px-8 py-3.5 rounded-md font-label text-xs tracking-[0.18em] uppercase"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
