import { BadgeCheck, Boxes, Truck, Shield, Award, Microscope } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  { icon: BadgeCheck, title: "MDR 2017 Certified", desc: "Class 5 license — one of only 10 in South India.", gradient: "from-primary/15 to-accent/10" },
  { icon: Microscope, title: "In-House QC", desc: "Dedicated quality control & sterilization units.", gradient: "from-accent/15 to-primary/10" },
  { icon: Boxes, title: "Bulk Availability", desc: "Large quantities always in stock for hospitals.", gradient: "from-primary/10 to-secondary" },
  { icon: Truck, title: "Pan-India Delivery", desc: "Fast, reliable shipping across the country.", gradient: "from-[hsl(168,76%,42%)]/15 to-primary/10" },
  { icon: Shield, title: "13+ Years Trust", desc: "Proven track record serving healthcare leaders.", gradient: "from-primary/15 to-[hsl(45,90%,55%)]/10" },
  { icon: Award, title: "Clean Room Facility", desc: "State-of-the-art manufacturing infrastructure.", gradient: "from-accent/10 to-primary/15" },
];

const WhyChooseUs = () => (
  <section className="py-20 lg:py-28 relative overflow-hidden">
    <motion.div
      className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 8, repeat: Infinity }}
    />

    <div className="container mx-auto px-4 lg:px-8 relative">
      <div className="text-center mb-14">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Promise</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Why Choose Us</h2>
        <p className="text-muted-foreground mt-3 max-w-md mx-auto">Backed by infrastructure, certification, and commitment to excellence.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className={`glass-card bg-gradient-to-br ${r.gradient} text-center p-6 lg:p-8 rounded-3xl hover:shadow-xl hover:shadow-[hsl(var(--glass-shadow))] transition-all duration-300`}
          >
            <motion.div
              className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4"
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <r.icon className="w-7 h-7 text-primary" />
            </motion.div>
            <h3 className="font-display font-semibold text-foreground mb-2">{r.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
