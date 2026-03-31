import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Truck, Plane, Package, MapPin, CheckCircle } from "lucide-react";
import ScrollAnimator from "./ScrollAnimator";

const stepColors = [
  { bg: "from-blue-500 to-blue-600", text: "text-white", glow: "shadow-blue-500/40", ring: "ring-blue-400/30" },
  { bg: "from-emerald-500 to-emerald-600", text: "text-white", glow: "shadow-emerald-500/40", ring: "ring-emerald-400/30" },
  { bg: "from-amber-500 to-orange-500", text: "text-white", glow: "shadow-amber-500/40", ring: "ring-amber-400/30" },
  { bg: "from-violet-500 to-purple-600", text: "text-white", glow: "shadow-violet-500/40", ring: "ring-violet-400/30" },
];

const steps = [
  { icon: Package, title: "Order Placed", desc: "Via WhatsApp or call" },
  { icon: CheckCircle, title: "Confirmed", desc: "Invoice & tracking" },
  { icon: Truck, title: "Dispatched", desc: "Shipped with care" },
  { icon: MapPin, title: "Delivered!", desc: "Safe at your door" },
];

const DeliverySteps = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
      {steps.map((step, i) => {
        const isActive = i === activeStep;
        const isPast = i < activeStep;
        const color = stepColors[i];

        return (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 100 }}
            className="relative text-center cursor-default"
          >
            {/* Connector line between steps */}
            {i < steps.length - 1 && (
              <div className="hidden sm:block absolute top-8 left-[60%] w-[80%] h-0.5 z-0">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: isPast || isActive ? `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))` : `hsl(var(--border))` }}
                  animate={{ scaleX: isPast || isActive ? 1 : 0.3, opacity: isPast || isActive ? 1 : 0.3 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}

            <motion.div
              className={`relative z-10 rounded-2xl p-5 border transition-all duration-500 ${
                isActive
                  ? `bg-gradient-to-br ${color.bg} ${color.glow} shadow-xl border-transparent ring-4 ${color.ring}`
                  : isPast
                  ? "bg-card border-primary/30 shadow-md"
                  : "glass-card border-border/50"
              }`}
              animate={{
                scale: isActive ? 1.08 : 1,
                y: isActive ? -6 : 0,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Pulse ring on active */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color.bg} opacity-20`}
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.15, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </AnimatePresence>

              <motion.div
                className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center ${
                  isActive
                    ? "bg-white/20"
                    : isPast
                    ? "bg-primary/15"
                    : "bg-primary/10"
                }`}
                animate={{ rotate: isActive ? [0, 10, -10, 0] : 0 }}
                transition={{ duration: 0.6, repeat: isActive ? Infinity : 0, repeatDelay: 1 }}
              >
                <step.icon className={`w-6 h-6 ${isActive ? "text-white" : "text-primary"}`} />
              </motion.div>

              <h3 className={`font-display font-bold text-sm ${isActive ? "text-white" : "text-foreground"}`}>
                {step.title}
              </h3>
              <p className={`text-xs mt-1 ${isActive ? "text-white/80" : "text-muted-foreground"}`}>
                {step.desc}
              </p>

              {/* Step number badge */}
              <motion.div
                className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isActive
                    ? "bg-white text-primary shadow-lg"
                    : isPast
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
                animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                transition={{ duration: 0.8, repeat: isActive ? Infinity : 0 }}
              >
                {i + 1}
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};

// 📸 To change delivery images: replace the matching file in /public/images/delivery/
const deliveryImages = [
  "/images/delivery/delivery-1.jpg",
  "/images/delivery/delivery-2.jpg",
  "/images/delivery/delivery-3.jpg",
  "/images/delivery/delivery-4.jpg",
  "/images/delivery/delivery-5.jpg",
  "/images/delivery/delivery-6.jpg",
];

const scrollImages = [...deliveryImages, ...deliveryImages];

const truckPopups = [
  { label: "Picked Up 📦", side: "left" as const },
  { label: "In Transit 🚚", side: "right" as const },
  { label: "Out for Delivery", side: "left" as const },
  { label: "Delivered ✅", side: "right" as const },
];

const planePopups = [
  { label: "Customs Cleared 🛃", side: "left" as const },
  { label: "In Air ✈️", side: "right" as const },
  { label: "Landed 🌍", side: "left" as const },
  { label: "Received 🏥", side: "right" as const },
];

/* Animated road/track */
const AnimatedTrack = ({ variant = "road" }: { variant?: "road" | "sky" }) => {
  const isRoad = variant === "road";
  return (
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
      {/* Base line */}
      <motion.line
        x1="0" y1="78%" x2="100%" y2="78%"
        stroke={isRoad ? "hsl(var(--primary) / 0.25)" : "hsl(var(--accent) / 0.25)"}
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      {/* Dashed center */}
      <motion.line
        x1="0" y1="78%" x2="100%" y2="78%"
        stroke={isRoad ? "hsl(var(--primary) / 0.5)" : "hsl(var(--accent) / 0.5)"}
        strokeWidth="1.5"
        strokeDasharray="12 8"
        strokeLinecap="round"
        initial={{ strokeDashoffset: 100 }}
        animate={{ strokeDashoffset: [100, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
};

/* Glowing milestone dots */
const MilestoneDots = ({ count = 4, color = "primary" }: { count?: number; color?: string }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute bottom-[16%]"
        style={{ left: `${12 + i * 24}%` }}
      >
        <motion.div
          className={`w-3 h-3 rounded-full bg-${color}`}
          style={{ boxShadow: `0 0 10px hsl(var(--${color}) / 0.6)` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.4, 1], opacity: [0, 1, 0.85] }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.35, repeat: Infinity, repeatDelay: 7 }}
        />
        <motion.div
          className={`absolute inset-0 w-3 h-3 rounded-full bg-${color}/30`}
          animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, delay: 0.6 + i * 0.35, repeat: Infinity }}
        />
      </motion.div>
    ))}
  </>
);

