"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-laundry');
  
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*#/, "");
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full h-[80vh] min-h-[500px] flex items-center justify-center text-center pt-16">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="max-w-3xl mx-auto space-y-4 text-primary-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <h1 className="text-4xl font-headline tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Pristine Clothes, Unmatched Convenience.
          </h1>
          <p className="max-w-[700px] mx-auto text-lg md:text-xl text-primary-foreground/90">
            Experience the future of dry cleaning. Premium care for your garments, delivered right to your door.
          </p>
          <div className="flex justify-center">
            <Button size="lg" asChild>
              <Link href="#schedule" onClick={handleScroll}>
                Schedule a Pickup
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
