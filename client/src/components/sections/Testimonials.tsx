import { useState } from "react";
import TestimonialCard from "@/components/ui/TestimonialCard";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  position: string;
  company: string;
  avatarSrc: string;
  borderColor: string;
}

const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    quote: "The AI customer service agent has transformed our support operations. We've reduced response times by 85% while maintaining high customer satisfaction scores. The ROI has been extraordinary.",
    author: "Sarah Johnson",
    position: "CTO",
    company: "TechVenture",
    avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    borderColor: "border-primary/20"
  },
  {
    id: "testimonial-2",
    quote: "Our 3D virtual showroom has revolutionized how our customers interact with our products. Engagement times have doubled and conversion rates have increased by 40%. The team's expertise was invaluable.",
    author: "Mark Anderson",
    position: "Marketing Director",
    company: "AutoInnovate",
    avatarSrc: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    borderColor: "border-secondary/20"
  },
  {
    id: "testimonial-3",
    quote: "The branding package and Canva templates have given our small team the ability to produce professional marketing materials in minutes. It's been a game-changer for our growth strategy.",
    author: "Jennifer Lee",
    position: "Founder",
    company: "Bloom Boutique",
    avatarSrc: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    borderColor: "border-accent/20"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonials" className="py-20 bg-dark-lighter relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary bg-opacity-20 rounded-full text-primary text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Hear from businesses that have transformed their digital presence with our innovative solutions.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="testimonial-slider">
              {/* Only show the active testimonial for simplicity */}
              <TestimonialCard testimonial={testimonials[activeIndex]} />
            </div>
            <div className="flex justify-center mt-8">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full mx-1 ${
                    index === activeIndex ? "bg-primary" : "bg-slate-600"
                  }`}
                  aria-label={`View testimonial from ${testimonial.author}`}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-20">
          <h3 className="text-xl font-bold text-center mb-10">Trusted By Innovative Companies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            <div className="flex justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" alt="Microsoft" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-9 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" alt="Slack" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Shopify_logo_2018.svg" alt="Shopify" className="h-10 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex justify-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/Cisco_logo_blue_2016.svg" alt="Cisco" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
