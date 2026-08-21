import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Artha",
  description: "Privacy policy and data handling practices for Artha.",
};

export default function PrivacyPage() {
  return (
    <main className="container mx-auto py-16 px-6 max-w-4xl">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-8">
        &larr; Back to Home
      </Link>
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">Privacy Policy</h1>
        <p className="text-muted-foreground text-lg">Last Updated: August 21, 2026</p>
      </div>
      
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p className="lead text-xl">
          At Artha, your financial privacy is our absolute priority. We built this app to give you control over your money, not to monetize your data. This Privacy Policy explains exactly what information we collect, how it is stored, the third parties we use, and your rights regarding your data.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          To provide the core functionality of Artha, we collect the following types of information:
        </p>
        <ul>
          <li><strong>Account Information:</strong> We collect your email address when you create an account to authenticate you and secure your data.</li>
          <li><strong>Financial Data:</strong> This includes the transactions, expenses, incomes, and budgets you log within the app. It also includes the specific data you enter into the Personal Ledger module (money lent and borrowed).</li>
          <li><strong>Categorization Data:</strong> Custom categories, tags, and subscription tracking details you create to organize your finances.</li>
        </ul>

        <h2>2. How Your Data is Stored</h2>
        <p>
          Your data is securely stored using modern, industry-standard infrastructure. We utilize <strong>Supabase</strong> as our backend database and authentication provider. All data transmitted between your device and our servers is encrypted in transit using standard HTTPS protocols.
        </p>

        <h2>3. Third-Party Services</h2>
        <p>
          We rely on a few trusted third-party services to make Artha work smoothly. We only share the minimum amount of data necessary for these services to function:
        </p>
        <ul>
          <li><strong>Supabase:</strong> Used for secure database hosting and user authentication.</li>
          <li><strong>Google Gemini API:</strong> Used to generate AI-powered spending tips and your Financial Health Score. <em>Important:</em> We only send aggregated, high-level summary figures (such as total spending per category or overall health scores) to Gemini. We <strong>never</strong> send your raw transaction notes, sensitive personal details, or individual transaction records.</li>
          <li><strong>Sentry:</strong> Used for crash reporting and monitoring app stability. If the app crashes, an error report is sent to help us fix the issue. We actively scrub these reports to ensure that personal and financial data is removed before any report is sent to Sentry.</li>
        </ul>

        <h2>4. No Advertising and No Data Selling</h2>
        <p>
          We want to be entirely clear: <strong>Artha does not carry advertisements, and we will never sell or share your personal or financial data to advertising networks or data brokers.</strong> Your data is used exclusively to provide you with the features of the Artha app.
        </p>

        <h2>5. Your Rights and Data Control</h2>
        <p>
          You have complete ownership of your data. You can exercise the following rights directly within the Artha app:
        </p>
        <ul>
          <li><strong>Data Export:</strong> You can export your financial data at any time via the in-app CSV export feature.</li>
          <li><strong>Account Deletion:</strong> You can permanently delete your account and all associated data at any time using the &quot;Delete Account&quot; feature inside the app. Once initiated, your data is irrevocably removed from our active databases.</li>
        </ul>

        <h2>6. Data Retention</h2>
        <p>
          We retain your information only for as long as you have an active account with us. When you choose to delete your account, all your financial records, personal ledger entries, and profile data are immediately and permanently deleted. We do not retain any of your information after account deletion.
        </p>

        <h2>7. Children&apos;s Privacy</h2>
        <p>
          Artha is not intended for use by minors under the age of 18 (or the age of legal majority in your jurisdiction). We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us so we can delete it.
        </p>

        <h2>8. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any updates will be posted on this page, and the &quot;Last Updated&quot; date at the top will be revised accordingly.
        </p>

        <h2>9. Grievance Officer & Contact Information</h2>
        <p>
          In accordance with the Digital Personal Data Protection (DPDP) Act of India and other applicable data protection laws, if you have any questions, concerns, or grievances regarding how your data is handled, please reach out to our Grievance Officer at:
        </p>
        <p>
          <strong>Email:</strong> <a href="mailto:devp1866@gmail.com" className="text-primary hover:underline">devp1866@gmail.com</a>
        </p>
        
        <hr className="my-12 border-border" />
        
        <p className="text-sm text-muted-foreground italic pb-8">
          Disclaimer: This Privacy Policy is provided for informational purposes to transparently explain our data practices. It has been prepared to the best of our ability but is not a substitute for professional legal review.
        </p>
      </div>
    </main>
  );
}
