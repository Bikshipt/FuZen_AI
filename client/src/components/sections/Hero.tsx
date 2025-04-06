import { Button } from "@/components/ui/button";
import { scrollToElement } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-dark bg-opacity-80"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 animate-gradient-x"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-secondary/20 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          <span className="inline-block px-4 py-1.5 bg-primary bg-opacity-20 rounded-full text-primary text-sm font-semibold mb-6">
            The Future of Digital Services
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 max-w-4xl">
            Transform Your Business With <span className="gradient-text">Futuristic SaaS</span> Solutions
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl">
            We craft AI-powered tools, immersive websites, and premium design solutions to elevate your brand in the digital landscape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={() => scrollToElement("contact")}
              className="gradient-btn text-white px-8 py-3 rounded-lg font-medium shadow-lg text-center"
            >
              Start Your Project
            </Button>
            <Button 
              onClick={() => scrollToElement("services")}
              variant="outline"
              className="bg-dark-lighter border border-slate-700 text-white px-8 py-3 rounded-lg font-medium shadow-lg hover:bg-dark-lightest transition duration-300 text-center"
            >
              Explore Services
            </Button>
          </div>
          
          <div className="mt-16 relative w-full max-w-4xl">
            <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl border border-slate-700">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="AI-powered dashboard interface" 
                className="w-full h-auto"
                width="1280"
                height="720"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-primary rounded-lg opacity-20 animate-pulse-slow"></div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-accent rounded-lg opacity-20 animate-pulse-slow"></div>
          </div>
        </div>
      </div>
      
      <div className="custom-shape-divider">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
    </section>
  );
}
