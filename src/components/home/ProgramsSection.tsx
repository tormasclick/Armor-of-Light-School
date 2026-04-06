import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getProgramWhatsAppUrl } from "@/lib/whatsapp";
import onlineLearning from "@/assets/online-learning.jpg";
import athleteStudying from "@/assets/athlete-studying.jpg";
import teacherMentoring from "@/assets/teacher-mentoring.jpg";
import collaborativeLearning from "@/assets/collaborative-learning.jpg";
import heroClassroom from "@/assets/hero-classroom.jpg";

const programs = [
  { title: "International Online Schooling", description: "Access world-class education from anywhere with live and self-paced online classes.", image: onlineLearning },
  { title: "1-on-1 Tutoring", description: "Personalized academic support tailored to your child's unique learning needs.", image: teacherMentoring },
  { title: "Homeschooling Programs", description: "Structured curriculum and mentorship for home-based learning families.", image: collaborativeLearning },
  { title: "Exam Preparation", description: "Expert coaching for KCSE, IGCSE, AS, A Level, and IB examinations.", image: heroClassroom },
  { title: "Sports & Talents Academy", description: "Balancing athletic training with quality education for aspiring athletes.", image: athleteStudying },
  { title: "School for Athletes", description: "Flexible scheduling designed around training and competition calendars.", image: athleteStudying },
  { title: "School for Adults", description: "Continuing education programs for adult learners pursuing new opportunities.", image: collaborativeLearning },
  { title: "Special Education Programs", description: "Inclusive learning environments adapted for diverse learning needs.", image: teacherMentoring },
  { title: "Open Learning Programs", description: "Flexible entry programs for learners at any stage of their education journey.", image: onlineLearning },
];

const ProgramsSection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding" ref={ref}>
      <div className="container">
        <div className="text-center scroll-reveal mb-12">
          <span className="font-body text-sm uppercase tracking-widest text-accent font-semibold">
            What We Offer
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2 mb-4">
            Our Programs
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            From early learners to adults, we have a program designed for every stage and every dream.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, i) => (
            <div
              key={program.title}
              className="scroll-reveal bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
            >
              <div className="overflow-hidden h-44">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={400}
                  height={176}
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{program.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">{program.description}</p>
                <Button variant="whatsapp" size="sm" asChild className="w-full">
                  <a href={getProgramWhatsAppUrl(program.title)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Inquire on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
