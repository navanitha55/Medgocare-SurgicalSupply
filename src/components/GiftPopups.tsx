import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X, MessageCircle } from "lucide-react";

const GiftPopup = ({ side }: { side: "left" | "right" }) => {
  const [dismissed, setDismissed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (dismissed) return null;

  const isLeft = side === "left";

  return (
    <motion.div
      className={`fixed ${isLeft ? "left-3 sm:left-5" : "right-3 sm:right-5"} bottom-24 sm:bottom-28 z-40`}
      initial={{ opacity: 0, y: 60, scale: 0.5 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: isLeft ? 2 : 3.5, duration: 0.6, type: "spring", stiffness: 120 }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            className={`absolute bottom-16 ${isLeft ? "left-0" : "right-0"} w-56 sm:w-64 glass-card rounded-2xl p-4 shadow-xl border border-primary/20`}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <button
              onClick={() => setDismissed(true)}
              className="absolute top-2 right-2 w-5 h-5 rounded-full bg-muted flex items-center justify-center hover:bg-destructive/20 transition-colors"
            >
              <X className="w-3 h-3 text-muted-foreground" />
            </button>
            <div className="text-center">
              <span className="text-2xl">🎁</span>
              <h4 className="font-display font-bold text-foreground text-sm mt-1">
                {isLeft ? "Special Offers!" : "New Arrivals!"}
              </h4>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {isLeft
                  ? "Check out our latest deals on surgical supplies. Contact us now!"
                  : "Explore our newest range of premium medical products!"}
              </p>
              <a
                href="https://wa.me/919894260456?text=Hi%2C%20I%20want%20to%20know%20about%20your%20offers"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 rounded-xl hover:scale-105 transition-transform"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Enquire Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating gift button */}
      <motion.button
        onClick={() => setExpanded(!expanded)}
        className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center shadow-lg"
        animate={{
          y: [0, -8, 0],
          boxShadow: [
            "0 4px 15px hsl(var(--primary) / 0.3)",
            "0 8px 25px hsl(var(--primary) / 0.5)",
            "0 4px 15px hsl(var(--primary) / 0.3)",
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        <Gift className="w-5 h-5 sm:w-6 sm:h-6" />
        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary/40"
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
      </motion.button>
    </motion.div>
  );
};

const GiftPopups = () => (
  <>
    <GiftPopup side="left" />
    <GiftPopup side="right" />
  </>
);

export default GiftPopups;
