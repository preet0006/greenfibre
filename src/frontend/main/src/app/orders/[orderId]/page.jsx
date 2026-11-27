import OrderDetailClient from "./OrderDetailClient";

export const metadata = {
  title: "Order Details",
  robots: { index: false, follow: false },
};

export default function OrderDetailPage() {
  return <OrderDetailClient />;
}
