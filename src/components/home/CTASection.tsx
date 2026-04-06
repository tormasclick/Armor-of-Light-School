import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, PHONE_LINK } from "@/lib/whatsapp";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CTASection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding bg-primary text-primary-foreground" ref={ref}>
      <div className="container text-center">
        <div className="scroll-reveal max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl md:text-4xl font-bold mb-4">
            Start Your Learning Journey Today
          </h2>
          <p className="font-body text-primary-foreground/80 mb-8">
            Get in touch with our admissions team to find the perfect program for your child.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg" asChild>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <a href={PHONE_LINK}>
                <Phone className="h-5 w-5" />
                Call Admissions
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
