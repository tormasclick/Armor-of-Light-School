import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import heroClassroom from "@/assets/hero-classroom.jpg";
import onlineLearning from "@/assets/online-learning.jpg";
import athleteStudying from "@/assets/athlete-studying.jpg";
import teacherMentoring from "@/assets/teacher-mentoring.jpg";
import collaborativeLearning from "@/assets/collaborative-learning.jpg";

const slides = [
  { src: heroClassroom, alt: "Children learning in a bright classroom at Armor of Light School" },
  { src: onlineLearning, alt: "Students attending online classes" },
  { src: athleteStudying, alt: "Athletes balancing sports and studies" },
  { src: teacherMentoring, alt: "Teachers mentoring students" },
  { src: collaborativeLearning, alt: "Students collaborating on projects" },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Carousel background images */}
      {slides.map((slide, i) => (
        <img
          key={i}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          width={1920}
          height={1080}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-accent/20 float-animation" />
      <div className="absolute bottom-32 right-16 w-14 h-14 rounded-full bg-secondary/20 float-animation" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/3 right-10 w-8 h-8 rounded-full bg-accent/30 float-animation" style={{ animationDelay: "4s" }} />

      {/* Carousel controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-card/30 hover:bg-card/50 backdrop-blur-sm text-primary-foreground rounded-full p-2 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-card/30 hover:bg-card/50 backdrop-blur-sm text-primary-foreground rounded-full p-2 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === current ? "bg-accent w-6" : "bg-primary-foreground/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="relative z-10 container text-center px-4 pt-20">
        <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up leading-tight">
          Flexible Christ-Centered Education<br className="hidden md:block" /> for Every Learner
        </h1>
        <p className="font-body text-base md:text-lg text-primary-foreground/90 max-w-3xl mx-auto mb-8 animate-fade-in-up leading-relaxed" style={{ animationDelay: "0.2s" }}>
          At Armor of Light School, we provide high-quality hybrid education designed for students, athletes, and lifelong learners through on-site classes, online schooling, homeschooling support, and personalized tutoring.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Button variant="hero" size="lg" asChild>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              Chat With Admissions on WhatsApp
            </a>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <Link to="/programs">
              Explore Our Programs
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
