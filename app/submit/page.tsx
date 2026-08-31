import type { Metadata } from "next";
import ComplaintForm from "@/components/ComplaintForm";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Submit Your Complaint — Aggrieved.sg",
  description: "Tell us what happened and we'll write a professional complaint letter that gets results.",
};

export default function SubmitPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-blue-950 mb-2">
              Tell us what happened
            </h1>
            <p className="text-gray-500">
              Fill in the details below. We&apos;ll handle the rest.
            </p>
          </div>
          <ComplaintForm />
        </div>
      </main>
    </>
  );
}
