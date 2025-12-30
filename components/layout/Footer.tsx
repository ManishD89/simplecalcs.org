import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold mb-4">SimpleCalcs</h3>
            <p className="text-sm text-muted-foreground">
              Simple, free calculators for everyday financial decisions.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Calculators</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/finance/salary-to-hourly-calculator" className="text-muted-foreground hover:underline">
                  Salary to Hourly
                </Link>
              </li>
              <li>
                <Link href="/finance/hourly-to-salary-calculator" className="text-muted-foreground hover:underline">
                  Hourly to Salary
                </Link>
              </li>
              <li>
                <Link href="/finance/mortgage-affordability-calculator" className="text-muted-foreground hover:underline">
                  Mortgage Affordability
                </Link>
              </li>
              <li>
                <Link href="/finance/debt-payoff-calculator" className="text-muted-foreground hover:underline">
                  Debt Payoff
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:underline">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} SimpleCalcs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
