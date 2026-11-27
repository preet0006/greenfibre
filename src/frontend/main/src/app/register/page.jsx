import RegisterClient from "./RegisterClient";

export const metadata = {
  title: "Create Account",
  description: "Join Green Fibre — create your free account to shop, track orders, and more.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <RegisterClient />;
}