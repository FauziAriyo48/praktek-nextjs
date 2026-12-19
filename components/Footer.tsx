import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-6 py-12 text-center">
      <div className="glass rounded-3xl p-8">
        <p className="text-white/60 text-sm">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="text-white/35 text-xs mt-2">
          Built with Next.js · Liquid Glass · Framer Motion
        </p>
      </div>
    </footer>
  );
}