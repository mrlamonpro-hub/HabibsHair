import React, { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const images = [
  { src: "/gallery-1.png", alt: "Perfect blowout hair" },
  { src: "/gallery-2.png", alt: "Elegant hair coloring balayage" },
  { src: "/gallery-3.png", alt: "Bridal makeup" },
  { src: "/gallery-4.png", alt: "Hair spa treatment" },
  { src: "/gallery-5.png", alt: "Luxury salon interior detail" },
  { src: "/gallery-6.png", alt: "Facial treatment" },
  { src: "/gallery-7.png", alt: "Manicure and pedicure" },
  { src: "/gallery-8.png", alt: "Beard grooming" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-black/40" data-testid="gallery-section">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary uppercase tracking-widest text-sm font-semibold">Portfolio</span>
            <div className="h-[1px] w-12 bg-primary"></div>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            Our <span className="text-gold-gradient">Gallery</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg font-light">
            A glimpse into the stunning transformations and the luxurious environment that awaits you.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {images.map((img, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <motion.div
                  className="relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={() => setSelectedImage(img.src)}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex flex-col justify-end p-4">
                    <div className="w-8 h-8 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center self-end mb-2">
                      <span className="text-primary text-xl leading-none">+</span>
                    </div>
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 bg-transparent border-none overflow-hidden">
                <img src={img.src} alt={img.alt} className="w-full h-auto rounded-lg object-contain" />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
