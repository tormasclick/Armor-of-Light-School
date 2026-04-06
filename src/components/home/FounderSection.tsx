import { useScrollReveal } from "@/hooks/useScrollReveal";
import founderImg from "@/assets/founder-portrait.png";

const FounderSection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding" ref={ref}>
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="scroll-reveal order-2 md:order-1">
            <img
              src={founderImg}
              alt="Ezekiel (John) Oima, Founder of Armor of Light School"
              className="rounded-xl shadow-lg w-full max-w-sm mx-auto object-cover aspect-[3/4]"
              loading="lazy"
              width={800}
              height={1024}
            />
          </div>
          <div className="scroll-reveal order-1 md:order-2" style={{ transitionDelay: "0.2s" }}>
            <span className="font-body text-sm uppercase tracking-widest text-accent font-semibold">
              A Message From Our Founder
            </span>
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2 mb-6">
              Ezekiel (John) Oima
            </h2>
            <blockquote className="font-body text-muted-foreground leading-relaxed italic border-l-4 border-accent pl-4">
              "Education is more than academics; it is about shaping character, nurturing purpose, and preparing young minds to shine as lights in the world. Armor of Light School was created to provide students with flexible, faith-based education that adapts to the needs of modern learners while maintaining strong moral foundations."
            </blockquote>
            <p className="font-body text-muted-foreground leading-relaxed mt-4">
              Our mission is to empower learners of all ages to pursue knowledge, develop their talents, and walk confidently in their calling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
