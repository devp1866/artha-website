import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t border-border">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <span className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-accent-peach to-accent-sky">
            Artha
          </span>
          <p className="text-sm text-muted-foreground mt-2">
            © {new Date().getFullYear()} Artha App. All rights reserved.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/download" className="hover:text-primary transition-colors">
            Download
          </Link>
          <Link href="/about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/support" className="hover:text-primary transition-colors">
            Support
          </Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-primary transition-colors">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
