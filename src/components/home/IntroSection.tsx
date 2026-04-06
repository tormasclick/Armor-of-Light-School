import { useScrollReveal } from "@/hooks/useScrollReveal";
import onlineLearning from "@/assets/online-learning.jpg";

const IntroSection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding bg-warm-bg" ref={ref}>
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="scroll-reveal">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mb-6">
              Our Vision for Education
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Armor of Light School was founded to create a learning environment where students grow academically, spiritually, and personally. Our flexible hybrid education model allows learners to pursue their dreams while receiving world-class education.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Whether your child thrives in a classroom, learns best at home, or balances education with athletics, we have a program designed just for them.
            </p>
          </div>
          <div className="scroll-reveal" style={{ transitionDelay: "0.2s" }}>
            <img
              src={onlineLearning}
              alt="Student attending online classes from home"
              className="rounded-xl shadow-lg w-full object-cover aspect-[4/3]"
              loading="lazy"
              width={800}
              height={600}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
