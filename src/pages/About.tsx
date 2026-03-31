import { Heart, Users, Handshake, Lightbulb, Globe, HeartPulse, ShieldCheck, Stethoscope, Package, Scissors, Activity, Award } from "lucide-react";
import { motion, useMotionValue, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollAnimator from "@/components/ScrollAnimator";
import FloatingElements from "@/components/FloatingElements";

/* Animated counter hook */
const useCounter = (end: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return { count, ref };
};

const CounterCard = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const { count, ref } = useCounter(value);
  return (
    <motion.div
      ref={ref}
      className="glass-card rounded-3xl p-6 text-center bg-gradient-to-br from-primary/10 to-accent/5"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, scale: 1.03 }}
    >
      <div className="font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        {count}{suffix}
      </div>
      <p className="text-sm text-muted-foreground mt-2">{label}</p>
    </motion.div>
  );
};

const disposableProducts = [
  "Surgical Gowns", "Drape Sheets", "Procedure Kits", "Patient Care Kits",
  "Scope Surgery Kits", "Transplant Kits", "Basic Safety Products",
];

const reusableProducts = [
  "Surgical Linen", "Reusable Gowns", "Cotton Drapes", "Instrument Wraps",
  "Theatre Accessories", "Autoclave Pouches",
];

const whyUs = [
  { icon: ShieldCheck, title: "MDR 2017 Class 5 License" },
  { icon: Award, title: "Clean Room Manufacturing" },
  { icon: Activity, title: "In-house Sterilization" },
  { icon: Stethoscope, title: "Quality Assurance Lab" },
  { icon: Package, title: "Pan-India Shipping" },
  { icon: Globe, title: "International Export Ready" },
];

const About = () => (
  <div className="min-h-screen bg-background relative">
    <FloatingElements />
    <Header />
    <main className="relative z-10">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(210,50%,8%)] via-[hsl(199,89%,20%)] to-[hsl(168,76%,30%)]" />
        <motion.div className="absolute top-10 right-[20%] w-80 h-80 rounded-full bg-primary/15 blur-[100px]"
          animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 8, repeat: Infinity }} />
        <motion.div className="absolute bottom-10 left-[10%] w-60 h-60 rounded-full bg-accent/15 blur-[80px]"
          animate={{ y: [0, -20, 0] }} transition={{ duration: 10, repeat: Infinity }} />

        <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollAnimator variant="fadeUp">
              <motion.span className="inline-block glass-card text-primary-foreground text-sm font-semibold px-5 py-2 rounded-full mb-6"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                About MEDGO Care
              </motion.span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">
                India's Trusted{" "}
                <span className="bg-gradient-to-r from-[hsl(45,93%,65%)] to-accent bg-clip-text text-transparent">
                  Surgical Disposables
                </span>{" "}
                Manufacturer
              </h1>
              <p className="text-primary-foreground/80 mt-5 text-lg leading-relaxed max-w-2xl mx-auto">
                With over 13 years of expertise, we are one of the largest manufacturers of surgical disposable drapes in India — MDR 2017 Class 5 certified and trusted by leading hospitals nationwide.
              </p>
            </ScrollAnimator>
          </div>
        </div>
      </section>

      {/* Animated Counters */}
      <section className="py-16 lg:py-20 -mt-8 relative z-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-4xl mx-auto">
            <CounterCard value={13} suffix="+" label="Years Experience" />
            <CounterCard value={500} suffix="+" label="Products" />
            <CounterCard value={2000} suffix="+" label="Happy Clients" />
            <CounterCard value={50} suffix="+" label="Cities Served" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { icon: HeartPulse, title: "Our Mission", text: "To provide genuine, high-quality surgical disposables at competitive prices, ensuring every healthcare professional has access to the tools they need to save lives." },
              { icon: Globe, title: "Our Vision", text: "To become India's most trusted surgical disposables manufacturer, known for quality, reliability, and exceptional standards across every healthcare segment." },
            ].map((item, i) => (
              <ScrollAnimator key={item.title} variant={i === 0 ? "fadeLeft" : "fadeRight"}>
                <motion.div className="glass-card rounded-3xl p-8 h-full bg-gradient-to-br from-primary/5 to-accent/5" whileHover={{ y: -5 }}>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-5">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-3">{item.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </motion.div>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories: Disposable & Reusable */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary via-background to-muted/30 relative overflow-hidden">
        <motion.div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl"
          animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 10, repeat: Infinity }} />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <ScrollAnimator variant="fadeUp">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">What We Manufacture</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Our Product Lines</h2>
            </div>
          </ScrollAnimator>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Disposable */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 bg-gradient-to-br from-primary/10 to-accent/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">Disposable Products</h3>
              </div>
              <ul className="space-y-3">
                {disposableProducts.map((p, i) => (
                  <motion.li key={p} className="flex items-center gap-3 text-muted-foreground"
                    initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}>
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Reusable */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 bg-gradient-to-br from-accent/10 to-primary/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">Reusable Products</h3>
              </div>
              <ul className="space-y-3">
                {reusableProducts.map((p, i) => (
                  <motion.li key={p} className="flex items-center gap-3 text-muted-foreground"
                    initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}>
                    <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Icons */}
      <section className="py-16 lg:py-24 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollAnimator variant="fadeUp">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Strengths</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Why Partner With Us</h2>
            </div>
          </ScrollAnimator>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6 max-w-4xl mx-auto">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="glass-card rounded-3xl p-5 text-center bg-gradient-to-br from-primary/5 to-accent/5"
              >
                <motion.div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3"
                  whileHover={{ rotate: 10, scale: 1.1 }}>
                  <item.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="font-display font-semibold text-foreground text-sm">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-muted/30 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollAnimator variant="fadeUp">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">What Drives Us</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Our Core Values</h2>
            </div>
          </ScrollAnimator>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              { icon: Heart, title: "Quality First", desc: "Every product meets the highest medical standards." },
              { icon: Users, title: "Customer Focus", desc: "Building lasting partnerships with healthcare providers." },
              { icon: Handshake, title: "Integrity", desc: "Transparent pricing and honest business practices." },
              { icon: Lightbulb, title: "Innovation", desc: "Continuously improving manufacturing processes." },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="glass-card rounded-3xl p-6 text-center bg-gradient-to-br from-primary/5 to-accent/5"
              >
                <motion.div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 10 }}>
                  <v.icon className="w-7 h-7 text-primary" />
                </motion.div>
                <h3 className="font-display font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
);

export default About;
