import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";

export default function SiteGallery() {
  const sitePhotos = [
    {
      src: "/attached_assets/site_images/site-photo-1.jpeg",
      alt: "RAC manufacturing facility and construction site"
    },
    {
      src: "/attached_assets/site_images/site-photo-2.jpeg",
      alt: "RAC concrete products manufacturing process"
    },
    {
      src: "/attached_assets/site_images/site-photo-3.jpeg",
      alt: "RAC quality control and production facility"
    },
    {
      src: "/attached_assets/site_images/site-photo-4.jpeg",
      alt: "RAC construction site operations"
    },
    {
      src: "/attached_assets/site_images/site-photo-5.jpeg",
      alt: "RAC finished concrete products and infrastructure"
    }
  ];

  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-accent/10 text-accent border-accent/20" data-testid="badge-gallery-intro">
            <Camera className="w-4 h-4 inline mr-2" />
            Our Work in Action
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-gallery-title">
            See Our Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto" data-testid="text-gallery-subtitle">
            Real photos from our manufacturing facility and construction sites showcasing our commitment to quality and excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sitePhotos.map((photo, index) => (
            <Card 
              key={index} 
              className="overflow-hidden border border-border hover:shadow-2xl transition-all duration-500 group cursor-pointer"
              data-testid={`card-gallery-photo-${index + 1}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  data-testid={`img-gallery-photo-${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <Badge className="bg-accent text-accent-foreground">
                      Project {index + 1}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-12 bg-gradient-to-r from-primary to-primary/80 text-white border-0">
          <div className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-3" data-testid="text-gallery-cta-title">
              Want to See More?
            </h3>
            <p className="text-white/90 text-lg" data-testid="text-gallery-cta-description">
              Visit our site or contact us to learn more about our manufacturing process and completed projects
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
