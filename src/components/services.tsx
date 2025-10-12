import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">Our Services</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer a complete range of services to keep you looking your best, with the highest standards of quality and care.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          {services.map((service) => (
            <div key={service.name} className="animate-in fade-in slide-in-from-bottom-5 duration-500">
              <Card className="group h-full transition-all hover:shadow-lg hover:-translate-y-1">
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full transition-colors group-hover:bg-primary/20">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="grid gap-1">
                    <CardTitle className="text-xl font-headline">{service.name}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
