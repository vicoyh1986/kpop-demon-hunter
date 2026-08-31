import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white/60 py-12 px-4">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="font-bold text-xl text-white mb-2">
            Aggrieved<span className="text-red-400">.sg</span>
          </div>
          <p className="text-sm leading-relaxed">
            Professional complaint letters for Singapore consumers. We know the
            words that get results.
          </p>
        </div>
        <div>
          <div className="font-semibold text-white mb-3">Quick Links</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/submit" className="hover:text-white transition-colors">Submit Complaint</Link></li>
            <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            <li><Link href="/dashboard" className="hover:text-white transition-colors">My Cases</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-3">Contact</div>
          <ul className="space-y-2 text-sm">
            <li>hello@aggrieved.sg</li>
            <li>WhatsApp: +65 9XXX XXXX</li>
            <li>Mon–Fri, 9am–6pm SGT</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
        <p>© {new Date().getFullYear()} Aggrieved.sg. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
