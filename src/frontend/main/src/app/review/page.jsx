import { Suspense } from "react";
import HiddenReviewClient from "@/components/reviews/HiddenReviewClient";

export const metadata = {
  title: "Submit a Product Review",
  description: "Share your feedback on Green Fibre sustainable essentials.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function HiddenReviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-104px)] md:min-h-[calc(100vh-136px)] flex items-center justify-center bg-gradient-to-b from-green-50/60 via-white to-white text-sm text-gray-500">
          Loading review form...
        </div>
      }
    >
      <HiddenReviewClient />
    </Suspense>
  );
}
