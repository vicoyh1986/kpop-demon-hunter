import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin — Aggrieved.sg",
};

export default function AdminPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-950 mb-8">Admin — Case Queue</h1>
          <AdminDashboard />
        </div>
      </main>
      <Footer />
    </>
  );
}
