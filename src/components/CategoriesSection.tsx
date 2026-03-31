import { Stethoscope, Scissors, Baby, Brain, Heart, Eye, Ear, ShieldCheck, Package, Syringe, Activity, Bone } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  { name: "General Surgery", icon: Scissors, color: "from-primary/20 to-accent/10" },
  { name: "Orthopedic", icon: Bone, color: "from-accent/20 to-primary/10" },
  { name: "Cardiology", icon: Heart, color: "from-[hsl(350,70%,55%)]/15 to-primary/10" },
  { name: "Neurology", icon: Brain, color: "from-[hsl(270,60%,55%)]/15 to-accent/10" },
  { name: "Ophthalmology", icon: Eye, color: "from-primary/15 to-[hsl(168,76%,42%)]/15" },
  { name: "Gynecology", icon: Baby, color: "from-[hsl(330,65%,55%)]/15 to-primary/10" },
  { name: "ENT", icon: Ear, color: "from-accent/15 to-primary/10" },
  { name: "Urology", icon: Stethoscope, color: "from-primary/15 to-accent/15" },
  { name: "Patient Care", icon: ShieldCheck, color: "from-[hsl(142,70%,45%)]/15 to-primary/10" },
  { name: "Basic Safety", icon: Package, color: "from-[hsl(40,80%,55%)]/15 to-accent/10" },
  { name: "Transplant Kits", icon: Activity, color: "from-primary/20 to-[hsl(350,70%,55%)]/10" },
  { name: "Scope Surgery", icon: Syringe, color: "from-accent/20 to-primary/15" },
];

const CategoriesSection = () => (
  <section id="categories" className="py-20 lg:py-28 relative">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-14">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">Specialties</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Product Categories</h2>
        <p className="text-muted-foreground mt-3 max-w-md mx-auto">Surgical disposable drapes & kits for every medical specialty.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5 max-w-5xl mx-auto">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -8, scale: 1.04 }}
            className={`group glass-card rounded-3xl p-5 lg:p-6 text-center cursor-pointer bg-gradient-to-br ${cat.color} hover:shadow-xl hover:shadow-[hsl(var(--glass-shadow))] transition-all duration-300`}
          >
            <motion.div
              className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors"
              whileHover={{ rotate: 10, scale: 1.1 }}
            >
              <cat.icon className="w-7 h-7 text-primary" />
            </motion.div>
            <h3 className="font-display font-semibold text-foreground text-sm">{cat.name}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CategoriesSection;
