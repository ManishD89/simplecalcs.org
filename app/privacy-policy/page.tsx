import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | SimpleCalcs",
  description: "SimpleCalcs privacy policy. Learn how we protect your privacy and handle your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto prose prose-lg">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

      <p className="text-sm text-muted-foreground">Last updated: December 30, 2025</p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Overview</h2>
      <p>
        SimpleCalcs is committed to protecting your privacy. This privacy policy explains how we handle information
        when you use our website.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Information We Collect</h2>
      <p>
        We do not collect, store, or process any personal information from users. All calculator inputs and results
        remain on your device and are never transmitted to our servers.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Google AdSense</h2>
      <p>
        We use Google AdSense to display advertisements on our website.
      </p>
      <p>
        Google AdSense uses cookies to serve ads based on users' visits to this and other websites.
        Third-party vendors, including Google, use cookies to serve ads based on prior visits to our site.
      </p>
      <p>
        Users may opt out of personalized advertising by visiting{" "}
        <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>
        .
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Analytics</h2>
      <p>
        We may use Google Analytics to understand how visitors use our site. This helps us improve our calculators
        and user experience. Google Analytics uses cookies and collects anonymous usage data.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Cookies</h2>
      <p>
        Our site uses cookies from third-party services (Google AdSense and Google Analytics). You can control
        cookie preferences through your browser settings.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Your Data Rights</h2>
      <p>
        Since we do not collect personal data, there is no user data to access, modify, or delete. All calculations
        are performed locally in your browser.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Changes to This Policy</h2>
      <p>
        We may update this privacy policy from time to time. Changes will be posted on this page with an updated
        revision date.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
      <p>
        If you have questions about this privacy policy, please contact us at contact@simplecalcs.org.
      </p>
    </div>
  );
}
