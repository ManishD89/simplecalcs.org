"use client";

import { useState } from "react";
import { CalculatorCard, InputField, ResultBox, CurrencyToggle, Currency, currencySymbols } from "@/components/calculator";

export default function HourlyToSalaryPage() {
  const [hourlyRate, setHourlyRate] = useState("25");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");
  const [currency, setCurrency] = useState<Currency>("USD");

  const calculateAnnualSalary = () => {
    const rate = parseFloat(hourlyRate) || 0;
    const hours = parseFloat(hoursPerWeek) || 0;
    const weeks = parseFloat(weeksPerYear) || 0;

    const annual = rate * hours * weeks;
    return annual.toFixed(2);
  };

  const annualSalary = calculateAnnualSalary();
  const symbol = currencySymbols[currency];

  return (
    <>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold">Hourly to Salary Calculator</h1>
          <p className="text-lg text-muted-foreground">
            Estimate your annual salary from your hourly wage
          </p>
        </div>

        <CalculatorCard
          title="Calculate Your Annual Salary"
          description="Enter your hourly rate and work schedule to estimate your yearly income"
        >
          <div className="space-y-4">
            <CurrencyToggle value={currency} onChange={setCurrency} />

            <InputField
              label="Hourly Rate"
              value={hourlyRate}
              onChange={setHourlyRate}
              type="number"
              placeholder="25"
            />

            <InputField
              label="Hours Per Week"
              value={hoursPerWeek}
              onChange={setHoursPerWeek}
              type="number"
              placeholder="40"
            />

            <InputField
              label="Weeks Per Year"
              value={weeksPerYear}
              onChange={setWeeksPerYear}
              type="number"
              placeholder="52"
            />

            <div className="pt-4">
              <ResultBox
                label="Estimated Annual Salary"
                value={`${symbol}${annualSalary}/year`}
              />
            </div>
          </div>
        </CalculatorCard>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">What This Hourly to Salary Calculator Does</h2>
            <p className="text-muted-foreground">
              This calculator estimates annual salary from an hourly wage. It is useful for budgeting, comparing job offers, or understanding income potential.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">How Hourly to Salary Conversion Works</h2>
            <p className="text-muted-foreground">
              The calculator multiplies hourly pay by hours per week and weeks per year to give you an estimated annual salary.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Example Calculation</h2>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">US Example</h3>
                <p className="text-muted-foreground">
                  $25/hour × 40 hours/week × 52 weeks/year = <strong>$52,000/year</strong>
                </p>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">EU Example</h3>
                <p className="text-muted-foreground">
                  €22/hour × 37.5 hours/week × 48 weeks/year = <strong>€39,600/year</strong>
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">When Should You Use This Calculator</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Estimating yearly income from hourly pay</li>
              <li>Comparing pay structures between different jobs</li>
              <li>Budget planning and financial forecasting</li>
              <li>Pay negotiations and understanding your worth</li>
              <li>Evaluating part-time vs full-time income</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold mb-2">Does this include overtime?</h3>
                <p className="text-muted-foreground">
                  No, this calculator assumes a consistent hourly rate. If you regularly work overtime at a higher rate, you'll need to calculate that separately.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Are taxes included?</h3>
                <p className="text-muted-foreground">
                  No, this shows gross (before-tax) income. Your actual take-home pay will be lower after taxes and deductions.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Can I customize hours and weeks?</h3>
                <p className="text-muted-foreground">
                  Yes! Adjust the hours per week and weeks per year to match your actual work schedule. For example, if you take unpaid vacation, reduce the weeks per year accordingly.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
