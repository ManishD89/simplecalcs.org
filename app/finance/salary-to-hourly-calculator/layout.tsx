import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salary to Hourly Calculator | Convert Annual Salary to Hourly Wage",
  description: "Free salary to hourly calculator. Convert your annual salary to an hourly wage instantly. Supports USD, EUR, and GBP. Perfect for comparing job offers and understanding your pay structure.",
  keywords: ["salary to hourly calculator", "annual salary to hourly", "salary converter", "hourly wage calculator"],
};

export default function SalaryToHourlyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
