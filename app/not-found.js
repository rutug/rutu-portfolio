import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-100">This page doesn&apos;t exist</h1>
      <p className="mt-3 text-gray-400">The link may be old or mistyped.</p>
      <Link href="/" className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-200">
        Go to the home page
      </Link>
    </div>
  );
}
