import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog — Aggrieved.sg | Consumer Rights Singapore",
  description:
    "Guides on how to complain effectively to Singapore banks, MAS, CASE, airlines, telcos, and more.",
};

const posts = [
  {
    slug: "how-to-complain-to-mas",
    title: "How to Escalate a Bank Complaint to MAS",
    excerpt:
      "If your bank has ignored you for 30 days, you can escalate directly to MAS. Here's exactly how.",
    category: "Banking",
    date: "2025-08-01",
  },
  {
    slug: "dbs-refund-guide",
    title: "DBS Unauthorised Debit: Your Complete Refund Guide",
    excerpt:
      "Noticed an unknown charge on your DBS account? This is the step-by-step process that gets it reversed.",
    category: "Banking",
    date: "2025-07-15",
  },
  {
    slug: "complaint-letter-tips",
    title: "7 Things Every Effective Complaint Letter Needs",
    excerpt:
      "Most complaint letters fail because they are too emotional or too vague. Here's what works.",
    category: "Tips",
    date: "2025-07-01",
  },
  {
    slug: "grab-complaint-guide",
    title: "How to Complain to Grab and Actually Get a Refund",
    excerpt:
      "Grab's support is notoriously unresponsive. Here's the path that bypasses front-line support.",
    category: "Food Delivery",
    date: "2025-06-20",
  },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-blue-950 mb-2">
              Consumer Rights Guides
            </h1>
            <p className="text-gray-500">
              Practical guides for Singaporeans who want results.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow group"
              >
                <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
                  {post.category}
                </div>
                <h2 className="font-bold text-blue-950 text-lg leading-tight mb-2 group-hover:text-blue-700 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="text-xs text-gray-400">
                  {new Date(post.date).toLocaleDateString("en-SG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
