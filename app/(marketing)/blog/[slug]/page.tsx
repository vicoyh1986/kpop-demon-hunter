import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const posts: Record<string, { title: string; category: string; date: string; body: string }> = {
  "how-to-complain-to-mas": {
    title: "How to Escalate a Bank Complaint to MAS",
    category: "Banking",
    date: "2025-08-01",
    body: `
## When can you escalate to MAS?

Under MAS guidelines, if your bank has not resolved your complaint within **30 calendar days**, you may escalate to the Monetary Authority of Singapore (MAS).

## Step 1: Exhaust Internal Channels

Before going to MAS, you must have:
- Submitted a formal written complaint to the bank
- Received a response or waited 30 days with no response

Keep copies of all communications.

## Step 2: Submit to FIDReC

For financial disputes under $100,000, use the **Financial Industry Disputes Resolution Centre (FIDReC)**:
- Website: fidrec.com.sg
- Free for consumers
- Binding on banks

## Step 3: Escalate to MAS

For broader concerns about misconduct:
- File via MAS's online feedback form
- Reference the relevant regulation (e.g., Banking Act, Payment Services Act)
- CC the bank's board or CEO on your MAS submission for maximum effect

## Pro tip: The CEO Letter

A formal letter addressed to the CEO with "cc: MAS Supervision Department" in the footer rarely goes unanswered. Banks have regulatory obligations — they know it.

---

Need help writing this letter? [Let us do it for you →](/submit)
    `,
  },
  "dbs-refund-guide": {
    title: "DBS Unauthorised Debit: Your Complete Refund Guide",
    category: "Banking",
    date: "2025-07-15",
    body: `
## What counts as an unauthorised debit?

Any transaction you did not approve — whether from a scam, card fraud, or system error — is an unauthorised debit. DBS is required by MAS regulations to investigate.

## Immediate Steps

1. **Block your card immediately** via digibank
2. **File a police report** — this is required for large amounts
3. **Document everything**: screenshots, transaction history, timing

## Formal Complaint Process

Submit a written complaint to DBS's Customer Resolution Centre:
- Email: customer@dbs.com
- Be specific: date, amount, transaction reference
- State explicitly that you did not authorise the transaction

## If DBS Does Not Respond in 14 Days

Escalate in writing to the DBS CEO and CC MAS. Banks take regulatory escalations seriously — most refunds are processed within 5 business days of a CEO-level complaint.

## What We've Achieved

We wrote to the DBS CEO on behalf of a client whose $10,000 was debited fraudulently. After 3 weeks of unsuccessful calls, our letter got a full refund in 4 business days.

---

[Let us write your DBS complaint letter →](/submit?plan=pro)
    `,
  },
  "complaint-letter-tips": {
    title: "7 Things Every Effective Complaint Letter Needs",
    category: "Tips",
    date: "2025-07-01",
    body: `
Most complaint letters fail because they are too emotional, too vague, or too long. Here's what actually works.

## 1. A clear subject line with a case reference

"Formal Complaint — Unauthorised Debit of $500 — Account ending XXXX — [Your Name]"

## 2. Facts only — no emotions

State what happened, when, and the impact. No adjectives about how "terrible" the service was.

## 3. Reference the specific regulation

MAS notices, CAAS guidelines, Consumer Protection Act — reference the rule they may have broken.

## 4. A clear, specific ask

"I am requesting a full refund of $500 within 7 business days." Not "I would like some compensation."

## 5. A deadline

"If I do not hear from you by [date], I will escalate to MAS / CASE / FIDReC."

## 6. A CC strategy

CC: MAS, CASE, or the CEO's office. This signals you're serious.

## 7. Professional tone — not aggressive

Firm and factual beats angry. The goal is a response, not a fight.

---

[Let us write your complaint letter →](/submit)
    `,
  },
  "grab-complaint-guide": {
    title: "How to Complain to Grab and Actually Get a Refund",
    category: "Food Delivery",
    date: "2025-06-20",
    body: `
## Why standard Grab support doesn't work

Grab's front-line support is scripted. They'll offer GrabRewards points, not refunds. To get real results, you need to go above them.

## Step 1: Document Everything

Screenshot the order, the receipt, and the discrepancy. Record delivery times if relevant.

## Step 2: Use the In-App Help (once, formally)

Submit one in-app complaint. Get a ticket number. This starts your paper trail.

## Step 3: Email Grab's Head Office

Email grab.sg@grab.com with:
- Your ticket number
- A factual description of the issue
- Your specific ask (refund, credits)
- A deadline (7 days)

## Step 4: Escalate to CASE

If Grab doesn't respond in 7 days, file a complaint with the Consumers Association of Singapore (CASE) at case.org.sg. This is free and gets Grab's attention.

## Step 5: The Corporate Escalation Letter

We've found that a formal letter CC'd to Grab's VP of Operations and CASE gets a response within 3 business days — where months of standard support failed.

---

[Let us write your Grab complaint letter →](/submit?plan=basic)
    `,
  },
};

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return {};
  return {
    title: `${post.title} — Aggrieved.sg`,
    description: post.body.slice(0, 160).replace(/[#*\n]/g, " ").trim(),
  };
}

function renderMarkdown(text: string) {
  // Simple markdown renderer (h2, bold, p, lists)
  const lines = text.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={key++} className="text-xl font-bold text-blue-950 mt-8 mb-3">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("- ")) {
      elements.push(
        <li key={key++} className="ml-5 list-disc text-gray-700 text-sm leading-relaxed">
          {line.slice(2)}
        </li>
      );
    } else if (/^\d+\. /.test(line)) {
      elements.push(
        <li key={key++} className="ml-5 list-decimal text-gray-700 text-sm leading-relaxed">
          {line.replace(/^\d+\. /, "")}
        </li>
      );
    } else if (line.startsWith("---")) {
      elements.push(<hr key={key++} className="my-6 border-gray-200" />);
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else {
      // Handle inline links and bold
      const withLinks = line
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:underline font-medium">$1</a>');
      elements.push(
        <p
          key={key++}
          className="text-gray-700 text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: withLinks }}
        />
      );
    }
  }
  return elements;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-24 pb-16 px-4">
        <article className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-3">
              {post.category}
            </div>
            <h1 className="text-3xl font-bold text-blue-950 mb-3">{post.title}</h1>
            <div className="text-sm text-gray-400">
              {new Date(post.date).toLocaleDateString("en-SG", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          </div>
          <div className="prose-like space-y-1">{renderMarkdown(post.body)}</div>
          <div className="mt-10 bg-blue-950 text-white rounded-2xl p-6 text-center">
            <div className="font-bold text-lg mb-2">
              Need a professionally written complaint letter?
            </div>
            <p className="text-white/70 text-sm mb-4">
              We&apos;ve recovered $50k+ for Singapore consumers. Let us write
              yours — from $29.
            </p>
            <Link
              href="/submit"
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Start My Complaint
            </Link>
          </div>
          <div className="mt-6">
            <Link href="/blog" className="text-sm text-blue-600 hover:underline">
              ← Back to all guides
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
