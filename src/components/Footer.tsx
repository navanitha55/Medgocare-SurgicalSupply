import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import medgoLogo from "@/assets/medgo-logo.png";

const Footer = () => (
  <footer className="relative">
    {/* Gold top border */}
    <div className="h-[2px] bg-gradient-to-r from-transparent via-[hsl(42,80%,55%)] to-transparent" />

    <div className="bg-gradient-to-br from-[hsl(220,30%,6%)] via-[hsl(215,40%,10%)] to-[hsl(210,50%,14%)] text-[hsl(0,0%,90%)] relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {/* Column 1: Logo + Description */}
          <div>
            <motion.div
              className="inline-block mb-5"
              whileHover={{ scale: 1.05 }}
              style={{ filter: "drop-shadow(0 0 20px hsl(199 89% 48% / 0.3))" }}
            >
              <img src={medgoLogo} alt="MEDGO Care" className="h-16 w-auto" />
            </motion.div>
            <p className="text-sm text-[hsl(0,0%,65%)] leading-relaxed max-w-xs">
              Your trusted partner for surgical and medical supplies since 2009. Manufacturing high-quality disposable drapes, kits & hospital essentials.
            </p>
            <p className="text-xs text-[hsl(0,0%,45%)] mt-4 leading-relaxed">
              3B/A2, Rajalingapuram, 8th Cross,<br />
              Karur – 639002, Tamil Nadu, India
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-bold text-[hsl(0,0%,95%)] text-sm uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", to: "/" },
                { label: "Products", to: "/products" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-[hsl(0,0%,60%)] hover:text-[hsl(42,80%,55%)] hover:translate-x-1 inline-flex transition-all duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h4 className="font-display font-bold text-[hsl(0,0%,95%)] text-sm uppercase tracking-widest mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[hsl(42,80%,55%)] mt-0.5 shrink-0" />
                <span className="text-sm text-[hsl(0,0%,65%)]">+91 98942 60456</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[hsl(42,80%,55%)] mt-0.5 shrink-0" />
                <span className="text-sm text-[hsl(0,0%,65%)]">info@medgocare.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[hsl(42,80%,55%)] mt-0.5 shrink-0" />
                <span className="text-sm text-[hsl(0,0%,65%)]">Karur, Tamil Nadu, India</span>
              </li>
            </ul>

            <motion.a
              href="https://wa.me/919894260456"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 bg-whatsapp text-whatsapp-foreground px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
              whileHover={{ scale: 1.05 }}
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-[hsl(0,0%,15%)] mt-14 pt-8 text-center">
          <p className="text-xs text-[hsl(0,0%,40%)]">
            © {new Date().getFullYear()} MEDGO Care. All rights reserved. | Surgical & Medical Supplies Manufacturer
          </p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
