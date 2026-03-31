import { motion } from "framer-motion";
import { MessageCircle, ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";
import HeartbeatLine from "./HeartbeatLine";

const HeroSection = () => (
  <section id="home" className="relative min-h-[600px] lg:min-h-[90vh] flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroImage} alt="Medical supplies" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(210,50%,8%,0.92)] via-[hsl(199,89%,20%,0.75)] to-[hsl(168,76%,30%,0.6)]" />
    </div>

    {/* Animated gradient orbs */}
    <motion.div
      className="absolute top-20 right-[15%] w-80 h-80 rounded-full bg-primary/15 blur-[100px]"
      animate={{ scale: [1, 1.4, 1], x: [0, 30, 0] }}
      transition={{ duration: 8, repeat: Infinity }}
    />
    <motion.div
      className="absolute bottom-20 left-[10%] w-60 h-60 rounded-full bg-accent/15 blur-[80px]"
      animate={{ scale: [1, 1.3, 1], y: [0, -20, 0] }}
      transition={{ duration: 10, repeat: Infinity }}
    />

    <HeartbeatLine />

    <div className="relative container mx-auto px-4 lg:px-8 py-20">
      <div className="max-w-2xl space-y-6">
        <motion.span
          className="inline-block glass-card text-primary-foreground text-sm font-semibold px-5 py-2 rounded-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          ✨ India's Trusted Surgical Supplier
        </motion.span>

        <motion.h1
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-primary-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Premium Surgical &{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Medical Supplies
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-primary-foreground/80 max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Bulk &amp; Retail Orders — Quality disposable drapes, kits &amp; instruments for hospitals and clinics across India.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 pt-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <a
            href="https://wa.me/919894260456?text=Hi%2C%20I%20want%20to%20enquire%20about%20medical%20supplies"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp text-whatsapp-foreground px-7 py-3.5 rounded-2xl font-bold text-base hover:scale-105 hover:shadow-xl hover:shadow-[hsl(var(--whatsapp))/0.3] transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            Enquire Now
          </a>
          <a
            href="#products"
            className="inline-flex items-center gap-2 glass-card text-primary-foreground px-7 py-3.5 rounded-2xl font-semibold text-base hover:scale-105 transition-all duration-300"
          >
            Browse Products
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
