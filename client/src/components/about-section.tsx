import { Card, CardContent } from "@/components/ui/card";
import { History, Handshake, Eye, Target } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-about-title">
            About RAC
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-about-subtitle">
            Rajiv Aggarwal & Co. stands as a testament to quality, innovation, and trust in the construction industry
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Experienced construction team working"
              data-testid="img-about-team"
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          
          <div className="space-y-8">
            <Card className="border border-border">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <History className="text-primary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground" data-testid="text-legacy-title">
                    Our Legacy
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-legacy-description">
                  With over 35 years of unwavering commitment to quality, craftsmanship, and client satisfaction, we have built a reputation that stands the test of time. We transform ideas into remarkable structures, shaping a better future for generations.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Handshake className="text-accent w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground" data-testid="text-promise-title">
                    Our Promise
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-promise-description">
                  We build your dreams into reality for the long haul, ensuring every project meets the highest standards of excellence. From conception to completion, we're your trusted partner in construction.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-white border-0">
            <CardContent className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                  <Eye className="text-white w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold" data-testid="text-vision-title">Vision</h3>
              </div>
              <p className="text-xl leading-relaxed text-blue-100" data-testid="text-vision-description">
                To become a leading provider of innovative, sustainable, and aesthetically superior bricks, blocks & pavers solutions that transform outdoor spaces.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent to-orange-400 text-accent-foreground border-0">
            <CardContent className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-black/10 rounded-xl flex items-center justify-center">
                  <Target className="text-accent-foreground w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold" data-testid="text-mission-title">Mission</h3>
              </div>
              <p className="text-xl leading-relaxed text-orange-900" data-testid="text-mission-description">
                We are committed to producing high-quality, eco-friendly bricks, blocks & pavers designed to enhance outdoor living while delivering exceptional customer service.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
