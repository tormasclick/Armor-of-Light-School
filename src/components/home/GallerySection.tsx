import { useScrollReveal } from "@/hooks/useScrollReveal";
import heroClassroom from "@/assets/hero-classroom.jpg";
import onlineLearning from "@/assets/online-learning.jpg";
import athleteStudying from "@/assets/athlete-studying.jpg";
import teacherMentoring from "@/assets/teacher-mentoring.jpg";
import collaborativeLearning from "@/assets/collaborative-learning.jpg";

const images = [
  { src: heroClassroom, alt: "Classroom learning environment" },
  { src: onlineLearning, alt: "Online class in progress" },
  { src: athleteStudying, alt: "Athlete balancing sports and studies" },
  { src: teacherMentoring, alt: "Teacher mentoring a student" },
  { src: collaborativeLearning, alt: "Students collaborating on a project" },
];

const GallerySection = () => {
  const ref = useScrollReveal();

  return (
    <section className="section-padding" ref={ref}>
      <div className="container">
        <div className="text-center scroll-reveal mb-10">
          <span className="font-body text-sm uppercase tracking-widest text-accent font-semibold">
            Our Environment
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-primary mt-2">
            Learning Environment Gallery
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 scroll-reveal">
          {images.map((img, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-xl ${i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 aspect-square"
                loading="lazy"
                width={400}
                height={400}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
