import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Shield, Star, Package } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { productCategories } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = productCategories.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">Product Not Found</h1>
          <Link to="/products" className="text-primary hover:underline text-sm">← Back to Products</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = product.icon;
  const kitCount = (product.kits?.length || 0) + (product.items?.length || 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Medical background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="med-bg" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="1" fill="currentColor" />
              <path d="M25 48h8v4h-8z M27 44h4v12h-4z" fill="currentColor" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#med-bg)" />
        </svg>
      </div>

      <main className="relative z-10">
        {/* Hero banner */}
        <div className="relative h-[300px] sm:h-[400px] overflow-hidden">
          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <div className="container mx-auto">
              <Link to="/products" className="inline-flex items-center gap-2 text-sm text-primary mb-4 hover:underline">
                <ArrowLeft className="w-4 h-4" /> Back to Products
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 backdrop-blur-md flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h1 className="font-display text-2xl sm:text-4xl font-bold text-foreground uppercase tracking-wide">{product.name}</h1>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                      product.type === "disposable" ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"
                    }`}>
                      {product.type}
                    </span>
                    <span className="text-sm text-muted-foreground">{kitCount} {kitCount === 1 ? "Kit" : "Kits"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 py-10">
          <div className="grid lg:grid-cols-[1fr_360px] gap-10">
            {/* Left: Description + Kits */}
            <div>
              {/* Description */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h2 className="font-display text-lg font-bold text-foreground uppercase tracking-wider mb-3">About This Product</h2>
                <p className="text-muted-foreground leading-relaxed">{product.desc}</p>
              </motion.div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-8">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[hsl(42,90%,55%)] text-[hsl(42,90%,55%)]" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">Hospital Grade Quality</span>
              </div>

              {/* Kit Tables */}
              <h2 className="font-display text-lg font-bold text-foreground uppercase tracking-wider mb-5">Kit Components</h2>
              <div className="space-y-4">
                {product.kits?.map((kit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm"
                  >
                    <div className="px-5 py-4 bg-primary/5 border-b border-border">
                      <h3 className="font-display font-bold text-foreground">{kit.name}</h3>
                    </div>
                    <div className="divide-y divide-border/50">
                      <div className="grid grid-cols-[1fr_auto_auto] gap-2 px-5 py-2.5 text-xs font-bold text-primary uppercase tracking-wider">
                        <span>Component</span>
                        <span className="text-right w-28 hidden sm:block">Size</span>
                        <span className="text-right w-16">Qty</span>
                      </div>
                      {kit.items.map((item, j) => (
                        <div key={j} className="grid grid-cols-[1fr_auto_auto] gap-2 px-5 py-3 text-sm hover:bg-muted/30 transition-colors">
                          <span className="text-foreground">{item.name}</span>
                          <span className="text-muted-foreground text-right w-28 hidden sm:block text-xs">{item.size || "—"}</span>
                          <span className="text-accent font-semibold text-right w-16 text-xs">{item.qty}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {product.items?.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-card rounded-2xl border border-border p-5 shadow-sm"
                  >
                    <h3 className="font-display font-bold text-foreground mb-3">{item.name}</h3>
                    {item.details && (
                      <ul className="space-y-2">
                        {item.details.map((d, j) => (
                          <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Sticky sidebar */}
            <div className="lg:sticky lg:top-24 self-start">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-3xl border border-border p-6 shadow-lg"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="font-display font-bold text-foreground text-sm uppercase tracking-wider">Enquire Now</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Get instant pricing and availability via WhatsApp. Our team responds within minutes.
                </p>

                <a
                  href={`https://wa.me/919894260456?text=${encodeURIComponent(`Hi, I want to enquire about ${product.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-whatsapp text-whatsapp-foreground w-full py-4 rounded-2xl text-base font-bold hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                  Enquire on WhatsApp
                </a>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  {["Sterile Packed", "ISO Certified", "AAMI Level 3", "Single Use"].map((badge) => (
                    <div key={badge} className="text-center bg-secondary rounded-xl py-2.5 px-2">
                      <span className="text-xs font-medium text-secondary-foreground">{badge}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default ProductDetail;
