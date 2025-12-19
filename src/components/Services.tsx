import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Ruler, Truck, Wrench } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Design Consultation",
    description: "Expert guidance to bring your vision to life with personalized design solutions.",
  },
  {
    icon: Ruler,
    title: "Custom Planning",
    description: "Detailed space planning and 3D visualization for perfect execution.",
  },
  {
    icon: Truck,
    title: "Direct Import",
    description: "Authentic Italian products imported directly from premium manufacturers.",
  },
  {
    icon: Wrench,
    title: "Installation",
    description: "Professional installation by certified craftsmen ensuring flawless results.",
  },
];

export const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="services" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle mb-4">Our Services</p>
          <h2 className="section-title">Your Design Journey</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group text-center p-8 bg-card/50 backdrop-blur-sm hover:bg-card transition-all duration-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 border border-primary/30 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all duration-500">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
