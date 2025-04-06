import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { scrollToElement } from "@/lib/utils";

interface ServiceFeature {
  text: string;
}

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

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className={`bg-dark-lighter p-8 rounded-2xl border border-slate-700/50 ${service.hoverBorder} transition-all duration-300 group`}>
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradientFrom} ${service.gradientTo} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <service.icon className={`h-8 w-8 ${service.iconColor}`} />
      </div>
      <h3 className="text-xl font-bold mb-3">{service.title}</h3>
      <p className="text-slate-400 mb-5">
        {service.description}
      </p>
      <ul className="space-y-2 mb-6">
        {service.features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm text-slate-300">
            <Check className={`h-5 w-5 ${service.linkColor} mr-2`} />
            {feature}
          </li>
        ))}
      </ul>
      <Button 
        onClick={() => scrollToElement("contact")}
        variant="link" 
        className={`inline-flex items-center ${service.linkColor} font-medium p-0 h-auto`}
      >
        Learn more
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </Button>
    </div>
  );
}
