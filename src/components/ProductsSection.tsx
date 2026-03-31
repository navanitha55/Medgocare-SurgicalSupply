import { MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useMotionValue } from "framer-motion";
import { useRef, useState } from "react";

// 📸 To change a product image: replace the matching file in /public/images/products/
const products = [
  { name: "General Surgery Kits", desc: "High-quality SMS fabric drape kits for general surgical procedures.", img: "/images/products/general-surgery.jpg" },
  { name: "Orthopedic Packs", desc: "Designed to meet the rigorous demands of orthopedic surgeries.", img: "/images/products/orthopedic.jpg" },
  { name: "Cardiology Drapes", desc: "Cardiothoracic disposable packs for cardiovascular procedures.", img: "/images/products/cardiology.jpg" },
  { name: "Neurology Kits", desc: "Precision drapes supporting delicate neurosurgical interventions.", img: "/images/products/neurology.jpg" },
  { name: "Gynecology Kits", desc: "Obstetric surgery kits expertly designed for gynecological procedures.", img: "/images/products/gynecology.jpg" },
  { name: "Urology Drapes", desc: "Specialized drapes and packs for urological procedures.", img: "/images/products/urology.jpg" },
  { name: "ENT Surgery Kits", desc: "Ear, Nose & Throat surgical drapes with optimal coverage.", img: "/images/products/ent.jpg" },
  { name: "Ophthalmology Drapes", desc: "Designed for ophthalmic procedures requiring highest sterility.", img: "/images/products/ophthalmology.jpg" },
  { name: "Transplant Surgery Kit", desc: "High-quality SMS fabric meeting AAMI Level 3 standards.", img: "/images/products/transplant.jpg" },
  { name: "Patient Care Kits", desc: "Essential items for patient care and comfort.", img: "/images/products/patient-care.jpg" },
  { name: "Basic Safety Products", desc: "Essential hospital safety equipment and protective gear.", img: "/images/products/basic-safety.jpg" },
  { name: "Scope Surgery Kit", desc: "Sterile, single-use kit designed for efficient scope setups.", img: "/images/products/scope-surgery.jpg" },
];

const ProductsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 320;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section id="products" className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Range</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Featured Products</h2>
            <p className="text-muted-foreground mt-2 max-w-md">Surgical disposable drapes & kits for every specialty.</p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button onClick={() => scroll("left")} className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:bg-primary/10 transition-colors">
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button onClick={() => scroll("right")} className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:bg-primary/10 transition-colors">
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto px-4 lg:px-[max(2rem,calc((100vw-1400px)/2+2rem))] pb-4 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {products.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -8 }}
            className="flex-shrink-0 w-[280px] sm:w-[300px] glass-card rounded-3xl overflow-hidden group hover:shadow-xl hover:shadow-[hsl(var(--glass-shadow))] transition-all duration-300"
          >
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
            </div>
            <div className="p-5">
              <h3 className="font-display font-semibold text-foreground">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Single WhatsApp CTA */}
      <div className="container mx-auto px-4 lg:px-8 mt-10">
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <a
            href="https://wa.me/919894260456?text=Hi%2C%20I%20want%20to%20enquire%20about%20your%20surgical%20products"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-whatsapp text-whatsapp-foreground px-10 py-4 rounded-2xl text-lg font-bold hover:scale-105 hover:shadow-xl hover:shadow-[hsl(var(--whatsapp))/0.25] transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6" />
            Enquire All Products on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
