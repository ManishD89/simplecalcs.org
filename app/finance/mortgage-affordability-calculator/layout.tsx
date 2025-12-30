import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Affordability Calculator | How Much House Can I Afford?",
  description: "Free mortgage affordability calculator. Find out how much house you can afford based on your income, debts, and down payment. Plan your home purchase with confidence.",
  keywords: ["mortgage affordability calculator", "how much house can I afford", "home affordability calculator", "mortgage calculator"],
};

export default function MortgageAffordabilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
