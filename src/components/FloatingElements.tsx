import { motion } from "framer-motion";

const FloatingElements = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    {/* Floating gradient circles */}
    <motion.div
      className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
      animate={{ y: [0, 30, 0], x: [0, 15, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl"
      animate={{ y: [0, -25, 0], x: [0, -10, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute bottom-40 left-1/4 w-64 h-64 rounded-full bg-primary/4 blur-3xl"
      animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute bottom-20 right-1/3 w-48 h-48 rounded-full bg-secondary/30 blur-2xl"
      animate={{ y: [0, -15, 0], x: [0, 20, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

export default FloatingElements;
