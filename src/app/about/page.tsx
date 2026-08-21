import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Artha",
  description: "The story behind Artha, an independent personal finance tracker.",
};

export default function AboutPage() {
  return (
    <main className="container mx-auto py-16 px-6 max-w-4xl flex-1">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-8">
        &larr; Back to Home
      </Link>
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">About Artha</h1>
        <p className="text-muted-foreground text-lg">Built with purpose, not for profit.</p>
      </div>
      
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <h2>The Story Behind Artha</h2>
        <p>
          For years, tracking personal finances meant wrestling with complex, manual Excel spreadsheets. 
          While powerful, spreadsheets lack the fluidity, instant insights, and on-the-go convenience needed to truly stay on top of daily expenses. 
          Off-the-shelf apps were often bloated with ads, pushed unnecessary financial products, or secretly harvested user data to sell to third parties.
        </p>
        <p>
          Artha was built out of a personal frustration with the status quo. It was designed to completely replace the manual friction of Excel-based tracking with a fast, modern app that treats user privacy as a fundamental right. We wanted an app that simply tracked money—both daily expenses and personal lent/borrowed ledgers—without strings attached.
        </p>

        <h2>Independent, Ad-Free, & Privacy-Focused</h2>
        <p>
          Artha is proudly an <strong>independently built</strong> app. There are no venture capital investors demanding aggressive monetization, which means we can focus entirely on the user experience. 
        </p>
        <p>
          We carry <strong>zero advertisements</strong> and we absolutely <strong>do not sell your data</strong>. Your financial life is your private business, and Artha is designed to keep it that way.
        </p>

        <h2>Built by Devkumar Patel</h2>
        <div className="bg-card border border-border p-6 rounded-2xl not-prose mt-8 mb-8 flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-linear-to-r from-accent-peach to-accent-sky flex items-center justify-center text-slate-900 text-2xl font-bold shrink-0">
            DP
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground">Devkumar Patel</h3>
            <p className="text-muted-foreground mb-4">Independent Developer & Creator of Artha</p>
            <a 
              href="https://devkumarpatel.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent-sky transition-colors"
            >
              View Portfolio &rarr;
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
