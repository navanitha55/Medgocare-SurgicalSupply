import { Phone, Mail, MapPin } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-14">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">Get In Touch</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Contact Us</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Info */}
        <div className="space-y-6">
          <div className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border">
            <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground">Phone</h4>
              <p className="text-muted-foreground text-sm mt-0.5">+91 99999 99999</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border">
            <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground">Email</h4>
              <p className="text-muted-foreground text-sm mt-0.5">info@medsupply.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border">
            <div className="w-11 h-11 rounded-lg bg-secondary flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground">Address</h4>
              <p className="text-muted-foreground text-sm mt-0.5">123, Medical Market, New Delhi, India – 110001</p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="rounded-xl overflow-hidden border border-border h-[320px] lg:h-auto">
          <iframe
            title="Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.123456789!2d77.2090212!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjIiTiA3N8KwMTInMzIuNSJF!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
