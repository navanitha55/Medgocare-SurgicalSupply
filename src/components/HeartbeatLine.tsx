import { motion } from "framer-motion";

const HeartbeatLine = () => (
  <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden opacity-20 pointer-events-none">
    <svg viewBox="0 0 1200 80" className="w-full h-full" preserveAspectRatio="none">
      <motion.path
        d="M0,40 L200,40 L220,40 L230,10 L240,70 L250,20 L260,50 L270,40 L400,40 L600,40 L620,40 L630,10 L640,70 L650,20 L660,50 L670,40 L800,40 L1000,40 L1020,40 L1030,10 L1040,70 L1050,20 L1060,50 L1070,40 L1200,40"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  </div>
);

export default HeartbeatLine;
