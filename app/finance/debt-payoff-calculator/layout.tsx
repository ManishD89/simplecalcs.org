import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Debt Payoff Calculator | Calculate Time to Pay Off Debt",
  description: "Free debt payoff calculator. Calculate how long it will take to pay off your debt and how much interest you'll pay. Plan your debt-free journey with confidence.",
  keywords: ["debt payoff calculator", "debt repayment calculator", "pay off debt", "debt calculator"],
};

export default function DebtPayoffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
