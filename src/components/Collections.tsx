import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import bathroomImage from "@/assets/bathroom.jpg";
import bedroomImage from "@/assets/bedroom.jpg";
import livingImage from "@/assets/living.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";

const collections = [
  {
    title: "European Kitchens",
    description: "Contemporary Italian kitchen designs with innovative functionality and timeless elegance.",
    image: heroKitchen,
    href: "#kitchen",
  },
  {
    title: "Luxury Bathrooms",
    description: "Refined bathroom collections featuring modern Italian design and premium materials.",
    image: bathroomImage,
    href: "#bathrooms",
  },
  {
    title: "Bedrooms & Closets",
    description: "Bespoke wardrobes and bedroom solutions tailored to your lifestyle.",
    image: bedroomImage,
    href: "#bedroom",
  },
  {
    title: "Living Spaces",
    description: "Modern wall units and living room furniture that define contemporary elegance.",
    image: livingImage,
    href: "#wall-units",
  },
];

export const Collections = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="collections" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle mb-4">Our Collections</p>
          <h2 className="section-title">Discover Excellence</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <motion.a
              key={collection.title}
              href={collection.href}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative h-[400px] md:h-[500px] overflow-hidden card-hover"
            >
              <img
                src={collection.image}
                alt={collection.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-3">
                    {collection.title}
                  </h3>
                  <p className="text-foreground/70 mb-4 max-w-sm">{collection.description}</p>
                  <div className="flex items-center gap-2 text-primary group-hover:gap-4 transition-all">
                    <span className="text-sm tracking-wider uppercase">Discover</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
