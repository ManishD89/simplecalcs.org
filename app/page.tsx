import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const calculators = [
    {
      title: "Salary to Hourly Calculator",
      description: "Convert your annual salary to an hourly wage",
      href: "/finance/salary-to-hourly-calculator",
    },
    {
      title: "Hourly to Salary Calculator",
      description: "Estimate your annual salary from your hourly rate",
      href: "/finance/hourly-to-salary-calculator",
    },
    {
      title: "Mortgage Affordability Calculator",
      description: "Find out how much house you can afford",
      href: "/finance/mortgage-affordability-calculator",
    },
    {
      title: "Debt Payoff Calculator",
      description: "Plan how long it will take to pay off your debt",
      href: "/finance/debt-payoff-calculator",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold">SimpleCalcs</h1>
        <p className="text-xl text-muted-foreground">
          Simple, free calculators for everyday financial decisions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {calculators.map((calc) => (
          <Link key={calc.href} href={calc.href}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{calc.title}</CardTitle>
                <CardDescription>{calc.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-primary font-medium">Calculate now →</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="bg-muted/50 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold">Why SimpleCalcs?</h2>
        <ul className="space-y-2 text-muted-foreground">
          <li>✓ Free and easy to use</li>
          <li>✓ No sign-up required</li>
          <li>✓ Works on mobile and desktop</li>
          <li>✓ Privacy-friendly - calculations run in your browser</li>
          <li>✓ Supports USD, EUR, and GBP</li>
        </ul>
      </div>
    </div>
  );
}
