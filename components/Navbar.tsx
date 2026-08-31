import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="font-bold text-xl text-blue-900 tracking-tight">
          Aggrieved<span className="text-red-500">.sg</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <Link href="/#how-it-works" className="hover:text-blue-900 transition-colors">How It Works</Link>
          <Link href="/#pricing" className="hover:text-blue-900 transition-colors">Pricing</Link>
          <Link href="/blog" className="hover:text-blue-900 transition-colors">Blog</Link>
          <Link href="/dashboard" className="hover:text-blue-900 transition-colors">My Cases</Link>
        </div>
        <Link
          href="/submit"
          className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          Submit Complaint
        </Link>
      </div>
    </nav>
  );
}
