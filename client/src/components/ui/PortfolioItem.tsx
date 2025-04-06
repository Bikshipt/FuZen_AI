import { ArrowRight } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  categoryColor: string;
  imageSrc: string;
  imageAlt: string;
}

interface PortfolioItemProps {
  project: Project;
}

export default function PortfolioItem({ project }: PortfolioItemProps) {
  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-xl">
        <img 
          src={project.imageSrc}
          alt={project.imageAlt}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          width="400"
          height="300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-end">
          <div className="p-6">
            <span className={`${project.categoryColor} text-sm font-semibold`}>{project.categoryLabel}</span>
            <h3 className="text-xl font-bold text-white mt-2">{project.title}</h3>
            <p className="text-slate-300 mt-2">{project.description}</p>
            <a href="#" className={`mt-4 inline-flex items-center ${project.categoryColor} font-medium`}>
              View Project
              <ArrowRight className="h-5 w-5 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
