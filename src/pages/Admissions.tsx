import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, CheckCircle } from "lucide-react";
import { getWhatsAppUrl, PHONE_LINK, PHONE_NUMBER } from "@/lib/whatsapp";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  { step: "1", title: "Contact Admissions on WhatsApp", description: "Reach out to our friendly admissions team to express your interest and ask any questions." },
  { step: "2", title: "Consultation With Advisor", description: "Schedule a one-on-one consultation to discuss your child's needs, learning style, and goals." },
  { step: "3", title: "Choose Your Program", description: "Select from our range of programs—on-site, online, homeschooling, tutoring, or specialized academies." },
  { step: "4", title: "Begin Learning", description: "Once enrolled, your child begins their personalized learning journey with full support from our team." },
];

const Admissions = () => {
  const ref = useScrollReveal();

  return (
    <div className="pt-20" ref={ref}>
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <div className="container scroll-reveal">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">Admissions</h1>
          <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
            Enrolling at Armor of Light School is simple and straightforward. Start your journey today.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container max-w-3xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-10 text-center scroll-reveal">
            How to Enroll
          </h2>
          <div className="space-y-8">
            {steps.map((s, i) => (
              <div key={i} className="scroll-reveal flex gap-4 items-start" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-heading font-bold text-lg flex-shrink-0">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-1">{s.title}</h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center scroll-reveal bg-warm-bg rounded-xl p-8">
            <h3 className="font-heading text-xl font-bold text-primary mb-4">Ready to Get Started?</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="whatsapp" size="lg" asChild>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={PHONE_LINK}>
                  <Phone className="h-5 w-5" />
                  Call {PHONE_NUMBER}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
