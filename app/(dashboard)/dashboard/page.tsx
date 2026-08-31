import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserDashboard from "@/components/UserDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My Cases — Payback.sg",
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-[#0d1b2a]">My Cases</h1>
              <p className="text-gray-500 text-sm mt-1">Track your complaint letters and download when ready.</p>
            </div>
            <Link
              href="/submit"
              className="bg-[#e63946] hover:bg-red-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
            >
              + New Complaint
            </Link>
          </div>
          <UserDashboard />
        </div>
      </main>
      <Footer />
    </>
  );
}
