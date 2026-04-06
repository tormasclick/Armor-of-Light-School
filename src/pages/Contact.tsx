import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { getWhatsAppUrl, PHONE_NUMBER, PHONE_LINK } from "@/lib/whatsapp";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const ref = useScrollReveal();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "We'll get back to you soon. You can also reach us on WhatsApp for a faster response." });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="pt-20" ref={ref}>
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <div className="container scroll-reveal">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
            We'd love to hear from you. Reach out via WhatsApp, phone, or the form below.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div className="scroll-reveal space-y-6">
              <h2 className="font-heading text-2xl font-bold text-primary">Get in Touch</h2>

              <a href={PHONE_LINK} className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">Phone</p>
                  <p className="font-body text-sm text-muted-foreground">{PHONE_NUMBER}</p>
                </div>
              </a>

              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-[hsl(142,70%,45%)]/10 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-[hsl(142,70%,45%)]" />
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">WhatsApp</p>
                  <p className="font-body text-sm text-muted-foreground">Chat with admissions</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">Email</p>
                  <p className="font-body text-sm text-muted-foreground">info@armoroflightschool.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">Location</p>
                  <p className="font-body text-sm text-muted-foreground">Kenya</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="scroll-reveal" style={{ transitionDelay: "0.2s" }}>
              <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 shadow-md space-y-4">
                <h3 className="font-heading text-xl font-bold text-primary mb-2">Send Us a Message</h3>
                <Input
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="font-body"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="font-body"
                />
                <Input
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="font-body"
                />
                <Textarea
                  placeholder="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  required
                  className="font-body"
                />
                <Button type="submit" variant="gold" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-12 scroll-reveal rounded-xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.35853743783!2d36.68218435!3d-1.3028617999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Armor of Light School location on Google Maps"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
