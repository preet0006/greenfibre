import AccountClient from "./AccountClient";

export const metadata = {
  title: "My Account",
  description:
    "Manage your Green Fibre profile, addresses, password and account settings.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountClient />;
}
