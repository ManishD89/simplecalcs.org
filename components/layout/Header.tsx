import Link from "next/link";

export function Header() {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            SimpleCalcs
          </Link>
          <div className="flex gap-6">
            <Link href="/finance/salary-to-hourly-calculator" className="text-sm hover:underline">
              Salary to Hourly
            </Link>
            <Link href="/finance/hourly-to-salary-calculator" className="text-sm hover:underline">
              Hourly to Salary
            </Link>
            <Link href="/about" className="text-sm hover:underline">
              About
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
