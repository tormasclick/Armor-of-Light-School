import { Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Parent",
    text: "Armor of Light School gave my son the flexibility to pursue athletics while still receiving a quality education. The teachers are incredibly supportive and caring.",
  },
  {
    name: "David K.",
    role: "Student",
    text: "The online classes are engaging and the tutors always make sure I understand every concept. I feel prepared and confident going into my KCSE exams.",
  },
  {
    name: "Grace W.",
    role: "Parent",
    text: "As a homeschooling parent, the support from Armor of Light has been invaluable. They provide the structure and resources we needed while respecting our family's values.",
  },
];

const TestimonialsSection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding bg-section-alt" ref={ref}>
      <div className="container">
        <div className="text-center scroll-reveal mb-12">
          <span className="font-body text-sm uppercase tracking-widest text-accent font-semibold">
            Testimonials
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2">
            What Families Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="scroll-reveal bg-card rounded-xl p-6 shadow-md"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-heading font-bold text-foreground">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
