import { Monitor, Palette, PaintBucket } from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  gradientFrom: string;
  gradientTo: string;
  hoverBorder: string;
  features: string[];
  linkColor: string;
}

const services: Service[] = [
  {
    id: "ai-agents",
    title: "AI Agents & Automation",
    description: "Custom AI solutions to automate workflows, enhance customer interactions, and drive efficiency across your organization.",
    icon: Monitor,
    iconColor: "text-white",
    gradientFrom: "from-primary",
    gradientTo: "to-secondary",
    hoverBorder: "hover:border-primary/50",
    features: [
      "Conversational AI Agents",
      "Process Automation Tools",
      "Predictive Analytics"
    ],
    linkColor: "text-primary"
  },
  {
    id: "3d-websites",
    title: "2D/3D Immersive Websites",
    description: "Captivating web experiences with cutting-edge animations, interactions, and immersive 3D elements that engage visitors.",
    icon: Palette,
    iconColor: "text-white",
    gradientFrom: "from-secondary",
    gradientTo: "to-accent",
    hoverBorder: "hover:border-secondary/50",
    features: [
      "Interactive 3D Elements",
      "WebGL Animations",
      "AR/VR Integrations"
    ],
    linkColor: "text-secondary"
  },
  {
    id: "design-kits",
    title: "Design Kits & Branding",
    description: "Professional design systems and brand identity packages that establish a cohesive visual presence across all touchpoints.",
    icon: PaintBucket,
    iconColor: "text-white",
    gradientFrom: "from-accent",
    gradientTo: "to-primary",
    hoverBorder: "hover:border-accent/50",
    features: [
      "Canva Template Kits",
      "Brand Identity Systems",
      "Marketing Collateral"
    ],
    linkColor: "text-accent"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-dark relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary bg-opacity-20 rounded-full text-primary text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Transformative Digital Solutions
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            We combine cutting-edge technology with creative expertise to deliver exceptional digital experiences that drive business growth.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
