import { CalendarClock, Package, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    icon: CalendarClock,
    title: "1. Schedule Your Pickup",
    description: "Choose your items and select a convenient time slot. We'll handle the rest.",
  },
  {
    icon: Package,
    title: "2. We Clean Your Clothes",
    description: "Our experts use premium, eco-friendly methods to ensure your garments are pristine.",
  },
  {
    icon: Sparkles,
    title: "3. We Deliver Freshness",
    description: "Your clean, fresh clothes are delivered back to your door, ready to wear.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary/50 border-y">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">How It Works</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Effortless garment care in three simple steps.
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-3 lg:max-w-5xl">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <CardTitle>{step.title}</CardTitle>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                 <div className="absolute top-1/2 left-full w-1/4 h-px bg-border hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