/* Popup badge */
const PopupBadge = ({ label, side, index, color }: { label: string; side: "left" | "right"; index: number; color: string }) => (
  <motion.div
    className={`absolute ${side === "left" ? "left-2" : "right-2"} bg-${color} text-${color}-foreground text-[10px] font-bold px-3 py-1.5 rounded-full`}
    style={{ top: "4px", boxShadow: `0 4px 15px hsl(var(--${color}) / 0.3)` }}
    animate={{
      opacity: [0, 0, 1, 1, 0, 0, 0, 0],
      y: [10, 10, 0, 0, -8, -8, 10, 10],
      scale: [0.6, 0.6, 1.05, 1, 0.8, 0.8, 0.6, 0.6],
    }}
    transition={{ duration: 10, repeat: Infinity, delay: index * 2.5, ease: "easeInOut" }}
  >
    {label}
  </motion.div>
);

const DeliveryAnimation = () => (
  <section className="py-20 lg:py-28 bg-gradient-to-br from-secondary via-background to-muted/50 relative overflow-hidden">
    {/* Ambient glows */}
    <motion.div
      className="absolute top-10 right-[10%] w-72 h-72 rounded-full bg-primary/5 blur-[100px]"
      animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 8, repeat: Infinity }}
    />
    <motion.div
      className="absolute bottom-10 left-[5%] w-56 h-56 rounded-full bg-accent/5 blur-[80px]"
      animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 10, repeat: Infinity }}
    />

    {/* Background flying planes */}
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.div
        key={`bg-plane-${i}`}
        className="absolute pointer-events-none"
        style={{ top: `${10 + i * 18}%` }}
        animate={{ x: i % 2 === 0 ? ["-10%", "110%"] : ["110%", "-10%"] }}
        transition={{ duration: 12 + i * 3, repeat: Infinity, ease: "linear", delay: i * 2.5 }}
      >
        <Plane className={`w-6 h-6 text-primary/10 ${i % 2 === 0 ? "" : "scale-x-[-1]"}`} />
      </motion.div>
    ))}

    <div className="container mx-auto px-4 lg:px-8 relative">
      <ScrollAnimator variant="fadeUp">
        <div className="text-center mb-14">
          <motion.span
            className="inline-block text-sm font-semibold text-primary uppercase tracking-wider"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Worldwide Shipping
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">
            Delivery Across India &amp; International
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            From our facility to hospitals across India and worldwide — safe, fast, reliable.
          </p>
        </div>
      </ScrollAnimator>

      {/* Infinite horizontal image scroll */}
      <div className="relative w-full overflow-hidden mb-14">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex gap-5"
          animate={{ x: [0, -(deliveryImages.length * 316)] }}
          transition={{ x: { duration: 22, repeat: Infinity, ease: "linear" } }}
        >
          {scrollImages.map((img, i) => (
            <motion.div
              key={i}
              className="flex-shrink-0 w-[300px] h-[200px] rounded-2xl overflow-hidden shadow-lg border border-border/30"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -12px hsl(var(--primary) / 0.2)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img src={img} alt="Delivery" className="w-full h-full object-cover" loading="lazy" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Two delivery lanes */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        {/* ── Pan-India — Truck ── */}
        <motion.div
          className="glass-card rounded-3xl p-6 relative overflow-hidden group"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
          whileHover={{ boxShadow: "0 12px 40px -8px hsl(var(--primary) / 0.15)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center"
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Truck className="w-6 h-6 text-primary" />
            </motion.div>
            <div>
              <h3 className="font-display font-bold text-foreground">Pan-India Delivery</h3>
              <p className="text-xs text-muted-foreground">All states & union territories</p>
            </div>
          </div>

          {/* Animated road track */}
          <div className="relative h-36 bg-gradient-to-r from-muted to-muted/60 rounded-2xl overflow-hidden border border-border/50">
            <AnimatedTrack variant="road" />
            <MilestoneDots color="primary" />

            {/* Moving truck */}
            <motion.div
              className="absolute bottom-[8%]"
              animate={{ x: ["5%", "calc(100% - 60px)"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
            >
              {/* Glow trail */}
              <motion.div
                className="absolute -left-10 top-1/2 -translate-y-1/2 w-16 h-5 rounded-full bg-primary/20 blur-lg"
                animate={{ opacity: [0.2, 0.6, 0.2], width: ["40px", "64px", "40px"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              {/* Truck bounce */}
              <motion.div
                animate={{ y: [-1, 1.5, -1], rotate: [-0.5, 0.5, -0.5] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg width="55" height="38" viewBox="0 0 55 38">
                  {/* Wheels */}
                  <motion.circle cx="14" cy="33" r="5" fill="none" stroke="hsl(var(--foreground))" strokeWidth="2"
                    animate={{ rotate: 360 }} transition={{ duration: 0.25, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "14px 33px" }} />
                  <motion.circle cx="41" cy="33" r="5" fill="none" stroke="hsl(var(--foreground))" strokeWidth="2"
                    animate={{ rotate: 360 }} transition={{ duration: 0.25, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "41px 33px" }} />
                  {/* Body */}
                  <rect x="2" y="10" width="38" height="18" rx="4" fill="hsl(var(--primary))" />
                  <rect x="40" y="16" width="13" height="12" rx="3" fill="hsl(var(--primary))" opacity="0.85" />
                  {/* Window */}
                  <rect x="42" y="18" width="8" height="6" rx="1.5" fill="hsl(var(--primary-foreground))" opacity="0.5" />
                  {/* Package icon */}
                  <text x="20" y="23" textAnchor="middle" fontSize="9" fill="hsl(var(--primary-foreground))">📦</text>
                </svg>
              </motion.div>

              {/* Exhaust particles */}
              {[0, 1, 2].map((p) => (
                <motion.div
                  key={p}
                  className="absolute -left-3 bottom-1 w-1.5 h-1.5 rounded-full bg-muted-foreground/30"
                  animate={{ x: [-5, -20], y: [0, -8 - p * 3], opacity: [0.5, 0], scale: [1, 2] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: p * 0.25 }}
                />
              ))}
            </motion.div>

            {/* Popups */}
            {truckPopups.map((popup, i) => (
              <PopupBadge key={popup.label} label={popup.label} side={popup.side} index={i} color="primary" />
            ))}

            <motion.div className="absolute left-3 bottom-2 text-sm font-semibold"
              animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>🏭</motion.div>
            <motion.div className="absolute right-3 bottom-2 text-sm font-semibold"
              animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}>🏥</motion.div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-5">
            {["All Pin Codes", "Safe Packaging"].map((t) => (
              <motion.div key={t} className="text-center bg-secondary/50 rounded-xl py-2.5 px-1 cursor-default"
                whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-xs font-medium text-secondary-foreground">{t}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── International — Plane ── */}
        <motion.div
          className="glass-card rounded-3xl p-6 relative overflow-hidden group"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, type: "spring", stiffness: 80 }}
          whileHover={{ boxShadow: "0 12px 40px -8px hsl(var(--accent) / 0.15)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <motion.div
              className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center"
              whileHover={{ rotate: -10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Globe className="w-6 h-6 text-accent" />
            </motion.div>
            <div>
              <h3 className="font-display font-bold text-foreground">International Shipping</h3>
              <p className="text-xs text-muted-foreground">Export to 30+ countries</p>
            </div>
          </div>

          {/* Sky track */}
          <div className="relative h-36 bg-gradient-to-r from-[hsl(var(--secondary))] to-[hsl(var(--accent)/0.15)] rounded-2xl overflow-hidden border border-border/50">
            <AnimatedTrack variant="sky" />

            {/* Animated clouds */}
            {[8, 30, 55, 78].map((left, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-primary-foreground/12"
                style={{ left: `${left}%`, top: `${18 + (i % 2) * 28}%`, width: 28 + i * 6, height: 10 + i * 2 }}
                animate={{ x: [-15, 20, -15], opacity: [0.15, 0.4, 0.15] }}
                transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.6 }}
              />
            ))}

            {/* Stars / twinkles */}
            {[15, 40, 65, 85].map((left, i) => (
              <motion.div
                key={`star-${i}`}
                className="absolute w-1 h-1 rounded-full bg-accent/50"
                style={{ left: `${left}%`, top: `${12 + i * 8}%` }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
              />
            ))}

            {/* Moving plane */}
            <motion.div
              className="absolute top-1/2 -translate-y-[70%]"
              animate={{ x: ["5%", "calc(100% - 50px)"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
            >
              {/* Contrail */}
              <motion.div
                className="absolute -left-8 top-1/2 -translate-y-1/2 h-1 rounded-full bg-accent/30 blur-sm"
                animate={{ width: ["20px", "50px", "20px"], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              {/* Plane body with float + tilt */}
              <motion.div
                animate={{ y: [-5, 5, -5], rotate: [-3, 3, -3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Plane className="w-11 h-11 text-accent rotate-[168deg] drop-shadow-[0_0_12px_hsl(var(--accent)/0.5)]" />
              </motion.div>

              {/* Engine glow */}
              <motion.div
                className="absolute -left-2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent/40 blur-sm"
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </motion.div>

            {/* Popups */}
            {planePopups.map((popup, i) => (
              <PopupBadge key={popup.label} label={popup.label} side={popup.side} index={i} color="accent" />
            ))}

            <motion.div className="absolute left-3 bottom-2 text-sm font-semibold"
              animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity }}>🇮🇳</motion.div>
            <motion.div className="absolute right-3 bottom-2 text-sm font-semibold"
              animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}>🌍</motion.div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-5">
            {["30+ Countries", "Customs Cleared"].map((t) => (
              <motion.div key={t} className="text-center bg-accent/5 rounded-xl py-2.5 px-1 cursor-default"
                whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--accent) / 0.1)" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-xs font-medium text-foreground">{t}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Steps — animated one-by-one with changing colors */}
      <DeliverySteps />
    </div>
  </section>
);

export default DeliveryAnimation;
