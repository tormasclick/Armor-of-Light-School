import { School, Monitor, Home, UserCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const models = [
  {
    icon: School,
    title: "On-Site Learning",
    description: "Traditional classroom experience with small class sizes and personalized instruction in a faith-centered environment.",
  },
  {
    icon: Monitor,
    title: "Online Schooling",
    description: "Live and recorded classes accessible from anywhere, with full curriculum support and teacher interaction.",
  },
  {
    icon: Home,
    title: "Homeschooling Support",
    description: "Structured curriculum, resources, and mentorship for families who prefer home-based education.",
  },
  {
    icon: UserCheck,
    title: "Personalized Tutoring",
    description: "One-on-one sessions tailored to each student's needs, pace, and learning goals.",
  },
];

const HybridModelSection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding bg-section-alt" ref={ref}>
      <div className="container text-center">
        <div className="scroll-reveal">
          <span className="font-body text-sm uppercase tracking-widest text-accent font-semibold">
            How We Teach
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2 mb-4">
            Our Hybrid Learning Model
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto mb-12">
            Our flexible approach ensures every student can learn in the way that works best for them and their family.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {models.map((model, i) => (
            <div
              key={model.title}
              className="scroll-reveal bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                <model.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">{model.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{model.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HybridModelSection;
