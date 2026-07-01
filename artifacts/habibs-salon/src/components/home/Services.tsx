import React from "react";
import { motion } from "framer-motion";
import { Scissors, Palette, Sparkles, Heart, Droplets, Flower, Star, User, Gem } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  { icon: Scissors, title: "Hair Cutting & Styling", desc: "Precision cuts and contemporary styling tailored to your face shape." },
  { icon: Palette, title: "Hair Coloring", desc: "From subtle balayage to bold fashion colors using premium products." },
  { icon: Sparkles, title: "Hair Spa & Treatments", desc: "Deep conditioning and restorative treatments for healthy hair." },
  { icon: Heart, title: "Bridal Makeup", desc: "Flawless, long-lasting bridal makeup for your special day." },
  { icon: Flower, title: "Facial & Skin Care", desc: "Rejuvenating facials customized for your unique skin type." },
  { icon: Droplets, title: "Manicure & Pedicure", desc: "Luxurious nail care and relaxing hand/foot treatments." },
  { icon: Star, title: "Hair Smoothening & Rebonding", desc: "Silky, straight, and frizz-free hair transformations." },
  { icon: User, title: "Beard Grooming", desc: "Expert beard shaping, trimming, and styling for men." },
  { icon: Gem, title: "Beauty Packages", desc: "Curated combinations of our most popular salon services." },
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-black/40" data-testid="services-section">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary uppercase tracking-widest text-sm font-semibold">Our Expertise</span>
            <div className="h-[1px] w-12 bg-primary"></div>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            Signature <span className="text-gold-gradient">Services</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg font-light">
            Indulge in our comprehensive range of premium hair and beauty treatments, designed to enhance your natural elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass-panel border-primary/20 hover:border-primary/50 transition-all duration-300 h-full group bg-transparent">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-foreground/70 font-light text-sm">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
