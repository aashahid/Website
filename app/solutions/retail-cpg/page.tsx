"use client";

import { useEffect, useState } from 'react';
import { motion } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Image from 'next/image';
import FeaturesSection from '@/components/FeaturesSection';
import UseCasesSection from '@/components/UseCasesSection';
import { 
  ArrowRight, 
  ShoppingCart,
  Globe,
  BarChart2,
  TrendingUp,
  FileText,
  User,
  Package,
  ClipboardList
} from 'lucide-react';

export default function RetailCPG() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Product-Aware Language",
      description: "Auto-generate descriptions that capture every SKU's nuance.",
      icon: <FileText className="w-12 h-12" />
    },
    {
      title: "Localization at Scale",
      description: "Translate and adapt content for global audiences in context.",
      icon: <Globe className="w-12 h-12" />
    },
    {
      title: "Real-Time Stock Intelligence",
      description: "Connector bots feed Nova live inventory and sales data.",
      icon: <BarChart2 className="w-12 h-12" />
    },
    {
      title: "Predictive Analytics",
      description: "Demand forecasts that keep shelves stocked—and margins high.",
      icon: <TrendingUp className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Product Content Generation",
      description: "30s copy + auto translations for every SKU.",
      image: "/retail/Product Content Generation and Localization.png",
      link: "http://product-ad-generation.reallytics.ai/",
      isBlurred: false
    },
    {
      title: "Personalized Shopping Experiences",
      description: "Chatbot stylists, voice-activated search, and tailored promos.",
      image: "/retail/Personalized Shopping Experiences.png",
      link: "http://personalized-shopping-experiences.reallytics.ai/",
      isBlurred: true
    },
    {
      title: "Inventory Management",
      description: "AI-driven reorder alerts, supplier scorecards, and anomaly detection.",
      image: "/retail/Inventory Management.png",
      link: "http://inventory-management.rsnacloudconnect.com/",
      isBlurred: true
    },
    {
      title: "Demand Forecasting",
      description: "Real-time demand models, scenario planning, and automated replenishment.",
      image: "/retail/Demand Forecasting.png",
      link: "http://inventory-management.rsnacloudconnect.com/",
      isBlurred: true 
    }
  ];

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A2559] to-[#0D3180] text-white min-h-[600px] relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/retail/Retail and CPG.png" 
            alt="Retail & CPG background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2559]/50 to-[#0D3180]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA6LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Deliver next-level shopping experiences with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                AI-powered insights
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Transform retail operations and customer engagement with Nova's solutions 
              for inventory intelligence, personalized commerce, and demand forecasting.
            </p>
            <Button 
              size="lg"
              className="bg-white text-[#0A2559] hover:bg-white/90 flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      <FeaturesSection 
        title="Retail & CPG AI Capabilities"
        description="Our platform delivers intelligent solutions for modern retail challenges."
        features={features}
      />
      
      <UseCasesSection 
        title="Retail Use Cases"
        description="See how Nova's AI is revolutionizing retail operations and customer experiences."
        useCases={useCases.filter(useCase => !useCase.isBlurred)} // Only show non-blurred by default
        allUseCases={useCases} // Pass all use cases for potential expansion
      />

      <Footer />
    </main>
  );
}