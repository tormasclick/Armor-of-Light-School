import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Cross, Eye, Target, BookOpen, Heart } from "lucide-react";
import founderImg from "@/assets/founder-portrait.png";
import heroClassroom from "@/assets/hero-classroom.jpg";
import collaborativeLearning from "@/assets/collaborative-learning.jpg";

const About = () => {
  const ref = useScrollReveal();

  return (
    <div className="pt-20" ref={ref}>
      {/* Hero */}
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <div className="container scroll-reveal">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
            Discover the story, mission, and values behind Armor of Light School.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div className="scroll-reveal">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mb-4">Our Story</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Armor of Light School was born from a vision to make quality, faith-centered education accessible to every learner, regardless of their circumstances. Founded by Ezekiel (John) Oima, the school has grown into a trusted institution that serves students across Kenya and beyond.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              From its humble beginnings, the school has embraced innovation and flexibility, creating a hybrid learning model that combines the best of traditional, online, and home-based education.
            </p>
          </div>
          <div className="scroll-reveal">
            <img src={heroClassroom} alt="Students in classroom" className="rounded-xl shadow-lg w-full object-cover aspect-[4/3]" loading="lazy" width={800} height={600} />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-section-alt">
        <div className="container grid md:grid-cols-2 gap-8">
          <div className="scroll-reveal bg-card rounded-xl p-8 shadow-md">
            <Eye className="h-10 w-10 text-accent mb-4" />
            <h3 className="font-heading text-xl font-bold text-primary mb-3">Our Vision</h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              To be the leading Christ-centered hybrid learning institution, empowering every learner to shine as a light in the world through quality education, character development, and spiritual growth.
            </p>
          </div>
          <div className="scroll-reveal bg-card rounded-xl p-8 shadow-md" style={{ transitionDelay: "0.15s" }}>
            <Target className="h-10 w-10 text-accent mb-4" />
            <h3 className="font-heading text-xl font-bold text-primary mb-3">Our Mission</h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              To provide accessible, flexible, and high-quality education rooted in Christian values, enabling students of all ages and backgrounds to achieve academic excellence while developing strong moral character.
            </p>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div className="scroll-reveal">
            <img src={founderImg} alt="Ezekiel (John) Oima, Founder" className="rounded-xl shadow-lg w-full max-w-sm mx-auto object-cover aspect-[3/4]" loading="lazy" width={800} height={1024} />
          </div>
          <div className="scroll-reveal">
            <span className="font-body text-sm uppercase tracking-widest text-accent font-semibold">Meet Our Founder</span>
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2 mb-4">Ezekiel (John) Oima</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              With a deep passion for education and a heart for service, Ezekiel (John) Oima founded Armor of Light School to bridge the gap between traditional education and modern learning needs.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              His vision continues to guide the school's commitment to excellence, flexibility, and faith-based education for every learner.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-warm-bg">
        <div className="container text-center">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mb-10 scroll-reveal">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Cross, title: "Faith", desc: "Christ at the center of all we do" },
              { icon: BookOpen, title: "Excellence", desc: "Pursuing the highest academic standards" },
              { icon: Heart, title: "Compassion", desc: "Caring for every learner's journey" },
              { icon: Target, title: "Purpose", desc: "Guiding students to discover their calling" },
            ].map((v, i) => (
              <div key={v.title} className="scroll-reveal bg-card rounded-xl p-6 shadow-md" style={{ transitionDelay: `${i * 0.1}s` }}>
                <v.icon className="h-8 w-8 text-accent mx-auto mb-3" />
                <h3 className="font-heading text-lg font-bold text-foreground mb-1">{v.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
