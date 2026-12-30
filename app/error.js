"use client";

export default function Error({ reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-100">This page couldn&apos;t load</h1>
      <p className="mt-3 text-gray-400">Something went wrong on our side.</p>
      <button onClick={reset} className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-200">
        Try again
      </button>
    </div>
  );
}
