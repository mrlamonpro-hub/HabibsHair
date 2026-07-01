import React from "react";
import { motion } from "framer-motion";
import { Star, Users, Award, Shield, CheckCircle, Diamond, ShieldCheck, HeartHandshake } from "lucide-react";

const features = [
  { icon: Star, title: "5.0 Star Rating", desc: "Top-rated salon in Greater Noida West" },
  { icon: Users, title: "191+ Happy Customers", desc: "A growing community of satisfied clients" },
  { icon: Award, title: "Professional Experts", desc: "Highly trained and experienced stylists" },
  { icon: Diamond, title: "Premium Products", desc: "Only the finest international brands" },
  { icon: Shield, title: "Hygienic Environment", desc: "Immaculate cleanliness standards" },
  { icon: HeartHandshake, title: "Affordable Luxury", desc: "Premium services at accessible prices" },
  { icon: CheckCircle, title: "Modern Equipment", desc: "State-of-the-art beauty technology" },
  { icon: ShieldCheck, title: "Excellent Service", desc: "Dedicated to your complete satisfaction" },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden" data-testid="why-choose-us-section">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/3">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="text-primary uppercase tracking-widest text-sm font-semibold">The Habibs Difference</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
              Why Choose <span className="text-gold-gradient">Us</span>
            </h2>
            <p className="text-foreground/70 mb-8 text-lg font-light leading-relaxed">
              We set the gold standard for beauty and grooming in Greater Noida. Our commitment to excellence ensures that every visit leaves you feeling refreshed, beautiful, and confident.
            </p>
            
            <div className="flex gap-8 mb-8">
              <div>
                <div className="text-4xl font-serif text-primary font-bold mb-1">5.0</div>
                <div className="text-sm text-foreground/70 uppercase tracking-wider">Average Rating</div>
              </div>
              <div className="w-[1px] bg-primary/30"></div>
              <div>
                <div className="text-4xl font-serif text-primary font-bold mb-1">191+</div>
                <div className="text-sm text-foreground/70 uppercase tracking-wider">Happy Clients</div>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-primary/5 text-primary">
                      <feature.icon size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-foreground/60 text-sm font-light leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
