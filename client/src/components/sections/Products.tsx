import { Button } from "@/components/ui/button";
import ProductFeature from "@/components/ui/ProductFeature";
import { MessageSquare, ClipboardList, BarChart3, Box, MousePointer, Smartphone, Paintbrush, Layout, Wand2 } from "lucide-react";

interface Product {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  features: {
    icon: React.ElementType;
    title: string;
    description: string;
    bgColor: string;
    iconColor: string;
  }[];
  ctaText: string;
  order: "normal" | "reverse";
}

const products: Product[] = [
  {
    id: "ai-customer-service",
    title: "AI Customer Service Agents",
    description: "Intelligent automation for customer support that handles inquiries 24/7 with human-like conversations, reducing response times and support costs.",
    imageSrc: "https://images.unsplash.com/photo-1596920566403-2072ed25d7f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    imageAlt: "AI Customer Service Agent Interface",
    features: [
      {
        icon: MessageSquare,
        title: "Multi-channel Support",
        description: "Seamlessly integrates with website chat, email, and messaging platforms.",
        bgColor: "bg-primary-dark bg-opacity-20",
        iconColor: "text-primary"
      },
      {
        icon: ClipboardList,
        title: "Continuous Learning",
        description: "Improves over time by learning from customer interactions and feedback.",
        bgColor: "bg-primary-dark bg-opacity-20",
        iconColor: "text-primary"
      },
      {
        icon: BarChart3,
        title: "Analytics Dashboard",
        description: "Comprehensive insights into customer inquiries and sentiment analysis.",
        bgColor: "bg-primary-dark bg-opacity-20",
        iconColor: "text-primary"
      }
    ],
    ctaText: "Request Demo",
    order: "normal"
  },
  {
    id: "3d-website-builder",
    title: "3D Website Builder",
    description: "Create immersive web experiences with our drag-and-drop 3D website builder. No coding required – just your imagination and our powerful tools.",
    imageSrc: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    imageAlt: "3D Web Experience",
    features: [
      {
        icon: Box,
        title: "3D Model Library",
        description: "Extensive collection of pre-built 3D models and environments to choose from.",
        bgColor: "bg-secondary-dark bg-opacity-20",
        iconColor: "text-secondary"
      },
      {
        icon: MousePointer,
        title: "Interactive Elements",
        description: "Add clickable objects, animations, and interactive features with ease.",
        bgColor: "bg-secondary-dark bg-opacity-20",
        iconColor: "text-secondary"
      },
      {
        icon: Smartphone,
        title: "Mobile Optimized",
        description: "Automatically adapts to deliver immersive experiences on any device.",
        bgColor: "bg-secondary-dark bg-opacity-20",
        iconColor: "text-secondary"
      }
    ],
    ctaText: "Try Builder",
    order: "reverse"
  },
  {
    id: "canva-brand-kit",
    title: "Canva Brand Kit Creator",
    description: "Our AI-powered design assistant helps you create professional brand kits for Canva in minutes, ensuring consistent branding across all your marketing materials.",
    imageSrc: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Canva Brand Kit Creator",
    features: [
      {
        icon: Paintbrush,
        title: "Color Palette Generator",
        description: "AI-driven color scheme creation based on your brand personality.",
        bgColor: "bg-accent-dark bg-opacity-20",
        iconColor: "text-accent"
      },
      {
        icon: Layout,
        title: "Template Library",
        description: "Hundreds of pre-designed templates ready for your brand styling.",
        bgColor: "bg-accent-dark bg-opacity-20",
        iconColor: "text-accent"
      },
      {
        icon: Wand2,
        title: "One-Click Export",
        description: "Instant export to Canva with all brand assets organized and ready to use.",
        bgColor: "bg-accent-dark bg-opacity-20",
        iconColor: "text-accent"
      }
    ],
    ctaText: "Create Brand Kit",
    order: "normal"
  }
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-dark-lighter relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary bg-opacity-20 rounded-full text-secondary text-sm font-semibold mb-4">
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Cutting-Edge Digital Solutions
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Explore our suite of innovative products designed to help businesses thrive in the digital age.
          </p>
        </div>
        
        {products.map((product, index) => (
          <div key={product.id} className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className={`order-2 ${product.order === "normal" ? "md:order-1" : "md:order-2"}`}>
              <h3 className="text-2xl font-bold mb-4">{product.title}</h3>
              <p className="text-slate-300 mb-6">
                {product.description}
              </p>
              <ul className="space-y-4 mb-8">
                {product.features.map((feature, featureIndex) => (
                  <ProductFeature 
                    key={`${product.id}-feature-${featureIndex}`}
                    feature={feature}
                  />
                ))}
              </ul>
              <Button 
                className="gradient-btn text-white px-6 py-3 rounded-lg font-medium shadow-lg inline-block"
              >
                {product.ctaText}
              </Button>
            </div>
            <div className={`order-1 ${product.order === "normal" ? "md:order-2" : "md:order-1"} relative`}>
              <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl relative z-10">
                <img 
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  className="w-full h-auto"
                  width="800" 
                  height="600"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 w-40 h-40 bg-primary/20 rounded-full filter blur-xl"></div>
              <div className="absolute -top-5 -left-5 w-40 h-40 bg-secondary/20 rounded-full filter blur-xl"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
