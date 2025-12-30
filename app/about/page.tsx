import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About SimpleCalcs | Simple, Free Financial Calculators",
  description: "Learn about SimpleCalcs - our mission to make everyday financial decisions easier with simple, free calculators.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto prose prose-lg">
      <h1 className="text-4xl font-bold mb-6">About SimpleCalcs</h1>

      <p>
        SimpleCalcs was created to make everyday financial decisions easier.
      </p>

      <p>
        We provide free, easy-to-use calculators that help people understand income, debt, and affordability
        without confusion or complicated formulas.
      </p>

      <p>
        We do not collect personal data, require sign-ups, or store user information. All calculations run
        directly in your browser.
      </p>

      <p>
        This site is for educational and informational purposes only. We are not financial advisors, and the
        calculators provided should not be considered as financial advice. Always consult with a qualified
        professional for your specific financial decisions.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Our Commitment</h2>
      <ul>
        <li>Keep all tools completely free</li>
        <li>Maintain user privacy</li>
        <li>Provide accurate, helpful calculations</li>
        <li>Support multiple currencies for global users</li>
        <li>Keep the interface simple and accessible</li>
      </ul>
    </div>
  );
}
