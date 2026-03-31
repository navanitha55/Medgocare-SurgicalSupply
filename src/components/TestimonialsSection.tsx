import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollAnimator from "./ScrollAnimator";

const testimonials = [
  {
    name: "Dr. Priya Sharma",
    role: "Surgeon, City Hospital",
    text: "MEDGO Care has been our go-to supplier for over 3 years. Their quality is unmatched and delivery is always on time.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Hospital Administrator",
    text: "Excellent bulk pricing and the product quality is consistently high. Highly recommended for any healthcare facility.",
    rating: 5,
  },
  {
    name: "Dr. Anitha Rajan",
    role: "Clinic Owner, Karur",
    text: "From surgical gloves to IV sets, everything we order from MEDGO Care meets medical standards perfectly.",
    rating: 5,
  },
  {
    name: "Mohammed Farhan",
    role: "Pharmacy Owner",
    text: "Fast dispatch and genuine products every single time. Their customer service via WhatsApp is very responsive.",
    rating: 4,
  },
  {
    name: "Dr. Suresh Menon",
    role: "Orthopedic Surgeon",
    text: "The surgical instruments are top-notch. I've been recommending MEDGO Care to all my colleagues.",
    rating: 5,
  },
  {
    name: "Lakshmi Devi",
    role: "Nursing Home Director",
    text: "Reliable supply chain and excellent product quality. They understand healthcare needs perfectly.",
    rating: 5,
  },
];

const slideVariants = {
  enterRight: { x: 120, opacity: 0, scale: 0.9 },
  enterLeft: { x: -120, opacity: 0, scale: 0.9 },
  center: { x: 0, opacity: 1, scale: 1 },
  exitLeft: { x: -120, opacity: 0, scale: 0.9 },
  exitRight: { x: 120, opacity: 0, scale: 0.9 },
};

const popVariants = {
  hidden: (side: "left" | "right") => ({
    x: side === "left" ? -60 : 60,
    opacity: 0,
    scale: 0.8,
  }),
  visible: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 24, delay: 0.2 },
  },
};

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const goNext = () => {
    setDirection("right");
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setDirection("left");
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <ScrollAnimator variant="fadeUp">
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Testimonials</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">What Our Clients Say</h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">Trusted by hospitals and clinics across India.</p>
          </div>
        </ScrollAnimator>

        {/* Review carousel with side pops */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-8 max-w-4xl mx-auto">
          {/* Left pop element */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`left-pop-${current}`}
              custom="left"
              variants={popVariants}
              initial="hidden"
              animate="visible"
              className="hidden md:flex flex-col items-center gap-2 w-20"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                <Star className="w-6 h-6 text-primary fill-primary" />
              </div>
              <span className="text-xs text-muted-foreground font-medium text-center">Top Rated</span>
            </motion.div>
          </AnimatePresence>

          {/* Left arrow */}
          <motion.button
            onClick={goPrev}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="z-10 w-11 h-11 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-colors shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          {/* Main review card */}
          <div className="flex-1 min-h-[280px] flex items-center justify-center relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                initial={direction === "right" ? "enterRight" : "enterLeft"}
                animate="center"
                exit={direction === "right" ? "exitLeft" : "exitRight"}
                variants={slideVariants}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full"
              >
                <div className="glass-card rounded-3xl p-8 sm:p-10 shadow-xl">
                  {/* Quote icon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 mx-auto">
                    <Quote className="w-6 h-6 text-primary" />
                  </div>

                  {/* Text */}
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed italic text-center max-w-lg mx-auto">
                    "{t.text}"
                  </p>

                  {/* Rating */}
                  <div className="flex gap-1 mt-6 mb-4 justify-center">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star
                        key={si}
                        className={`w-5 h-5 ${si < t.rating ? "text-[hsl(45,93%,58%)] fill-[hsl(45,93%,58%)]" : "text-muted-foreground"}`}
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 justify-center">
                    <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{t.name.charAt(0)}</span>
                    </div>
                    <div className="text-left">
                      <p className="font-display font-semibold text-foreground text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right arrow */}
          <motion.button
            onClick={goNext}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="z-10 w-11 h-11 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-colors shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>

          {/* Right pop element */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`right-pop-${current}`}
              custom="right"
              variants={popVariants}
              initial="hidden"
              animate="visible"
              className="hidden md:flex flex-col items-center gap-2 w-20"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                <Quote className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground font-medium text-center">Verified</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? "right" : "left");
                setCurrent(i);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current ? "bg-primary w-7" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
