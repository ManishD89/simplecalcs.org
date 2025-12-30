import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | SimpleCalcs",
  description: "SimpleCalcs terms of use. Understand the terms and conditions for using our financial calculators.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto prose prose-lg">
      <h1 className="text-4xl font-bold mb-6">Terms of Use</h1>

      <p className="text-sm text-muted-foreground">Last updated: December 30, 2025</p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Acceptance of Terms</h2>
      <p>
        By accessing and using SimpleCalcs, you accept and agree to be bound by these terms of use. If you do not
        agree to these terms, please do not use our website.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Use of Calculators</h2>
      <p>
        The calculators provided on SimpleCalcs are for informational and educational purposes only. They are not
        intended to provide financial, legal, tax, or investment advice.
      </p>
      <p>
        Results from our calculators are estimates based on the information you provide. Actual results may vary
        based on individual circumstances, market conditions, and other factors.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">No Financial Advice</h2>
      <p>
        SimpleCalcs does not provide financial advice. We are not financial advisors, accountants, or lawyers.
        Always consult with qualified professionals for financial decisions.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Accuracy of Information</h2>
      <p>
        While we strive to ensure the accuracy of our calculators, we make no warranties or representations about
        the accuracy, reliability, or completeness of the calculations provided.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Limitation of Liability</h2>
      <p>
        SimpleCalcs and its creators shall not be liable for any damages arising from the use of our calculators or
        reliance on the information provided. Use of this website is at your own risk.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Changes to Calculators</h2>
      <p>
        We reserve the right to modify, suspend, or discontinue any calculator or feature at any time without notice.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Third-Party Links</h2>
      <p>
        Our website may contain links to third-party websites. We are not responsible for the content or practices
        of these external sites.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Changes to Terms</h2>
      <p>
        We may update these terms of use from time to time. Changes will be posted on this page with an updated
        revision date. Continued use of SimpleCalcs after changes constitutes acceptance of the new terms.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Contact</h2>
      <p>
        If you have questions about these terms, please contact us at contact@simplecalcs.org.
      </p>
    </div>
  );
}
