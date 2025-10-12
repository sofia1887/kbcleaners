import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Contact() {
  return (
    <section id="contact" className="border-t">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">Get in Touch</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're here to help. Visit us, give us a call, or send an email.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Our Location</h3>
                <p className="text-muted-foreground">123 Clean Street, Freshville, ST 45678</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="bg-primary/10 p-3 rounded-full">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Call Us</h3>
                <a href="tel:+11234567890" className="text-muted-foreground hover:text-primary transition-colors">(123) 456-7890</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="bg-primary/10 p-3 rounded-full">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Email Us</h3>
                <a href="mailto:contact@kbclean.com" className="text-muted-foreground hover:text-primary transition-colors">contact@kbclean.com</a>
              </div>
            </div>
          </div>
          <Card className="overflow-hidden shadow-lg">
            <CardContent className="p-0">
              <div className="h-full min-h-[300px] w-full bg-muted flex items-center justify-center p-4">
                <div className="relative w-full h-full bg-background rounded-lg shadow-inner p-4 border flex items-center justify-center">
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10">
                    <MapPin className="h-8 w-8 text-primary mx-auto"/>
                    <p className="font-bold text-primary">KB Clean</p>
                    <p className="text-xs text-muted-foreground">123 Clean St.</p>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-lg">
                    <div className="absolute top-[-20%] left-[-20%] w-1/2 h-1/2 bg-accent/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-20%] right-[-20%] w-1/2 h-1/2 bg-primary/10 rounded-full blur-3xl"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
