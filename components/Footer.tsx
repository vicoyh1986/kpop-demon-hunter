import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0d1b2a] text-white/50 py-16 px-4">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-4 gap-10 mb-10">
        <div className="sm:col-span-1">
          <div className="flex items-center gap-1.5 font-extrabold text-xl tracking-tight mb-3">
            <span className="text-white">Pay</span>
            <span className="bg-[#e63946] text-white px-1.5 py-0.5 rounded-md text-lg leading-none">back</span>
            <span className="text-white/40 font-normal text-sm">.sg</span>
          </div>
          <p className="text-sm leading-relaxed">
            Singapore&apos;s complaint letter specialists. We know the words that make companies pay.
          </p>
        </div>
        <div>
          <div className="font-semibold text-white text-sm mb-4">Services</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/submit?plan=basic" className="hover:text-white transition-colors">Basic Letter ($29)</Link></li>
            <li><Link href="/submit?plan=pro" className="hover:text-white transition-colors">Pro Escalation ($79)</Link></li>
            <li><Link href="/submit?plan=premium" className="hover:text-white transition-colors">Premium ($199)</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white text-sm mb-4">Resources</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/blog" className="hover:text-white transition-colors">Complaint Guides</Link></li>
            <li><Link href="/blog/how-to-complain-to-mas" className="hover:text-white transition-colors">How to Complain to MAS</Link></li>
            <li><Link href="/blog/dbs-refund-guide" className="hover:text-white transition-colors">DBS Refund Guide</Link></li>
            <li><Link href="/dashboard" className="hover:text-white transition-colors">My Cases</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white text-sm mb-4">Contact</div>
          <ul className="space-y-2 text-sm">
            <li>hello@payback.sg</li>
            <li>WhatsApp: +65 9XXX XXXX</li>
            <li>Mon–Fri · 9am–6pm SGT</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
        <p>© {new Date().getFullYear()} Payback.sg. All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
}
