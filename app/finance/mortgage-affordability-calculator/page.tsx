"use client";

import { useState } from "react";
import { CalculatorCard, InputField, ResultBox, CurrencyToggle, Currency, currencySymbols } from "@/components/calculator";

export default function MortgageAffordabilityPage() {
  const [annualIncome, setAnnualIncome] = useState("90000");
  const [monthlyDebts, setMonthlyDebts] = useState("500");
  const [downPayment, setDownPayment] = useState("60000");
  const [interestRate, setInterestRate] = useState("6.5");
  const [loanTerm, setLoanTerm] = useState("30");
  const [currency, setCurrency] = useState<Currency>("USD");

  const calculateAffordability = () => {
    const income = parseFloat(annualIncome) || 0;
    const debts = parseFloat(monthlyDebts) || 0;
    const down = parseFloat(downPayment) || 0;
    const rate = parseFloat(interestRate) / 100 / 12; // monthly rate
    const months = parseFloat(loanTerm) * 12;

    // 28/36 rule: housing shouldn't exceed 28% of gross income
    const maxMonthlyHousing = (income / 12) * 0.28;

    // Total debt (including mortgage) shouldn't exceed 36% of gross income
    const maxTotalDebt = (income / 12) * 0.36;
    const maxMortgagePayment = maxTotalDebt - debts;

    // Use the smaller of the two limits
    const affordablePayment = Math.min(maxMonthlyHousing, maxMortgagePayment);

    // Calculate max loan amount based on payment
    if (rate === 0) {
      return { min: "0", max: "0" };
    }

    const maxLoanAmount = affordablePayment * ((Math.pow(1 + rate, months) - 1) / (rate * Math.pow(1 + rate, months)));
    const maxHomePrice = maxLoanAmount + down;

    // Return a range
    const minPrice = maxHomePrice * 0.85;
    const maxPrice = maxHomePrice;

    return {
      min: Math.round(minPrice).toLocaleString(),
      max: Math.round(maxPrice).toLocaleString(),
    };
  };

  const affordability = calculateAffordability();
  const symbol = currencySymbols[currency];

  return (
    <>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold">Mortgage Affordability Calculator</h1>
          <p className="text-lg text-muted-foreground">
            Find out how much house you can afford
          </p>
        </div>

        <CalculatorCard
          title="Calculate Home Affordability"
          description="Enter your financial information to estimate your home price range"
        >
          <div className="space-y-4">
            <CurrencyToggle value={currency} onChange={setCurrency} />

            <InputField
              label="Annual Income"
              value={annualIncome}
              onChange={setAnnualIncome}
              type="number"
              placeholder="90000"
            />

            <InputField
              label="Monthly Debts"
              value={monthlyDebts}
              onChange={setMonthlyDebts}
              type="number"
              placeholder="500"
            />

            <InputField
              label="Down Payment"
              value={downPayment}
              onChange={setDownPayment}
              type="number"
              placeholder="60000"
            />

            <InputField
              label="Interest Rate (%)"
              value={interestRate}
              onChange={setInterestRate}
              type="number"
              step="0.1"
              placeholder="6.5"
            />

            <InputField
              label="Loan Term (years)"
              value={loanTerm}
              onChange={setLoanTerm}
              type="number"
              placeholder="30"
            />

            <div className="pt-4">
              <ResultBox
                label="Estimated Affordable Home Price Range"
                value={`${symbol}${affordability.min} - ${symbol}${affordability.max}`}
              />
            </div>
          </div>
        </CalculatorCard>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">What This Mortgage Affordability Calculator Does</h2>
            <p className="text-muted-foreground">
              This calculator estimates how much home you may be able to afford based on income, debts, and loan assumptions. It provides a planning estimate, not lender approval.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">How Mortgage Affordability Is Estimated</h2>
            <p className="text-muted-foreground">
              It considers income, debts, down payment, interest rate, and loan term using common affordability guidelines like the 28/36 rule (housing costs shouldn't exceed 28% of gross income, total debts shouldn't exceed 36%).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Example Calculation</h2>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">US Example</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>• Income: $90,000</li>
                  <li>• Monthly debts: $500</li>
                  <li><strong>Estimated home price: $350,000-$400,000</strong></li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">EU Example</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>• Income: €70,000</li>
                  <li>• Monthly debts: €400</li>
                  <li><strong>Estimated home price: €280,000-€320,000</strong></li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">When Should You Use This Calculator</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Planning to buy a home</li>
              <li>Setting a house hunting budget</li>
              <li>Comparing price ranges in different areas</li>
              <li>Preparing for lender discussions</li>
              <li>Understanding what you can realistically afford</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold mb-2">Is this lender-approved?</h3>
                <p className="text-muted-foreground">
                  No, this is an estimate only. Actual loan approval depends on credit score, employment history, and other factors. Always consult with a lender for accurate pre-approval.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Does this include taxes and insurance?</h3>
                <p className="text-muted-foreground">
                  No, this estimate focuses on the loan principal and interest. Property taxes, homeowners insurance, and HOA fees will add to your monthly costs.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Can this be used in Europe?</h3>
                <p className="text-muted-foreground">
                  Yes, though lending standards may vary by country. Adjust the currency and interest rate to match your local market conditions.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
