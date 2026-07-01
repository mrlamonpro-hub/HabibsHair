import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden" data-testid="contact-section">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          <div className="w-full lg:w-1/3">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="text-primary uppercase tracking-widest text-sm font-semibold">Visit Us</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8">
              Get in <span className="text-gold-gradient">Touch</span>
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-lg">Address</h4>
                  <p className="text-foreground/70 font-light leading-relaxed">
                    EXOTICA DREAMVILLE ARCADE, First Floor, Gaur City, Greater Noida West, Taj Highway, Above SBI, Sector 16C, Uttar Pradesh 201318, India
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-lg">Phone</h4>
                  <a href="tel:+919217769009" className="text-foreground/70 hover:text-primary transition-colors font-light">
                    +91 9217769009
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1 text-lg">Hours</h4>
                  <p className="text-foreground/70 font-light">Mon - Sun: 10:00 AM - 8:30 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <a 
                href="https://wa.me/919217769009" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-md hover:bg-[#20b958] transition-colors font-medium flex-1"
              >
                <SiWhatsapp size={20} />
                WhatsApp
              </a>
              <a 
                href="tel:+919217769009" 
                className="flex items-center justify-center gap-2 border border-primary/50 text-foreground px-6 py-3 rounded-md hover:bg-primary/10 transition-colors font-medium flex-1"
              >
                <Phone size={20} className="text-primary" />
                Call Us
              </a>
            </div>
          </div>

          <div className="w-full lg:w-2/3 h-[400px] lg:h-auto min-h-[400px] glass-panel rounded-xl overflow-hidden border border-primary/30 p-1">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.7197022292634!2d77.4265431!3d28.5781845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce516e9bcffff%3A0xc3b53f65e2365a6a!2sEXOTICA%20DREAMVILLE%20ARCADE!5e0!3m2!1sen!2sin!4v1709664536783!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '0.5rem' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Habibs Salon Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
