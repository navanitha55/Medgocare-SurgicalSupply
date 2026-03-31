import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollAnimator from "@/components/ScrollAnimator";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919894260456?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Unique wave header */}
        <div className="bg-gradient-to-r from-primary to-[hsl(199,89%,38%)] pt-20 pb-32 relative">
          <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
            <ScrollAnimator variant="scaleIn">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground">
                Get In Touch
              </h1>
              <p className="text-primary-foreground/80 mt-3 max-w-lg mx-auto text-lg">
                We'd love to hear from you. Send us a message or connect via WhatsApp.
              </p>
            </ScrollAnimator>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 60" fill="none" className="w-full text-background">
              <path d="M0 60V20C240 0 480 0 720 20C960 40 1200 40 1440 20V60H0Z" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 -mt-16 pb-20 relative z-20">
          <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {/* Contact Form - 3 cols */}
            <ScrollAnimator variant="fadeLeft" className="lg:col-span-3">
              <div className="bg-card rounded-2xl border border-border shadow-xl p-8 lg:p-10">
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Your Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring border border-border"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring border border-border"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring border border-border resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity w-full justify-center"
                  >
                    <Send className="w-4 h-4" /> Send via WhatsApp
                  </button>
                </form>
              </div>
            </ScrollAnimator>

            {/* Info Cards - 2 cols */}
            <ScrollAnimator variant="fadeRight" className="lg:col-span-2 space-y-5">
              <div className="bg-card rounded-2xl border border-border p-6 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">Phone</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">+91 98942 60456</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-6 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">Email</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">info@medgocare.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-6 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">Address</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">3B/A2, Rajalingapuram, 8th Cross, Sengunthapuram PO, Karur – 639002, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-6 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">Working Hours</h4>
                    <p className="text-muted-foreground text-sm mt-0.5">Mon – Sat: 9AM – 7PM</p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/919894260456"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-whatsapp text-whatsapp-foreground rounded-2xl p-6 font-semibold hover:opacity-90 transition-opacity shadow-xl"
              >
                <MessageCircle className="w-6 h-6" />
                <div>
                  <p className="font-bold">Chat on WhatsApp</p>
                  <p className="text-sm font-normal opacity-80">Quick response guaranteed</p>
                </div>
              </a>
            </ScrollAnimator>
          </div>

          {/* Map */}
          <ScrollAnimator variant="slideUp" className="mt-12">
            <div className="rounded-2xl overflow-hidden border border-border shadow-xl h-[350px] max-w-6xl mx-auto">
              <iframe
                title="MEDGO Care Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.9!2d78.08!3d10.96!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDU3JzM2LjAiTiA3OMKwMDQnNDguMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollAnimator>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Contact;
