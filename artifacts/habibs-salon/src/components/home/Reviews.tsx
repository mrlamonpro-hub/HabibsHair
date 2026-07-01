import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const reviews = [
  {
    name: "Priya Sharma",
    service: "Bridal Makeup",
    text: "Absolutely stunning work for my wedding! The team made me feel like an absolute queen. The makeup was flawless and lasted all night. Highly recommend their bridal services.",
  },
  {
    name: "Neha Gupta",
    service: "Hair Coloring",
    text: "I was nervous about coloring my hair for the first time, but the stylist understood exactly what I wanted. The balayage looks so natural and the products used were clearly top-tier.",
  },
  {
    name: "Rahul Verma",
    service: "Beard Grooming & Haircut",
    text: "Best men's grooming in Greater Noida. The attention to detail is unmatched, and the ambiance is incredibly relaxing. It's my go-to place now.",
  },
  {
    name: "Anjali Desai",
    service: "Facial & Spa",
    text: "The facial treatment was so rejuvenating! The aesthetician was very knowledgeable about my skin type. I left with a glowing face and felt so relaxed.",
  },
  {
    name: "Ritu Singh",
    service: "Hair Smoothening",
    text: "My frizzy hair has never looked so silky and manageable. The staff is highly professional and the salon's hygiene standards are exceptional.",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden" data-testid="reviews-section">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary uppercase tracking-widest text-sm font-semibold">Testimonials</span>
            <div className="h-[1px] w-12 bg-primary"></div>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            Client <span className="text-gold-gradient">Experiences</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex text-primary">
              {"★★★★★".split("").map((star, i) => <span key={i} className="text-2xl">{star}</span>)}
            </div>
            <span className="text-xl font-medium ml-2">5.0</span>
          </div>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg font-light">
            Based on 191+ reviews from our wonderful clients.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {reviews.map((review, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="glass-panel border-primary/20 h-full bg-transparent">
                      <CardContent className="p-6 md:p-8 flex flex-col h-full">
                        <div className="flex text-primary mb-4 text-sm">
                          {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
                        </div>
                        <p className="text-foreground/80 font-light italic mb-6 flex-grow">
                          "{review.text}"
                        </p>
                        <div>
                          <h4 className="font-serif font-semibold text-lg">{review.name}</h4>
                          <p className="text-primary text-sm">{review.service}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-8 gap-4">
              <CarouselPrevious className="static translate-y-0 translate-x-0 bg-transparent border-primary/50 text-primary hover:bg-primary/20" />
              <CarouselNext className="static translate-y-0 translate-x-0 bg-transparent border-primary/50 text-primary hover:bg-primary/20" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
