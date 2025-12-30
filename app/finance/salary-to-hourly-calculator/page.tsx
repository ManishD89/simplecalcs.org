"use client";

import { useState } from "react";
import { CalculatorCard, InputField, ResultBox, CurrencyToggle, Currency, currencySymbols } from "@/components/calculator";

export default function SalaryToHourlyPage() {
  const [salary, setSalary] = useState("60000");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");
  const [currency, setCurrency] = useState<Currency>("USD");

  const calculateHourlyRate = () => {
    const salaryNum = parseFloat(salary) || 0;
    const hours = parseFloat(hoursPerWeek) || 0;
    const weeks = parseFloat(weeksPerYear) || 0;

    if (hours === 0 || weeks === 0) return "0.00";

    const totalHours = hours * weeks;
    const hourlyRate = salaryNum / totalHours;
    return hourlyRate.toFixed(2);
  };

  const calculateMonthly = () => {
    const salaryNum = parseFloat(salary) || 0;
    const monthly = salaryNum / 12;
    return monthly.toFixed(2);
  };

  const hourlyRate = calculateHourlyRate();
  const monthlyRate = calculateMonthly();
  const symbol = currencySymbols[currency];

  return (
    <>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold">Salary to Hourly Calculator</h1>
          <p className="text-lg text-muted-foreground">
            Convert your annual salary into an estimated hourly wage
          </p>
        </div>

        <CalculatorCard
          title="Calculate Your Hourly Rate"
          description="Enter your annual salary and work schedule to see your hourly wage"
        >
          <div className="space-y-4">
            <CurrencyToggle value={currency} onChange={setCurrency} />

            <InputField
              label="Annual Salary"
              value={salary}
              onChange={setSalary}
              type="number"
              placeholder="60000"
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <ResultBox
                label="Hourly Rate"
                value={`${symbol}${hourlyRate}/hour`}
              />
              <ResultBox
                label="Monthly Equivalent"
                value={`${symbol}${monthlyRate}/month`}
              />
            </div>
          </div>
        </CalculatorCard>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">What This Salary to Hourly Calculator Does</h2>
            <p className="text-muted-foreground">
              This calculator converts an annual salary into an estimated hourly wage. It helps compare job offers,
              understand pay structure, or plan work schedules. It works for US and EU users by allowing custom hours,
              weeks, and currency.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">How Salary to Hourly Conversion Works</h2>
            <p className="text-muted-foreground">
              The calculator divides annual salary by total working hours in a year (hours per week × weeks per year).
              You can adjust these values to match your situation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Example Calculation</h2>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">US Example</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>• Salary: $60,000</li>
                  <li>• Hours/week: 40</li>
                  <li>• Weeks/year: 52</li>
                  <li><strong>Result: $28.85/hour</strong></li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="font-bold mb-2">EU Example</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>• Salary: €45,000</li>
                  <li>• Hours/week: 37.5</li>
                  <li>• Weeks/year: 48</li>
                  <li><strong>Result: €25.00/hour</strong></li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">When Should You Use This Calculator</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Comparing salaried vs hourly roles</li>
              <li>Negotiating pay</li>
              <li>Switching to part-time work</li>
              <li>Freelancing or consulting</li>
              <li>Planning income expectations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold mb-2">Is this calculation exact?</h3>
                <p className="text-muted-foreground">
                  This provides an estimate based on the hours and weeks you enter. Actual hourly rates may vary
                  depending on overtime, bonuses, or other compensation.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Does this include taxes?</h3>
                <p className="text-muted-foreground">
                  No, this calculator shows gross (before-tax) rates. Your take-home pay will be lower after taxes
                  and deductions.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Can I use it outside the US?</h3>
                <p className="text-muted-foreground">
                  Yes! The calculator supports USD, EUR, and GBP. Simply adjust the currency, hours, and weeks to
                  match your country's work standards.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">How many working hours are in a year?</h3>
                <p className="text-muted-foreground">
                  In the US, a standard full-time schedule is 40 hours/week × 52 weeks = 2,080 hours/year. In Europe,
                  it varies but is often around 37.5 hours/week × 48 weeks (accounting for vacation) = 1,800 hours/year.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
