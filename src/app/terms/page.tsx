import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Artha",
  description: "Terms of Service and acceptable use policy for Artha.",
};

export default function TermsPage() {
  return (
    <main className="container mx-auto py-16 px-6 max-w-4xl">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-8">
        &larr; Back to Home
      </Link>
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">Terms of Service</h1>
        <p className="text-muted-foreground text-lg">Last Updated: August 21, 2026</p>
      </div>
      
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p className="lead text-xl">
          Welcome to Artha. By using our application, you agree to these Terms of Service. Please read them carefully to understand your rights and responsibilities.
        </p>

        <h2>1. Not Financial Advice</h2>
        <p>
          Artha is a personal record-keeping tool designed to help you organize and track your finances. <strong>We do not provide financial, investment, legal, or tax advice.</strong> The insights and data presented in the app, including any AI-generated tips or Financial Health Scores, are for informational purposes only. You are solely responsible for the accuracy of the data you enter and for any financial decisions you make based on that data.
        </p>

        <h2>2. The Personal Ledger Module</h2>
        <p>
          The Personal Ledger feature is strictly a personal memory aid intended for informal tracking of money lent to or borrowed from friends, family, or colleagues. 
        </p>
        <p>
          <strong>Artha is not a lending service, a credit product, or a legally binding financial instrument.</strong> Artha is not a party to any debt or agreement recorded in the Personal Ledger, nor do we facilitate, enforce, or guarantee the repayment of any funds. Any disputes regarding money tracked in the Personal Ledger must be resolved directly between the individuals involved.
        </p>

        <h2>3. Acceptable Use</h2>
        <p>
          We want Artha to be a safe and secure environment for everyone. By using the app, you agree that you will not:
        </p>
        <ul>
          <li>Attempt to gain unauthorized access to our servers, infrastructure, or any other user&apos;s account or data.</li>
          <li>Reverse engineer, decompile, disassemble, or otherwise attempt to derive the source code of the app.</li>
          <li>Use the app for any illegal or unauthorized purpose, including money laundering or fraud.</li>
          <li>Interfere with or disrupt the integrity or performance of the app.</li>
        </ul>

        <h2>4. Account Termination</h2>
        <p>
          You may terminate your account at any time via the in-app &quot;Delete Account&quot; feature. We reserve the right to suspend or terminate your access to the app at our sole discretion, without prior notice, if we determine that you have violated these Terms of Service or engaged in activities that harm the app or other users.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, Artha and its creators shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, revenues, data, or financial losses resulting from:
        </p>
        <ul>
          <li>Your use of or inability to use the app.</li>
          <li>Any unauthorized access to or alteration of your transmissions or data.</li>
          <li>Any errors or inaccuracies in the data, calculations, or insights provided by the app.</li>
        </ul>

        <h2>6. Governing Law</h2>
        <p>
          These Terms of Service shall be governed by and construed in accordance with the laws of <strong>India</strong>, without regard to its conflict of law provisions. Any legal action or proceeding arising under these Terms shall be brought exclusively in the courts located in India.
        </p>

        <hr className="my-12 border-border" />
        
        <p className="text-sm text-muted-foreground italic pb-8">
          Disclaimer: These Terms of Service are provided for informational purposes to transparently explain the rules governing the use of the app. They have been prepared to the best of our ability but are not a substitute for professional legal review.
        </p>
      </div>
    </main>
  );
}
