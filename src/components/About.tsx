import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-subtitle mb-6"
          >
            Welcome to Tredi Interiors
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title mb-8"
          >
            The Finest in Italian Design
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-foreground/70 text-lg leading-relaxed"
          >
            <p>
              At <strong className="text-foreground">Tredi Interiors</strong>, we bring the finest in{" "}
              <strong className="text-foreground">Italian kitchen, bath, and living design</strong> to
              California. With showrooms in Rancho Mirage and Santa Clara, we specialize in modern
              European cabinetry, custom wardrobes, and luxury bathroom solutions—crafted by the most
              respected Italian brands.
            </p>
            <p>
              Our mission is simple: to transform homes with timeless design, innovative functionality,
              and the unmistakable elegance of <strong className="text-foreground">Made in Italy</strong>.
              From contemporary kitchens by Arrital to refined bathroom collections by IdeaGroup and
              bespoke living spaces, every project is curated to reflect your lifestyle while meeting
              the highest standards of quality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 flex flex-wrap justify-center gap-12"
          >
            {[
              { number: "25+", label: "Years Experience" },
              { number: "500+", label: "Projects Completed" },
              { number: "2", label: "Showrooms" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl md:text-5xl text-primary mb-2">{stat.number}</p>
                <p className="text-sm tracking-wider uppercase text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
