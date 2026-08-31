import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin — Payback.sg",
};

export default function AdminPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-[#0d1b2a]">Admin — Case Queue</h1>
            <p className="text-gray-500 text-sm mt-1">Manage complaint submissions, update statuses, and upload letters.</p>
          </div>
          <AdminDashboard />
        </div>
      </main>
      <Footer />
    </>
  );
}
