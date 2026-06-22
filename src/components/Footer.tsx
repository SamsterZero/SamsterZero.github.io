"use client";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-zinc-500 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Vinay Mhatre</p>

          <p className="text-zinc-600">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
