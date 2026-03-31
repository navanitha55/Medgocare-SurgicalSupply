import { motion } from "framer-motion";

interface BackgroundPatternProps {
  variant?: "dots" | "crosses" | "waves" | "grid";
}

const BackgroundPattern = ({ variant = "dots" }: BackgroundPatternProps) => {
  if (variant === "dots") {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
        <svg width="100%" height="100%">
          <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="hsl(var(--foreground))" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>
    );
  }

  if (variant === "crosses") {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <svg width="100%" height="100%">
          <pattern id="crosses" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20 16v8M16 20h8" stroke="hsl(var(--foreground))" strokeWidth="1.5" fill="none" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#crosses)" />
        </svg>
      </div>
    );
  }

  if (variant === "waves") {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.svg
          viewBox="0 0 1440 320"
          className="absolute bottom-0 left-0 w-full opacity-[0.04]"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,160L48,170.7C96,181,192,203,288,186.7C384,171,480,117,576,106.7C672,96,768,128,864,149.3C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            fill="hsl(var(--primary))"
            animate={{ d: [
              "M0,160L48,170.7C96,181,192,203,288,186.7C384,171,480,117,576,106.7C672,96,768,128,864,149.3C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,128L48,144C96,160,192,192,288,192C384,192,480,160,576,144C672,128,768,128,864,144C960,160,1056,192,1152,186.7C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,160L48,170.7C96,181,192,203,288,186.7C384,171,480,117,576,106.7C672,96,768,128,864,149.3C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>
      </div>
    );
  }

  // grid
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
      <svg width="100%" height="100%">
        <pattern id="grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          <rect width="50" height="50" fill="none" stroke="hsl(var(--foreground))" strokeWidth="0.5" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

export default BackgroundPattern;
