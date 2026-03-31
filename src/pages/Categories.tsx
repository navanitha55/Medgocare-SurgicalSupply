import { useState } from "react";
import { MessageCircle, ShieldCheck, Syringe, Wind, Droplets, Scissors, Package, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollAnimator from "@/components/ScrollAnimator";

const categoryData = [
  {
    name: "Surgical Gloves",
    icon: ShieldCheck,
    banner: "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=1200&h=400&fit=crop",
    desc: "Comprehensive range of latex, nitrile, and vinyl gloves for every medical procedure.",
    products: [
      { name: "Latex Powdered Gloves", desc: "Economy surgical gloves for general use" },
      { name: "Latex Powder-Free Gloves", desc: "Reduced allergen risk, all sizes" },
      { name: "Nitrile Exam Gloves", desc: "Chemical resistant, textured fingertips" },
      { name: "Sterile Surgical Gloves", desc: "Individually paired, gamma sterilized" },
    ],
  },
  {
    name: "Syringes",
    icon: Syringe,
    banner: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=1200&h=400&fit=crop",
    desc: "Disposable syringes in all sizes with precise volume markings and smooth plunger action.",
    products: [
      { name: "2ml Syringe", desc: "Luer slip, sterile packed" },
      { name: "5ml Syringe", desc: "Clear barrel, fine graduations" },
      { name: "10ml Syringe", desc: "Ideal for IV injections" },
      { name: "50ml Syringe", desc: "Catheter tip for feeding/irrigation" },
    ],
  },
  {
    name: "Face Masks",
    icon: Wind,
    banner: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=1200&h=400&fit=crop",
    desc: "Medical-grade face masks with high bacterial filtration efficiency.",
    products: [
      { name: "3-Ply Surgical Mask", desc: "BFE > 98%, elastic ear loops" },
      { name: "N95 Respirator", desc: "NIOSH certified, 95% filtration" },
      { name: "Tie-Back Surgical Mask", desc: "Secure fit for long procedures" },
      { name: "Anti-Fog Surgical Mask", desc: "Foam strip for eyewear users" },
    ],
  },
  {
    name: "IV Sets",
    icon: Droplets,
    banner: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=1200&h=400&fit=crop",
    desc: "Sterile IV infusion sets and cannulas for safe fluid administration.",
    products: [
      { name: "IV Infusion Set", desc: "150cm tubing, roller clamp" },
      { name: "Blood Transfusion Set", desc: "170μ filter, Y-connector" },
      { name: "IV Cannula 20G", desc: "FEP catheter, injection port" },
      { name: "Extension Tube", desc: "10cm, luer lock connectors" },
    ],
  },
  {
    name: "Surgical Instruments",
    icon: Scissors,
    banner: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1200&h=400&fit=crop",
    desc: "Premium stainless-steel instruments designed for precision and durability.",
    products: [
      { name: "Surgical Scissors", desc: "Sharp/blunt, straight & curved" },
      { name: "Needle Holder", desc: "Tungsten carbide insert jaws" },
      { name: "Tissue Forceps", desc: "Toothed & non-toothed options" },
      { name: "Retractors", desc: "Self-retaining and hand-held" },
    ],
  },
  {
    name: "Hospital Consumables",
    icon: Package,
    banner: "https://images.unsplash.com/photo-1583947582886-f40ec95dd752?w=1200&h=400&fit=crop",
    desc: "Essential consumables including gauze, bandages, cotton, and wound care products.",
    products: [
      { name: "Cotton Bandage Rolls", desc: "Absorbent, for wound dressing" },
      { name: "Gauze Pads", desc: "Sterile, non-woven, 4x4 inch" },
      { name: "Surgical Tape", desc: "Micropore, hypoallergenic" },
      { name: "Absorbent Cotton", desc: "Medical grade, 500g rolls" },
    ],
  },
];

const whatsappUrl = (name: string) =>
  `https://wa.me/919894260456?text=Hi%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(name)}`;

const Categories = () => {
  const [activeCat, setActiveCat] = useState(0);
  const cat = categoryData[activeCat];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Banner */}
        <div className="relative h-56 lg:h-72 overflow-hidden">
          <img src={cat.banner} alt={cat.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-medical-dark/90 to-medical-dark/40" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10 container mx-auto">
            <ScrollAnimator variant="fadeUp">
              <h1 className="font-display text-3xl lg:text-4xl font-bold text-primary-foreground">{cat.name}</h1>
              <p className="text-primary-foreground/70 mt-2 max-w-lg">{cat.desc}</p>
            </ScrollAnimator>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <div className="lg:flex gap-8">
            {/* Category sidebar */}
            <aside className="lg:w-64 shrink-0 mb-6 lg:mb-0">
              <div className="bg-card rounded-xl border border-border p-4 sticky top-24">
                <h3 className="font-display font-semibold text-foreground mb-3 px-2">Categories</h3>
                <div className="space-y-1">
                  {categoryData.map((c, i) => (
                    <button
                      key={c.name}
                      onClick={() => setActiveCat(i)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                        activeCat === i
                          ? "bg-primary text-primary-foreground font-medium"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <c.icon className="w-4 h-4" />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Products grid */}
            <div className="flex-1">
              <div className="grid sm:grid-cols-2 gap-5">
                {cat.products.map((p, i) => (
                  <motion.div
                    key={`${cat.name}-${p.name}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                    className="bg-card rounded-xl border border-border p-6 hover:shadow-lg hover:border-primary/30 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                      <cat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground">{p.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1 mb-4">{p.desc}</p>
                    <a
                      href={whatsappUrl(p.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                      Enquire Now <ArrowRight className="w-4 h-4" />
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Categories;
