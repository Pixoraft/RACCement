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
import heroImage1 from "@assets/stock_images/modern_construction__bc790d9d.jpg";
import heroImage2 from "@assets/stock_images/modern_construction__d07fa52e.jpg";
import heroImage3 from "@assets/stock_images/modern_construction__d08d8885.jpg";
import heroImage4 from "@assets/stock_images/modern_construction__5b9c4702.jpg";
import heroImage5 from "@assets/stock_images/modern_construction__6e4ebac5.jpg";

export default function HeroSection() {
  const [, setLocation] = useLocation();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);

  const images = [heroImage1, heroImage2, heroImage3, heroImage4, heroImage5];

  const contentVariations = [
    {
      title: "Setting The Standard In",
      highlight: "Concrete Excellence",
      description: "Rajiv Aggarwal & Co. - With over 35 years of unwavering commitment to quality, craftsmanship, and client satisfaction, we transform ideas into remarkable structures using cutting-edge German technology."
    },
    {
      title: "Engineering Tomorrow's",
      highlight: "Infrastructure Today",
      description: "Leading the industry with innovative concrete solutions and state-of-the-art construction techniques that redefine what's possible in modern architecture."
    },
    {
      title: "Building Dreams With",
      highlight: "Precision & Excellence",
      description: "Every project represents our dedication to superior quality and technological advancement, creating structures that stand the test of time."
    },
    {
      title: "Pioneering Advanced",
      highlight: "Construction Solutions",
      description: "From concept to completion, we deliver exceptional results through German engineering excellence and decades of industry expertise."
    },
    {
      title: "Crafting Structures That",
      highlight: "Define The Future",
      description: "Where innovation meets tradition - creating architectural marvels with uncompromising quality and cutting-edge technology."
    }
  ];

  const currentContent = contentVariations[current - 1] || contentVariations[0];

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
      if (!isAutoplayPaused) {
        carouselApi.scrollNext();
      }
    }, 4000); // Auto advance every 4 seconds

    return () => clearInterval(autoplay);
  }, [carouselApi, isAutoplayPaused]);

  const navigateToContact = () => {
    setLocation("/contact");
  };

  return (
    <section id="home" className="relative pt-16 pb-8 sm:pb-12 lg:pb-16 min-h-screen flex items-center overflow-hidden">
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
      <div className="container mx-auto px-4 sm:px-6 relative z-20">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="animate-fade-in lg:col-span-2">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-2xl content-fade-scale flex flex-col lg:flex-row gap-6 sm:gap-8 justify-between">
              
              {/* Right Image Section - Shows FIRST on Mobile */}
              <div className="lg:w-1/2 flex items-center order-1 lg:order-2">
                <div className="relative w-full">
                  <img
                    src={images[current - 1] || images[0]}
                    alt={`Construction showcase ${current}`}
                    data-testid={`img-hero-right-${current}`}
                    className="rounded-xl sm:rounded-2xl shadow-lg w-full h-48 sm:h-64 lg:h-96 object-cover transition-all duration-700 ease-in-out"
                    key={`right-image-${current}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl sm:rounded-2xl"></div>
                  
                  {/* Premium overlay with slide number */}
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg sm:rounded-xl p-2.5 sm:p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-semibold text-foreground">
                          Project Showcase
                        </span>
                        <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 sm:py-1 rounded-full">
                          {current} / {count}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Left Content Section - Shows SECOND on Mobile */}
              <div className="flex-1 lg:w-1/2 order-2 lg:order-1">
                <div className="flex items-center mb-4 sm:mb-6">
                  <Badge className="iso-badge px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold bg-accent/90 text-accent-foreground border-0" data-testid="badge-iso-certified">
                    ISO 9001:2015 & 14001:2015 Certified
                  </Badge>
                </div>
                <div className="flex-1">
                  <h1 
                    className="text-xl sm:text-2xl lg:text-4xl xl:text-5xl font-serif font-bold text-foreground mb-3 sm:mb-4 lg:mb-6 leading-tight transition-all duration-700 ease-in-out" 
                    data-testid="text-hero-title"
                    key={`title-${current}`}
                  >
                    <span>
                      {currentContent.title}{" "}
                      <span className="text-accent italic">{currentContent.highlight}</span>
                    </span>
                  </h1>
                  <p 
                    className="text-xs sm:text-sm lg:text-base xl:text-lg text-muted-foreground mb-4 sm:mb-6 lg:mb-8 leading-relaxed transition-all duration-700 ease-in-out" 
                    data-testid="text-hero-description"
                    key={`description-${current}`}
                  >
                    {currentContent.description}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6 lg:mb-8">
                  <Button
                    onClick={navigateToContact}
                    data-testid="button-get-quote"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 px-4 sm:px-6 lg:px-8 h-10 sm:h-11 lg:h-12 text-xs sm:text-sm lg:text-base shadow-lg w-full sm:w-auto"
                  >
                    <Phone className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5" />
                    Get Quote Now
                  </Button>
                  <Button
                    variant="outline"
                    data-testid="button-watch-story"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-4 sm:px-6 lg:px-8 h-10 sm:h-11 lg:h-12 text-xs sm:text-sm lg:text-base w-full sm:w-auto"
                  >
                    <Play className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5" />
                    Watch Our Story
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4 pt-4 sm:pt-5 lg:pt-8 border-t border-border">
                  <div className="text-center" data-testid="stat-experience">
                    <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-accent">35+</div>
                    <div className="text-muted-foreground text-[10px] sm:text-xs lg:text-sm">Years Experience</div>
                  </div>
                  <div className="text-center" data-testid="stat-quality">
                    <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-accent">100%</div>
                    <div className="text-muted-foreground text-[10px] sm:text-xs lg:text-sm">Quality Assured</div>
                  </div>
                  <div className="text-center" data-testid="stat-support">
                    <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-accent">ISO</div>
                    <div className="text-muted-foreground text-[10px] sm:text-xs lg:text-sm">Certified</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Centered Bottom Navigation Dots */}
      <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 z-30" data-testid="carousel-dots">
        <div className="flex space-x-2 sm:space-x-3">
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-500 border-2 ${
                index + 1 === current 
                  ? 'bg-accent border-accent scale-125 shadow-lg' 
                  : 'bg-white/30 border-white/50 hover:bg-white/60 hover:border-white/80 hover:scale-110'
              }`}
              onClick={() => {
                carouselApi?.scrollTo(index);
                setIsAutoplayPaused(true);
                setTimeout(() => setIsAutoplayPaused(false), 8000); // Resume autoplay after 8 seconds
              }}
              onMouseEnter={() => setIsAutoplayPaused(true)}
              onMouseLeave={() => setIsAutoplayPaused(false)}
              data-testid={`carousel-dot-${index}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
