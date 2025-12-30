"use client";

import { useState } from "react";
import { CalculatorCard, InputField, ResultBox } from "@/components/calculator";

export default function DebtPayoffPage() {
  const [debtBalance, setDebtBalance] = useState("10000");
  const [interestRate, setInterestRate] = useState("18");
  const [monthlyPayment, setMonthlyPayment] = useState("300");

  const calculatePayoff = () => {
    const balance = parseFloat(debtBalance) || 0;
    const rate = parseFloat(interestRate) / 100 / 12; // monthly rate
    const payment = parseFloat(monthlyPayment) || 0;

    if (payment === 0 || balance === 0) {
      return { months: 0, totalInterest: 0 };
    }

    // Check if payment covers minimum interest
    const minPayment = balance * rate;
    if (payment <= minPayment) {
      return { months: 999, totalInterest: 999999 }; // Never pays off
    }

    let remainingBalance = balance;
    let months = 0;
    let totalInterest = 0;

    while (remainingBalance > 0 && months < 600) { // cap at 50 years
      const interestCharge = remainingBalance * rate;
      const principalPayment = payment - interestCharge;

      totalInterest += interestCharge;
      remainingBalance -= principalPayment;
      months++;

      if (remainingBalance < 0) {
        totalInterest += remainingBalance * rate; // adjust for final month
        remainingBalance = 0;
      }
    }

    return { months, totalInterest };
  };

  const { months, totalInterest } = calculatePayoff();
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const displayTime = months >= 999
    ? "Never (payment too low)"
    : years > 0
    ? `${years} year${years > 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`
    : `${months} month${months !== 1 ? 's' : ''}`;

  const displayInterest = totalInterest >= 999999 ? "N/A" : `$${totalInterest.toFixed(2)}`;

  return (
    <>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold">Debt Payoff Calculator</h1>
          <p className="text-lg text-muted-foreground">
            Calculate how long it will take to pay off your debt
          </p>
        </div>

        <CalculatorCard
          title="Calculate Payoff Time"
          description="Enter your debt details to see how long it will take to become debt-free"
        >
          <div className="space-y-4">
            <InputField
              label="Debt Balance ($)"
              value={debtBalance}
              onChange={setDebtBalance}
              type="number"
              placeholder="10000"
            />

            <InputField
              label="Interest Rate (% APR)"
              value={interestRate}
              onChange={setInterestRate}
              type="number"
              step="0.1"
              placeholder="18"
            />

            <InputField
              label="Monthly Payment ($)"
              value={monthlyPayment}
              onChange={setMonthlyPayment}
              type="number"
              placeholder="300"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <ResultBox
                label="Time to Payoff"
                value={displayTime}
              />
              <ResultBox
                label="Total Interest Paid"
                value={displayInterest}
              />
            </div>

            {months >= 999 && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="text-sm text-destructive font-medium">
                  ⚠️ Your monthly payment is too low to pay off this debt. Increase your payment to make progress.
                </p>
              </div>
            )}
          </div>
        </CalculatorCard>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">What This Debt Payoff Calculator Does</h2>
            <p className="text-muted-foreground">
              This calculator estimates how long it may take to pay off a debt based on balance, interest rate, and monthly payments.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">How Debt Payoff Is Calculated</h2>
            <p className="text-muted-foreground">
              It calculates payoff time and total interest using standard amortization logic. Each month, interest is calculated on the remaining balance, and the rest of your payment goes toward the principal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Example Calculation</h2>
            <div className="bg-muted/50 p-4 rounded-lg">
              <ul className="text-muted-foreground space-y-1">
                <li>• Balance: $10,000</li>
                <li>• Interest rate: 18% APR</li>
                <li>• Monthly payment: $300</li>
                <li><strong>Payoff time: ~44 months (3 years 8 months)</strong></li>
                <li><strong>Interest paid: ~$3,000</strong></li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">When Should You Use This Calculator</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Paying off credit card debt</li>
              <li>Planning a debt repayment strategy</li>
              <li>Budgeting monthly payments</li>
              <li>Reducing interest costs by comparing payment amounts</li>
              <li>Setting financial goals for becoming debt-free</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold mb-2">Does this support multiple debts?</h3>
                <p className="text-muted-foreground">
                  This calculator focuses on a single debt. For multiple debts, calculate each one separately or use a debt snowball/avalanche strategy.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Is this a debt snowball calculator?</h3>
                <p className="text-muted-foreground">
                  No, this calculates a single debt payoff. The debt snowball method involves paying off multiple debts in order from smallest to largest balance.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Are late fees included?</h3>
                <p className="text-muted-foreground">
                  No, this assumes consistent monthly payments with no late fees or penalties. Always make payments on time to avoid additional charges.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
