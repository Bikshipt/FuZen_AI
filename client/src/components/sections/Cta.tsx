import { Button } from "@/components/ui/button";
import { scrollToElement } from "@/lib/utils";

export default function Cta() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 animate-gradient-x"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 bg-white bg-opacity-20 rounded-full text-white text-sm font-semibold mb-6">
            Get Started Today
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Transform Your <span className="gradient-text">Digital Presence?</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Let's create something extraordinary together. Our team of experts is ready to bring your vision to life with cutting-edge technology and creative excellence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              onClick={() => scrollToElement("contact")}
              className="gradient-btn text-white px-8 py-4 rounded-lg font-medium shadow-lg text-center"
            >
              Start Your Project
            </Button>
            <Button 
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-lg font-medium shadow-lg hover:bg-white/20 transition duration-300 text-center"
            >
              Schedule a Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
