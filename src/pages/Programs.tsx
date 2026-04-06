import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { getProgramWhatsAppUrl } from "@/lib/whatsapp";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import onlineLearning from "@/assets/online-learning.jpg";
import athleteStudying from "@/assets/athlete-studying.jpg";
import teacherMentoring from "@/assets/teacher-mentoring.jpg";
import collaborativeLearning from "@/assets/collaborative-learning.jpg";
import heroClassroom from "@/assets/hero-classroom.jpg";

const programs = [
  {
    title: "International Online Schooling",
    description: "Access a globally recognized curriculum from anywhere in the world. Our live and self-paced online classes are designed for students who need flexibility without compromising quality.",
    benefits: ["Live interactive classes", "Self-paced learning modules", "Global curriculum standards", "Flexible scheduling"],
    ages: "Ages 6–18",
    image: onlineLearning,
  },
  {
    title: "1-on-1 Tutoring",
    description: "Personalized academic support tailored to each student's unique learning style, pace, and goals. Our experienced tutors provide focused attention to help students excel.",
    benefits: ["Customized learning plans", "Subject-specific expertise", "Progress tracking", "Flexible session times"],
    ages: "All ages",
    image: teacherMentoring,
  },
  {
    title: "Homeschooling Programs",
    description: "Comprehensive curriculum and support for families who prefer home-based education with professional guidance and structured learning paths.",
    benefits: ["Structured curriculum", "Parent resources", "Regular assessments", "Teacher support"],
    ages: "Ages 4–18",
    image: collaborativeLearning,
  },
  {
    title: "Exam Preparation (KCSE, IGCSE, AS, A Level, IB)",
    description: "Expert coaching and intensive preparation for national and international examinations with proven strategies and comprehensive revision materials.",
    benefits: ["Past paper practice", "Expert subject coaching", "Exam techniques", "Mock examinations"],
    ages: "Ages 14–19",
    image: heroClassroom,
  },
  {
    title: "Sports & Talents Academy",
    description: "A unique program designed for students with athletic or artistic talents, providing flexible academic scheduling that works around training and competitions.",
    benefits: ["Flexible class times", "Sports-education balance", "Talent development", "Character building"],
    ages: "Ages 8–18",
    image: athleteStudying,
  },
  {
    title: "School for Athletes",
    description: "Specially designed for competitive athletes who need education that adapts to their training and competition schedules.",
    benefits: ["Calendar-based scheduling", "Online access during travel", "Catch-up support", "Performance mentoring"],
    ages: "Ages 10–21",
    image: athleteStudying,
  },
  {
    title: "School for Adults",
    description: "Continuing education for adults looking to complete their studies, gain new qualifications, or pursue personal development.",
    benefits: ["Evening and weekend classes", "Career-focused courses", "Flexible pace", "Supportive environment"],
    ages: "18+",
    image: collaborativeLearning,
  },
  {
    title: "Special Education Programs",
    description: "Inclusive learning environments with adapted teaching methods and specialized support for students with diverse learning needs.",
    benefits: ["Individualized learning plans", "Trained specialists", "Assistive technology", "Inclusive community"],
    ages: "All ages",
    image: teacherMentoring,
  },
];

const Programs = () => {
  const ref = useScrollReveal();

  return (
    <div className="pt-20" ref={ref}>
      {/* Hero */}
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <div className="container scroll-reveal">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">Our Programs</h1>
          <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
            Discover the perfect learning path for every student, athlete, and lifelong learner.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding" ref={ref}>
        <div className="container space-y-16">
          {programs.map((program, i) => (
            <div
              key={program.title}
              className={`scroll-reveal grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}
              style={{ transitionDelay: "0.1s" }}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <img
                  src={program.image}
                  alt={program.title}
                  className="rounded-xl shadow-lg w-full object-cover aspect-[4/3]"
                  loading="lazy"
                  width={600}
                  height={450}
                />
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-accent">{program.ages}</span>
                <h2 className="font-heading text-xl md:text-3xl font-bold text-primary mt-1 mb-3">{program.title}</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">{program.description}</p>
                <ul className="grid grid-cols-2 gap-2 mb-6">
                  {program.benefits.map((b) => (
                    <li key={b} className="font-body text-sm text-foreground flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Button variant="whatsapp" asChild>
                  <a href={getProgramWhatsAppUrl(program.title)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Inquire About This Program
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Programs;
