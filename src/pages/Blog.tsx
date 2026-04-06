import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    slug: "benefits-of-hybrid-learning",
    title: "Benefits of Hybrid Learning for Modern Students",
    excerpt: "Discover how combining online and in-person education creates a more flexible, effective, and personalized learning experience for students of all ages.",
    date: "April 2, 2026",
    category: "Hybrid Learning",
  },
  {
    slug: "how-homeschooling-works",
    title: "How Homeschooling Works: A Complete Guide for Parents",
    excerpt: "Everything you need to know about starting homeschooling in Kenya, from curriculum selection to daily schedules and assessment methods.",
    date: "March 25, 2026",
    category: "Homeschooling",
  },
  {
    slug: "preparing-for-kcse",
    title: "Preparing for KCSE Exams: Tips for Success",
    excerpt: "Proven strategies and study techniques to help students achieve their best results in the Kenya Certificate of Secondary Education examinations.",
    date: "March 18, 2026",
    category: "Exam Preparation",
  },
  {
    slug: "online-education-athletes",
    title: "Online Education for Athletes: Balancing Sports and Studies",
    excerpt: "Learn how student-athletes can maintain academic excellence while pursuing competitive sports through flexible online education programs.",
    date: "March 10, 2026",
    category: "Online Education",
  },
];

const Blog = () => {
  const ref = useScrollReveal();

  return (
    <div className="pt-20" ref={ref}>
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <div className="container scroll-reveal">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">Blog & Resources</h1>
          <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
            Insights, tips, and guidance on education, homeschooling, and student success.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container max-w-4xl">
          <div className="grid gap-8">
            {posts.map((post, i) => (
              <article
                key={post.slug}
                className="scroll-reveal bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <span className="inline-block font-body text-xs font-semibold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full mb-3">
                  {post.category}
                </span>
                <h2 className="font-heading text-xl md:text-2xl font-bold text-primary mb-2">{post.title}</h2>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="font-body text-sm text-accent font-medium flex items-center gap-1 cursor-pointer hover:underline">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
