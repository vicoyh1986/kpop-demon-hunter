import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Payback.sg — Professional Complaint Letters That Get Results",
  description:
    "We've recovered $10,000 from DBS, $200+ from banks, and countless refunds. Let us write your complaint letter — professionally, persuasively, and with results.",
  keywords:
    "complaint letter singapore, DBS complaint, MAS complaint, consumer rights singapore, refund singapore",
  openGraph: {
    title: "Payback.sg — Complaint Letters That Get Results",
    description:
      "Professional complaint letters for Singapore consumers. Banks, telcos, airlines, government agencies.",
    url: "https://payback.sg",
    siteName: "Payback.sg",
    locale: "en_SG",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
