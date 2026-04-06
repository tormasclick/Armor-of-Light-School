import { Cross, Shuffle, Heart, Globe, Shield } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const reasons = [
  { icon: Cross, title: "Faith-Centered Education", description: "Christ-centered values woven into every lesson and interaction." },
  { icon: Shuffle, title: "Flexible Hybrid Learning", description: "Choose on-site, online, or homeschooling—whatever suits your family." },
  { icon: Heart, title: "Personalized Attention", description: "Small class sizes and one-on-one mentoring for every student." },
  { icon: Globe, title: "Global Curriculum Support", description: "KCSE, IGCSE, AS/A Level, and IB curriculum options available." },
  { icon: Shield, title: "Character Development", description: "Building integrity, resilience, and purpose alongside academics." },
];

const WhyChooseSection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding bg-warm-bg" ref={ref}>
      <div className="container">
        <div className="text-center scroll-reveal mb-12">
          <span className="font-body text-sm uppercase tracking-widest text-accent font-semibold">
            Why Us
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2 mb-4">
            Why Parents Choose Armor of Light
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="scroll-reveal flex gap-4 items-start"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <reason.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-foreground mb-1">{reason.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
