import Navigation from "@/components/navigation";
import ServicesSection from "@/components/services-section";
import Footer from "@/components/footer";

export default function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-24">
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
}