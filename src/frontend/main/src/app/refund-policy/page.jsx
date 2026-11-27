import RefundPolicyClient from "./RefundPolicyClient";
import { SITE_URL } from "@/lib/seo";

export const metadata = {
  title: "Replacement & Refund Policy",
  alternates: { canonical: `${SITE_URL}/replacement-policy` },
  robots: { index: false, follow: true },
};

export default function RefundPolicyPage() {
  return <RefundPolicyClient />;
}
