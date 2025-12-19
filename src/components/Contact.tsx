import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const locations = [
  {
    city: "Rancho Mirage",
    address: "71-780 San Jacinto Drive",
    phone: "(760) 568-0001",
  },
  {
    city: "Santa Clara",
    address: "3005 Democracy Way",
    phone: "(408) 988-1234",
  },
];

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="contact" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle mb-4">Get in Touch</p>
            <h2 className="section-title mb-8">Visit Our Showrooms</h2>
            <p className="text-foreground/70 text-lg mb-12 max-w-md">
              Experience Italian craftsmanship firsthand. Schedule a consultation with our design experts
              to begin your journey.
            </p>

            <div className="space-y-8">
              {locations.map((location) => (
                <div key={location.city} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-1">{location.city}</h4>
                    <p className="text-muted-foreground text-sm">{location.address}</p>
                    <p className="text-muted-foreground text-sm">{location.phone}</p>
                  </div>
                </div>
              ))}

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-foreground mb-1">Hours</h4>
                  <p className="text-muted-foreground text-sm">Mon - Sat: 10:00 AM - 6:00 PM</p>
                  <p className="text-muted-foreground text-sm">Sunday: By Appointment</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background p-8 lg:p-12"
          >
            <h3 className="font-serif text-2xl mb-6 text-foreground">Schedule a Consultation</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Project Interest</label>
                <select className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors">
                  <option value="" className="bg-card">Select an option</option>
                  <option value="kitchen" className="bg-card">Kitchen Design</option>
                  <option value="bathroom" className="bg-card">Bathroom Design</option>
                  <option value="bedroom" className="bg-card">Bedroom & Closets</option>
                  <option value="living" className="bg-card">Living Space</option>
                  <option value="full" className="bg-card">Full Home Design</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border border-border px-4 py-3 text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Request Consultation
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
