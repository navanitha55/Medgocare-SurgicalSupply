import { Award, Clock, FileCheck } from "lucide-react";

const stats = [
  { icon: Clock, label: "Years Experience", value: "15+" },
  { icon: Award, label: "Products Available", value: "500+" },
  { icon: FileCheck, label: "Happy Clients", value: "2,000+" },
];

const AboutSection = () => (
  <section id="about-us" className="py-20 lg:py-28 bg-muted/50">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">Your Trusted Medical Partner</h2>
        </div>

        <p className="text-muted-foreground text-center max-w-2xl mx-auto leading-relaxed mb-12">
          With over 15 years of experience, we are a leading supplier of surgical and medical supplies.
          We serve hospitals, clinics, nursing homes, and individual healthcare professionals with genuine,
          high-quality products at competitive prices. Our company is GST-registered and holds all necessary
          trade licenses.
        </p>

        <div className="grid grid-cols-3 gap-4 lg:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center p-5 lg:p-8 bg-card rounded-xl border border-border">
              <s.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="font-display text-2xl lg:text-3xl font-bold text-foreground">{s.value}</div>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 bg-secondary/50 rounded-xl border border-border text-center">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">GST Number:</strong> XXXXXXXXXXXX &nbsp;|&nbsp;
            <strong className="text-foreground">Drug License:</strong> DL-XXXXX-XXXX &nbsp;|&nbsp;
            <strong className="text-foreground">Trade License:</strong> TL-XXXX-XXXX
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
