import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | SimpleCalcs",
  description: "Get in touch with SimpleCalcs. We'd love to hear your questions, feedback, or suggestions.",
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto prose prose-lg">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

      <p>
        If you have questions, feedback, or suggestions, feel free to contact us.
      </p>

      <div className="bg-muted/50 p-6 rounded-lg not-prose">
        <h2 className="text-xl font-bold mb-2">Email</h2>
        <p className="text-muted-foreground">contact@simplecalcs.org</p>
      </div>

      <p className="mt-6">
        We typically respond within 1-2 business days. Your feedback helps us improve our calculators and
        create new tools that serve your needs.
      </p>
    </div>
  );
}
