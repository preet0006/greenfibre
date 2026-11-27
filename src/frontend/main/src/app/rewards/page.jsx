import RewardsClient from "./RewardsClient";

export const metadata = {
  title: "Reward Points",
  robots: { index: false, follow: false },
};

export default function RewardsHubPage() {
  return <RewardsClient />;
}
