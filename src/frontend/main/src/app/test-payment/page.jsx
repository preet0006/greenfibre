import { notFound } from "next/navigation";
import TestPaymentClient from "./TestPaymentClient";

export const metadata = {
  title: "Payment Gateway Test",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function TestPaymentPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <TestPaymentClient />;
}
