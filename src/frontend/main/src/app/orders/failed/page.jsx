import OrderFailedClient from "./OrderFailedClient";

export const metadata = {
  title: "Payment Failed",
  robots: { index: false, follow: false },
};

export default function OrderFailedPage() {
  return <OrderFailedClient />;
}
