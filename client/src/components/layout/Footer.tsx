import { Link } from "wouter";
import { Twitter, Linkedin, Instagram, Github } from "lucide-react";

interface FooterLink {
  name: string;
  href: string;
}

const serviceLinks: FooterLink[] = [
  { name: "AI Agents", href: "#" },
  { name: "Process Automation", href: "#" },
  { name: "3D Websites", href: "#" },
  { name: "AR/VR Solutions", href: "#" },
  { name: "Branding Kits", href: "#" },
  { name: "UI/UX Design", href: "#" },
];

const companyLinks: FooterLink[] = [
  { name: "About Us", href: "#" },
  { name: "Portfolio", href: "#" },
  { name: "Careers", href: "#" },
  { name: "Blog", href: "#" },
  { name: "Testimonials", href: "#" },
  { name: "Contact", href: "#" },
];

const legalLinks: FooterLink[] = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
  { name: "Cookie Policy", href: "#" },
  { name: "GDPR Compliance", href: "#" },
  { name: "License", href: "#" },
];

const socialLinks = [
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "GitHub", icon: Github, href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-dark relative pt-16 pb-10">
      <div className="custom-shape-divider" style={{ transform: "rotate(180deg)", top: 0, bottom: "auto" }}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center mb-6">
              <span className="text-2xl font-bold gradient-text">Futura AI</span>
            </Link>
            <p className="text-slate-400 mb-6">
              Transforming digital experiences with AI-powered solutions, immersive websites, and premium design services.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  className="text-slate-400 hover:text-primary transition-colors duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Futura AI. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <p className="text-slate-500 text-sm">
                Designed and developed with <span className="text-red-500">❤</span> by Futura AI Team
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
