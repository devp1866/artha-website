import { Metadata } from "next";
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Support & FAQ | Artha",
  description: "Get help, browse FAQs, or contact the Artha support team.",
};

export default function SupportPage() {
  return (
    <main className="container mx-auto py-16 px-6 max-w-5xl">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-8">
        &larr; Back to Home
      </Link>
      <div className="space-y-4 mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">Support & FAQ</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Need help navigating Artha or have a question about your data? Browse our frequently asked questions or drop us a message below.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        {/* FAQ Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-foreground">Frequently Asked Questions</h2>
          <Accordion className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I delete my account?</AccordionTrigger>
              <AccordionContent>
                You can permanently delete your account and all associated data directly from the app. Navigate to <strong>Settings &gt; Account</strong> and tap the &quot;Delete Account&quot; button. Please note that this action is irreversible and all your financial data will be permanently erased.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2">
              <AccordionTrigger>How do I export or import my data?</AccordionTrigger>
              <AccordionContent>
                <p className="mb-2">Data ownership is yours. Artha provides robust options for moving your data:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Export CSV:</strong> Go to the <strong>History</strong> page and tap the top-right corner to download a full CSV of all your entries and details.</li>
                  <li><strong>Generate PDF Insights:</strong> Go to the <strong>Insights</strong> page and tap the top-right corner to generate a PDF containing your Total Spent, Total Number of Transactions, Category Breakdown, and an Itemized Transaction list.</li>
                  <li><strong>Import CSV:</strong> You can import your own CSV of expenses and manage your imports by navigating to <strong>Settings &gt; Manage Imports</strong>.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Is my data private?</AccordionTrigger>
              <AccordionContent>
                Absolutely. We have zero ads and we do not sell your data. Your data is encrypted in transit and securely stored. We only use third parties for essential infrastructure, and we ensure personal data is scrubbed from crash reports.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>How do I contact support?</AccordionTrigger>
              <AccordionContent>
                You can reach us directly at <a href="mailto:devp1866@gmail.com" className="text-primary hover:underline">devp1866@gmail.com</a>, or by filling out the contact form on this page. We typically respond within 24-48 hours.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>What if I forgot my password?</AccordionTrigger>
              <AccordionContent>
                On the login screen, tap the &quot;Forgot Password?&quot; link. Enter the email address associated with your Artha account, and we will send you a secure link to reset your password.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>How do I install the Android APK (Auto Blocker / Play Protect)?</AccordionTrigger>
              <AccordionContent>
                While Artha is in direct beta testing outside Google Play, visit our{" "}
                <Link href="/download" className="text-primary hover:underline font-medium">
                  Download &amp; Install Guide
                </Link>{" "}
                for step-by-step instructions to disable Samsung Auto Blocker, allow unknown apps, and bypass Play Protect prompts safely.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Contact Form Section */}
        <div>
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold mb-2 text-foreground">Contact Us</h2>
            <p className="text-muted-foreground mb-6">
              Fill out the form below or email us directly at <a href="mailto:devp1866@gmail.com" className="text-primary hover:underline">devp1866@gmail.com</a>.
            </p>
            
            {/* Note: Replace YOUR_WEB3FORMS_ACCESS_KEY with the actual key from web3forms.com */}
            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
              {/* Web3Forms Access Key from Environment */}
              <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""} />
              {/* Optional: Web3Forms honeypot for spam protection */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  required 
                  placeholder="you@example.com"
                  className="bg-background" 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  required 
                  placeholder="Describe your issue or question..."
                  className="min-h-37.5 bg-background" 
                />
              </div>
              
              <Button type="submit" className="w-full bg-linear-to-r from-accent-peach via-accent-sky to-accent-aqua text-slate-900 font-semibold hover:opacity-90">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
