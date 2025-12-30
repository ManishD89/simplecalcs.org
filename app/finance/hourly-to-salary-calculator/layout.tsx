import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hourly to Salary Calculator | Convert Hourly Wage to Annual Salary",
  description: "Free hourly to salary calculator. Convert your hourly wage to an annual salary estimate instantly. Supports USD, EUR, and GBP. Perfect for budgeting and comparing job offers.",
  keywords: ["hourly to salary calculator", "hourly wage to salary", "hourly rate calculator", "annual income calculator"],
};

export default function HourlyToSalaryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
