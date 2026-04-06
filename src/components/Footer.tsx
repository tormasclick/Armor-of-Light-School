import { Link } from "react-router-dom";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { getWhatsAppUrl, PHONE_NUMBER, PHONE_LINK } from "@/lib/whatsapp";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Armor of Light School" className="h-12 w-auto" />
              <span className="font-heading text-lg font-bold">Armor of Light School</span>
            </div>
            <p className="text-primary-foreground/80 text-sm font-body leading-relaxed">
              Flexible Christ-Centered Education for Every Learner
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Programs", "About", "Admissions", "Blog", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  className="text-primary-foreground/80 hover:text-accent transition-colors text-sm font-body"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Programs</h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/80 font-body">
              <span>Online Schooling</span>
              <span>Homeschooling Support</span>
              <span>Exam Preparation</span>
              <span>Sports Academy</span>
              <span>Adult Education</span>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/80 font-body">
              <a href={PHONE_LINK} className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" /> {PHONE_NUMBER}
              </a>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> info@armoroflightschool.com
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Kenya
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60 font-body">
          © {new Date().getFullYear()} Armor of Light School. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
