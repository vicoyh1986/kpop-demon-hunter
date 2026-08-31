import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Consumer Rights Guides — Payback.sg",
  description:
    "Free guides on how to complain effectively to Singapore banks, MAS, CASE, airlines, telcos, and more.",
};

const posts = [
  {
    slug: "how-to-complain-to-mas",
    title: "How to Escalate a Bank Complaint to MAS",
    excerpt:
      "If your bank has ignored you for 30 days, you can escalate directly to MAS. Here's exactly how.",
    category: "Banking",
    date: "2025-08-01",
    readTime: "4 min read",
    emoji: "🏦",
  },
  {
    slug: "dbs-refund-guide",
    title: "DBS Unauthorised Debit: Your Complete Refund Guide",
    excerpt:
      "Noticed an unknown charge on your DBS account? This is the step-by-step process that gets it reversed.",
    category: "Banking",
    date: "2025-07-15",
    readTime: "5 min read",
    emoji: "💳",
  },
  {
    slug: "complaint-letter-tips",
    title: "7 Things Every Effective Complaint Letter Needs",
    excerpt:
      "Most complaint letters fail because they are too emotional or too vague. Here's what works.",
    category: "Tips",
    date: "2025-07-01",
    readTime: "3 min read",
    emoji: "✍️",
  },
  {
    slug: "grab-complaint-guide",
    title: "How to Complain to Grab and Actually Get a Refund",
    excerpt:
      "Grab's support is notoriously unresponsive. Here's the path that bypasses front-line support.",
    category: "Food Delivery",
    date: "2025-06-20",
    readTime: "4 min read",
    emoji: "🛵",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Banking: "bg-blue-100 text-blue-700",
  Tips: "bg-purple-100 text-purple-700",
  "Food Delivery": "bg-green-100 text-green-700",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="inline-block bg-[#0d1b2a]/5 text-[#0d1b2a] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Free Guides
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2a] mb-3">
              Consumer Rights in Singapore
            </h1>
            <p className="text-gray-500 text-lg max-w-xl">
              Practical, no-nonsense guides for Singaporeans who want their money back.
            </p>
          </div>

          {/* Posts grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 card-hover group block"
              >
                <div className="text-3xl mb-4">{post.emoji}</div>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${CATEGORY_COLORS[post.category] ?? "bg-gray-100 text-gray-600"}`}>
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.readTime}</span>
                </div>
                <h2 className="font-extrabold text-[#0d1b2a] text-lg leading-snug mb-2 group-hover:text-[#e63946] transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-400">
                    {new Date(post.date).toLocaleDateString("en-SG", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                  <span className="text-sm text-[#e63946] font-semibold group-hover:gap-2 transition-all">
                    Read →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 bg-[#0d1b2a] rounded-2xl p-8 text-center text-white">
            <p className="font-extrabold text-xl mb-2">Don&apos;t want to do it yourself?</p>
            <p className="text-white/60 text-sm mb-6">
              Let us write your complaint letter. Professional, firm, and results-focused.
            </p>
            <Link
              href="/submit"
              className="inline-block bg-[#e63946] hover:bg-red-500 text-white font-bold px-8 py-3.5 rounded-xl transition-colors"
            >
              Write My Letter — from $29
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
