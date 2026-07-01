import React from "react";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden" data-testid="about-section">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image */}
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute -inset-4 border border-primary/20 rounded-lg transform translate-x-4 translate-y-4 -z-10"></div>
            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-lg overflow-hidden glass-panel p-2">
              <img 
                src="/about.png" 
                alt="Professional hair stylist in luxury salon" 
                className="w-full h-full object-cover rounded shadow-2xl"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -right-4 -bottom-4 md:right-8 md:-bottom-8 glass-panel p-6 rounded-lg text-center max-w-[200px] border border-primary/40 shadow-2xl">
              <div className="text-4xl font-serif text-primary font-bold mb-1">5.0</div>
              <div className="flex justify-center gap-1 text-primary mb-2">
                {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <div className="text-xs uppercase tracking-wider text-foreground/80 font-medium">191+ Happy Clients</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="text-primary uppercase tracking-widest text-sm font-semibold">About Us</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Craftsmanship Meets <span className="text-gold-gradient">Opulence</span>
            </h2>
            
            <p className="text-foreground/70 mb-6 text-lg leading-relaxed font-light">
              Located in the heart of Greater Noida West, Habibs Hair & Beauty Salon is a sanctuary of indulgence. We blend international styling techniques with warm Indian hospitality to deliver an unmatched salon experience.
            </p>
            
            <div className="h-[1px] w-full bg-gradient-to-r from-primary/30 to-transparent my-8"></div>
            
            <ul className="space-y-4 mb-8">
              {[
                "Master stylists with years of elite experience",
                "Uncompromising hygiene and sanitation standards",
                "Premium international products for all treatments",
                "State-of-the-art modern beauty equipment"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-primary mt-1">✦</span>
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
            
            <p className="font-tagline text-2xl text-primary/90 italic border-l-2 border-primary/50 pl-4 py-2">
              "Every client deserves to feel like royalty. We don't just transform your look, we elevate your spirit."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
