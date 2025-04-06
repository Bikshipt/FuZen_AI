import { useState } from "react";
import { Button } from "@/components/ui/button";
import PortfolioItem from "@/components/ui/PortfolioItem";

type Category = "all" | "ai" | "website" | "branding";

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: Category;
  categoryLabel: string;
  categoryColor: string;
  imageSrc: string;
  imageAlt: string;
}

const projects: PortfolioProject[] = [
  {
    id: "ecommerce-ai",
    title: "E-commerce AI Analytics",
    description: "Customer behavior prediction and inventory optimization system.",
    category: "ai",
    categoryLabel: "AI Solution",
    categoryColor: "text-primary",
    imageSrc: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    imageAlt: "AI-powered analytics dashboard for e-commerce"
  },
  {
    id: "virtual-showroom",
    title: "Virtual Showroom",
    description: "Interactive 3D experience for automotive product exploration.",
    category: "website",
    categoryLabel: "3D Website",
    categoryColor: "text-secondary",
    imageSrc: "https://images.unsplash.com/photo-1616077168079-7e09a677fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    imageAlt: "3D virtual showroom for automotive company"
  },
  {
    id: "nexgen-identity",
    title: "NexGen Identity",
    description: "Complete brand identity system for technology startup.",
    category: "branding",
    categoryLabel: "Branding",
    categoryColor: "text-accent",
    imageSrc: "https://images.unsplash.com/photo-1634942537034-2531766767d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Branding and identity design for tech startup"
  },
  {
    id: "healthassist-ai",
    title: "HealthAssist AI",
    description: "Intelligent chatbot for patient inquiries and appointment scheduling.",
    category: "ai",
    categoryLabel: "AI Solution",
    categoryColor: "text-primary",
    imageSrc: "https://images.unsplash.com/photo-1617440168937-c6497888079a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    imageAlt: "AI chatbot for healthcare provider"
  },
  {
    id: "fashion-configurator",
    title: "Fashion Configurator",
    description: "Interactive 3D product customization platform for fashion retailer.",
    category: "website",
    categoryLabel: "3D Website",
    categoryColor: "text-secondary",
    imageSrc: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    imageAlt: "3D product configurator for fashion brand"
  },
  {
    id: "culinary-canvas",
    title: "Culinary Canvas",
    description: "Brand identity and social media template system for restaurant chain.",
    category: "branding",
    categoryLabel: "Branding",
    categoryColor: "text-accent",
    imageSrc: "https://images.unsplash.com/photo-1600697230088-4992c83b2804?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Brand identity and social media kit for food business"
  }
];

interface FilterOption {
  label: string;
  value: Category;
}

const filterOptions: FilterOption[] = [
  { label: "All Projects", value: "all" },
  { label: "AI Solutions", value: "ai" },
  { label: "3D Websites", value: "website" },
  { label: "Branding", value: "branding" }
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-dark relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-accent bg-opacity-20 rounded-full text-accent text-sm font-semibold mb-4">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Featured Projects
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Explore our portfolio of innovative digital solutions created for clients across various industries.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center mb-10">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setActiveFilter(option.value)}
              className={`m-2 px-5 py-2 rounded-full text-white transition-colors duration-300 focus:outline-none ${
                activeFilter === option.value 
                  ? "bg-primary" 
                  : "bg-dark-lighter hover:bg-primary hover:text-white"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <PortfolioItem key={project.id} project={project} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" className="inline-flex items-center px-6 py-3 rounded-lg text-white bg-dark-lighter border border-slate-700 hover:bg-dark-lightest transition duration-300">
            View All Projects
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
}
