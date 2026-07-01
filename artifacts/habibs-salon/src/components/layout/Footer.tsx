import React from "react";
import { SiInstagram, SiFacebook, SiX, SiYoutube } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-black pt-16 pb-8 border-t border-primary/20" data-testid="footer">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="inline-block mb-6">
              <span className="font-serif text-3xl font-bold tracking-wider text-gold-gradient">
                HABIBS
              </span>
            </a>
            <p className="text-foreground/60 font-light text-sm leading-relaxed mb-6">
              A premium luxury destination for exquisite hair styling, makeup, and beauty treatments in Greater Noida West.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <SiInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <SiFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <SiX size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary hover:text-black hover:border-primary transition-all">
                <SiYoutube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-foreground/60 hover:text-primary transition-colors text-sm font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              {['Hair Styling', 'Hair Coloring', 'Bridal Makeup', 'Facials & Skincare', 'Spa Treatments', 'Manicure & Pedicure'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-foreground/60 hover:text-primary transition-colors text-sm font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white">Contact Info</h4>
            <ul className="space-y-4 text-sm font-light text-foreground/60">
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">📍</span>
                <span>EXOTICA DREAMVILLE ARCADE, 1st Floor, Gaur City, Sector 16C, Greater Noida West</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">📞</span>
                <a href="tel:+919217769009" className="hover:text-primary transition-colors">+91 9217769009</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">✉️</span>
                <a href="mailto:info@habibssalon.com" className="hover:text-primary transition-colors">info@habibssalon.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/40 text-sm font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} Habibs Hair & Beauty Salon. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm font-light text-foreground/40">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
