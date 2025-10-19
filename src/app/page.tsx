import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Services } from "@/components/services";
import { Pricing } from "@/components/pricing";
import { SchedulePickup } from "@/components/schedule-pickup";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Services />
        <Pricing />
        <SchedulePickup />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
