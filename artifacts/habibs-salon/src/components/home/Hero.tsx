import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/60 bg-gradient-to-t from-background via-background/40 to-transparent z-10"></div>
        <img 
          src="/hero.png" 
          alt="Luxury salon interior with gold accents" 
          className="w-full h-full object-cover object-center animate-in fade-in zoom-in duration-1000"
        />
      </div>

      <div className="container relative z-20 px-4 md:px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 rounded-full border border-primary/30 bg-white/5 backdrop-blur-sm text-primary text-xs md:text-sm tracking-[0.2em] uppercase mb-6 font-medium">
            Premium Beauty Destination
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 drop-shadow-lg">
            Experience <span className="text-gold-gradient">Luxury Hair & Beauty</span> Services
          </h1>
          <p className="font-tagline text-xl md:text-2xl text-foreground/80 mb-10 max-w-2xl mx-auto italic">
            Professional Hair Styling, Beauty Treatments & Premium Salon Experience in Greater Noida West.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-base h-14 px-8 tracking-wider">
              <a href="#booking">BOOK APPOINTMENT</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-primary/50 text-foreground hover:bg-primary/10 hover:text-primary text-base h-14 px-8 tracking-wider bg-black/20 backdrop-blur-sm">
              <a href="tel:+919217769009">
                <Phone className="mr-2 h-5 w-5 text-primary" />
                CALL NOW: +91 9217769009
              </a>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent"></div>
      </motion.div>
    </section>
  );
}
