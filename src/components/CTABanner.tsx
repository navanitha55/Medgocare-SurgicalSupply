import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import ScrollAnimator from "./ScrollAnimator";

const CTABanner = () => (
  <section className="py-16 lg:py-24 bg-gradient-to-br from-[hsl(199,89%,35%)] via-primary to-accent relative overflow-hidden">
    <motion.div
      className="absolute top-5 left-10 w-40 h-40 rounded-full bg-primary-foreground/5 blur-2xl"
      animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
      transition={{ duration: 6, repeat: Infinity }}
    />
    <motion.div
      className="absolute bottom-5 right-10 w-56 h-56 rounded-full bg-primary-foreground/5 blur-2xl"
      animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
      transition={{ duration: 8, repeat: Infinity }}
    />

    <div className="container mx-auto px-4 lg:px-8 relative">
      <ScrollAnimator variant="scaleIn">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Ready to Order?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Get the best prices on genuine surgical disposables. Contact us today for bulk and retail orders.
          </p>
          <motion.a
            href="https://wa.me/919894260456?text=Hi%2C%20I%20want%20to%20enquire%20about%20medical%20supplies"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-whatsapp text-whatsapp-foreground px-8 py-4 rounded-2xl text-base font-bold hover:opacity-90 transition-all shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Us
          </motion.a>
        </div>
      </ScrollAnimator>
    </div>
  </section>
);

export default CTABanner;
