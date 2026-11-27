import OrderSuccessClient from "./OrderSuccessClient";

export const metadata = {
  title: "Order Confirmed",
  robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
  return <OrderSuccessClient />;
}
