import SearchClient from "./SearchClient";
import { alternatesFor } from "@/lib/seo";

export const metadata = {
  title: "Search Products",
  description:
    "Search eco-friendly rice husk kitchenware, planters, drinkware, and homeware at Green Fibre.",
  alternates: alternatesFor("/search"),
  robots: {
    index: false,
    follow: false,
  },
};

export default function SearchPage() {
  return <SearchClient />;
}
