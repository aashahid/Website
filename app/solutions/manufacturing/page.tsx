"use client";

import { useEffect, useState } from 'react';
import { motion } from '@/lib/motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Image from 'next/image';
import FeaturesSection from '@/components/FeaturesSection';
import UseCasesSection from '@/components/UseCasesSection';
import { 
  Eye,
  Headphones,
  Warehouse,
  Zap,
  Wrench,
  CheckCircle,
  Truck
} from 'lucide-react';

export default function ManufacturingServices() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Visual QA Inspection",
      description: "Auto-detect defects on the line via image-analysis pipelines.",
      icon: <Eye className="w-12 h-12" />
    },
    {
      title: "Connected-Worker Assistants",
      description: "Voice-guided assembly instructions and maintenance checklists.",
      icon: <Headphones className="w-12 h-12" />
    },
    {
      title: "Supply-Chain Orchestration",
      description: "Autonomous reorders, capacity planning, and exception handling.",
      icon: <Warehouse className="w-12 h-12" />
    },
    {
      title: "Energy & Cost Optimization",
      description: "AI-driven tuning of process parameters for yield maximization.",
      icon: <Zap className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Predictive Maintenance",
      description: "Foresee machine wear, schedule downtime, and extend asset life.",
      image: "/manufacturing/Predictive Maintenance Manufacturing.png",
      link: "http://predictive-maintenance-industrial.reallytics.ai/"
    },
    {
      title: "Quality Control",
      description: "Zero-touch defect detection and root-cause summarization.",
      image: "/manufacturing/Quality Control.png",
      link: "http://quality-control.reallytics.ai/"
    },
    {
      title: "Supply Chain Optimization",
      description: "Dynamic routing, vendor scorecards, and inventory buffers.",
      image: "/manufacturing/Supply Chain Optimization.png",
      link: "http://supply-chain-opt.reallytics.ai/"
    }
  ];

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#1A3A1F] to-[#2A5C2F] min-h-[600px] text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/manufacturing/Manufacturing and Industrial.png" 
            alt="Manufacturing services background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1A3A1F]/50 to-[#2A5C2F]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA6LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 top-60 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Optimize every production line with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">
                real-time AI insights
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Revolutionize manufacturing with AI solutions that enhance quality control,
              streamline operations, and maximize production efficiency.
            </p>
          </motion.div>
        </div>
      </section>

      <FeaturesSection 
        title="Industrial AI Capabilities"
        description="Our platform delivers cutting-edge solutions for modern manufacturing challenges."
        features={features}
      />
      
      {/* <UseCasesSection 
        title="Key Use Cases"
        description="See how Nova's AI is transforming industrial operations at every level."
        useCases={useCases}
      /> */}

      <Footer />
    </main>
  );
}