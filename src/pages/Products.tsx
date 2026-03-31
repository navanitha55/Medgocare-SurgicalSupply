import { useState } from "react";
import { MessageCircle, ChevronRight, Search, Grid3X3, Star, Package } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { productCategories } from "@/data/products";

/* ─── Product Card ─── */
const ProductCard = ({ cat, index }: { cat: typeof productCategories[0]; index: number }) => {
  const Icon = cat.icon;
  const kitCount = (cat.kits?.length || 0) + (cat.items?.length || 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group bg-card rounded-3xl border border-border overflow-hidden hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${
            cat.type === "disposable"
              ? "bg-primary/20 text-primary-foreground border border-primary/30"
              : "bg-accent/20 text-accent-foreground border border-accent/30"
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cat.type === "disposable" ? "bg-primary" : "bg-accent"}`} />
            {cat.type}
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-foreground/60 backdrop-blur-md text-primary-foreground text-[11px] font-bold px-2.5 py-1 rounded-full">
          {kitCount} {kitCount === 1 ? "Kit" : "Kits"}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary/20 backdrop-blur-md flex items-center justify-center">
              <Icon className="w-4 h-4 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-bold text-primary-foreground uppercase tracking-wide drop-shadow-lg">{cat.name}</h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{cat.desc}</p>
        <div className="flex items-center gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-[hsl(42,90%,55%)] text-[hsl(42,90%,55%)]" />
          ))}
          <span className="text-xs text-muted-foreground ml-1">Hospital Grade</span>
        </div>

        <Link
          to={`/products/${cat.id}`}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
        >
          View Kit Details
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
};

/* ─── Main Page ─── */
const Products = () => {
  const [activeTab, setActiveTab] = useState<"all" | "disposable" | "reusable">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = productCategories.filter((cat) => {
    const matchesTab = activeTab === "all" || cat.type === activeTab;
    const matchesSearch = cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = !selectedCategory || cat.id === selectedCategory;
    return matchesTab && matchesSearch && matchesCat;
  });

  const disposableCount = productCategories.filter(c => c.type === "disposable").length;
  const reusableCount = productCategories.filter(c => c.type === "reusable").length;
  const sidebarCategories = productCategories.filter(c => activeTab === "all" || c.type === activeTab);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Medical background pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="med-dots" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1" fill="currentColor" />
              <path d="M20 38h6v4h-6z M21 34h4v12h-4z" fill="currentColor" opacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#med-dots)" />
        </svg>
      </div>

      <main className="relative z-10">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-br from-[hsl(var(--medical-dark))] via-[hsl(var(--medical-navy))] to-[hsl(var(--primary)/0.8)] py-14 lg:py-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[120px]" />
          </div>
          <div className="container mx-auto px-4 lg:px-8 relative">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground uppercase tracking-wide">
                Our Products
              </h1>
              <p className="text-primary-foreground/70 mt-3 max-w-lg mx-auto text-sm sm:text-base">
                Complete range of surgical disposable drapes, kits & medical supplies
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="flex justify-center mt-8 gap-2">
              {[
                { key: "all" as const, label: "All Products", count: productCategories.length },
                { key: "disposable" as const, label: "Disposable", count: disposableCount },
                { key: "reusable" as const, label: "Reusable", count: reusableCount },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => { setActiveTab(tab.key); setSelectedCategory(null); }}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    activeTab === tab.key
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "bg-primary-foreground/10 text-primary-foreground/70 hover:bg-primary-foreground/20 backdrop-blur-md"
                  }`}
                >
                  {tab.label} <span className="ml-1 text-xs opacity-70">({tab.count})</span>
                </button>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
          <div className="mb-6">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, kits, categories..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
              />
            </div>
          </div>

          <div className="flex gap-6 lg:gap-8">
            {/* Sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 space-y-1">
                <h3 className="font-display font-bold text-sm text-foreground uppercase tracking-wider mb-3 px-3">Categories</h3>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition-all duration-200 ${
                    !selectedCategory ? "bg-primary text-primary-foreground font-semibold shadow-md" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" /> All Categories
                </button>
                {sidebarCategories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm transition-all duration-200 ${
                        selectedCategory === cat.id ? "bg-primary text-primary-foreground font-semibold shadow-md" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" /> <span className="truncate">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1 min-w-0">
              <div className="lg:hidden mb-5 flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
                <button onClick={() => setSelectedCategory(null)} className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${!selectedCategory ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>All</button>
                {sidebarCategories.map((cat) => (
                  <button key={cat.id} onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)} className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${selectedCategory === cat.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{cat.name}</button>
                ))}
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {productCategories.length} categories
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((cat, i) => (
                  <ProductCard key={cat.id} cat={cat} index={i} />
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-20">
                  <Package className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                  <p className="text-muted-foreground">No products found.</p>
                </div>
              )}
            </div>
          </div>

          {/* WhatsApp CTA */}
          <motion.div className="flex justify-center mt-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <a
              href="https://wa.me/919894260456?text=Hi%2C%20I%20want%20to%20enquire%20about%20your%20surgical%20products"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-whatsapp text-whatsapp-foreground px-10 py-4 rounded-2xl text-lg font-bold hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              Enquire All Products on WhatsApp
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Products;
