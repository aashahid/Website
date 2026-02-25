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
  Cpu,
  Headphones,
  Bot,
  Shield,
  HardHat,
  Activity,
  Database,
  Gauge,
  ArrowRight
} from 'lucide-react';

export default function EnergyOilGas() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Sensor & Image Fusion",
      description: "Combine SCADA feeds, drone imagery, and maintenance logs into unified insights.",
      icon: <Cpu className="w-12 h-12" />
    },
    {
      title: "Conversational Ops Support",
      description: "Voice assistants guide technicians through SOPs and emergency protocols.",
      icon: <Headphones className="w-12 h-12" />
    },
    {
      title: "Autonomous Field Agents",
      description: "Schedule inspections, order parts, and file compliance reports automatically.",
      icon: <Bot className="w-12 h-12" />
    },
    {
      title: "Risk & Safety Intelligence",
      description: "Real-time anomaly detection and hazard prediction.",
      icon: <Shield className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "AI-Powered Utility Call Center",
      description: "Natural-language troubleshooting and outage triage.",
      image: "/energy/AI Powered utility call center.png",
      link: "",
      isBlurred: false
    },
    {
      title: "Predictive Maintenance",
      description: "Forecast equipment failures before they happen.",
      image: "/energy/Predictive Maintenance.png",
      link: "http://predictive-maintenance.reallytics.ai/",
      isBlurred: true
    },
    {
      title: "Exploratory Data Analysis",
      description: "Self-service AI queries on production, geology, and market datasets.",
      image: "/energy/Exploratory Data .png",
      link: "http://exploratory-data-analysis.reallytics.ai/",
      isBlurred: true
    },
    {
      title: "Equipment Monitoring",
      description: "Continuous condition assessment via multi-modal analytics.",
      image: "/energy/Equipment Monitoring.png",
      link: "http://equipment-monitoring.reallytics.ai/",
      isBlurred: true
    },
    {
      title: "Safety Management",
      description: "Proactive incident prediction and compliance audit automation.",
      image: "/energy/Safety Management.png",
      link: "http://safety-management.reallytics.ai/",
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
            src="/energy/Energy Oil and Gas.png" 
            alt="Energy & Oil/Gas background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2559]/50 to-[#0D3180]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA6LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 top-36 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Power your upstream & downstream with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                predictive AI
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Transform energy operations with AI solutions that enhance safety, 
              optimize maintenance, and improve decision-making across the value chain.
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
        title="Energy & Oil/Gas AI Capabilities"
        description="Our platform delivers intelligent solutions for modern energy challenges."
        features={features}
      />
      
      <UseCasesSection 
        title="Energy Industry Use Cases"
        description="See how Nova's AI is revolutionizing exploration, production, and operations."
        useCases={useCases.filter(useCase => !useCase.isBlurred)} // Only show non-blurred by default
        allUseCases={useCases} // Pass all use cases for potential expansion
      />

      <Footer />
    </main>
  );
}