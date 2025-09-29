import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, Play } from "lucide-react";
import { useLocation } from "wouter";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useState, useEffect } from "react";
import heroImage1 from "@assets/WhatsApp Image 2025-09-27 at 8.16.49 PM_1759145162964.jpeg";
import heroImage2 from "@assets/WhatsApp Image 2025-09-27 at 8.16.49 PM_1759161602185.jpeg";
import heroImage3 from "@assets/WhatsApp Image 2025-09-27 at 8.16.49 PM_1759167772586.jpeg";

export default function HeroSection() {
  const [, setLocation] = useLocation();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const images = [heroImage1, heroImage2, heroImage3];

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    setCount(carouselApi.scrollSnapList().length);
    setCurrent(carouselApi.selectedScrollSnap() + 1);

    carouselApi.on("select", () => {
      setCurrent(carouselApi.selectedScrollSnap() + 1);
    });

    // Autoplay functionality
    const autoplay = setInterval(() => {
      carouselApi.scrollNext();
    }, 4000); // Auto advance every 4 seconds

    return () => clearInterval(autoplay);
  }, [carouselApi]);

  const navigateToContact = () => {
    setLocation("/contact");
  };

  return (
    <section id="home" className="relative pt-24 pb-16 min-h-screen flex items-center overflow-hidden">
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0">
        <Carousel
          setApi={setCarouselApi}
          className="w-full h-full"
          opts={{
            align: "start",
            loop: true,
          }}
          data-testid="carousel-hero-background"
        >
          <CarouselContent className="h-full">
            {images.map((image, index) => (
              <CarouselItem key={index} className="h-full">
                <div className="relative h-full">
                  <img
                    src={image}
                    alt={`Hero construction background ${index + 1}`}
                    data-testid={`img-hero-background-${index}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Diagonal Cut Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10"></div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl">
              <div className="flex items-center space-x-3 mb-6">
                <Badge className="iso-badge px-4 py-2 text-sm font-semibold bg-accent/90 text-accent-foreground border-0" data-testid="badge-iso-certified">
                  ISO 9001:2015 & ISO 14001:2015 Certified
                </Badge>
              </div>
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-foreground mb-6 leading-tight" data-testid="text-hero-title">
                Setting The Standard In{" "}
                <span className="text-accent italic">Concrete Excellence</span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-description">
                Rajiv Aggarwal & Co. - With over 35 years of unwavering commitment to quality, craftsmanship, and client satisfaction, we transform ideas into remarkable structures using cutting-edge German technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  onClick={navigateToContact}
                  data-testid="button-get-quote"
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 text-base shadow-lg"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Get Quote Now
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  data-testid="button-watch-story"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-base"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Watch Our Story
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div className="text-center" data-testid="stat-experience">
                  <div className="text-3xl font-bold text-accent">35+</div>
                  <div className="text-muted-foreground text-sm">Years Experience</div>
                </div>
                <div className="text-center" data-testid="stat-quality">
                  <div className="text-3xl font-bold text-accent">100%</div>
                  <div className="text-muted-foreground text-sm">Quality Assured</div>
                </div>
                <div className="text-center" data-testid="stat-support">
                  <div className="text-3xl font-bold text-accent">ISO</div>
                  <div className="text-muted-foreground text-sm">Certified</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side for additional content if needed */}
          <div className="animate-fade-in lg:flex lg:justify-end">
            {/* Bullets Navigation */}
            <div className="flex justify-center lg:justify-end space-x-3" data-testid="carousel-dots">
              {Array.from({ length: count }, (_, index) => (
                <button
                  key={index}
                  className={`w-4 h-4 rounded-full transition-all duration-500 border-2 ${
                    index + 1 === current 
                      ? 'bg-accent border-accent scale-125 shadow-lg' 
                      : 'bg-white/30 border-white/50 hover:bg-white/50 hover:border-white/80 hover:scale-110'
                  }`}
                  onClick={() => carouselApi?.scrollTo(index)}
                  data-testid={`carousel-dot-${index}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
