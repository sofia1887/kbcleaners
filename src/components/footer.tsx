import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="font-headline text-md font-semibold">KB Clean</span>
        </div>
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          © {new Date().getFullYear()} KB Clean. All rights reserved.
        </p>
        <div className="flex gap-4">
           {/* Social media icons could go here */}
        </div>
      </div>
    </footer>
  );
}
