import Navigation from "@/components/navigation";
import MachinerySection from "@/components/machinery-section";
import Footer from "@/components/footer";

export default function Machinery() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-24">
        <MachinerySection />
      </main>
      <Footer />
    </div>
  );
}