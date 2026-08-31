import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserDashboard from "@/components/UserDashboard";

export const metadata: Metadata = {
  title: "My Cases — Aggrieved.sg",
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-950 mb-8">My Cases</h1>
          <UserDashboard />
        </div>
      </main>
      <Footer />
    </>
  );
}
