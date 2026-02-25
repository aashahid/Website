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
  LineChart, 
  Shield, 
  Brain,
  MessageSquareMore,
  Bot,
  Target,
  Banknote,
  BarChart3,
  ShieldAlert
} from 'lucide-react';

export default function FinancialServices() {
  const [mounted, setMounted] = useState(false);
  const [visibleUseCases, setVisibleUseCases] = useState(3); // Show all by default, but we'll use this for expansion if needed

  useEffect(() => {
    setMounted(true);
  }, []);
  const features = [
    {
      title: "Multi-Modal Mastery",
      description: "Ingest and generate text, images, even audio to unify disparate data streams.",
      icon: <LineChart className="w-12 h-12" />
    },
    {
      title: "Conversational Intelligence",
      description: "Leverage built-in voice agents for natural, context-aware client interactions.",
      icon: <MessageSquareMore className="w-12 h-12" /> 
    },
    {
      title: "Autonomous AI Agents",
      description: "Orchestrate complex workflows—from data gathering to decisioning—automatically.",
      icon: <Bot className="w-12 h-12" />
    },
    {
      title: "Industry-First Focus",
      description: "Tackle the highest-impact finance challenges head-on.",
      icon: <Target className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Insurance Underwriting",
      description: "Automate risk scoring and policy recommendations in seconds.",
      image: "/financial/Insurance Underwriting.png",
      link: "http://insurance-underwriting.rsnacloudconnect.com/",
      isBlurred: false
    },
    {
      title: "Investment Analysis",
      description: "Generate real-time portfolio insights, forecasts, and visual reports.",
      image: "/financial/Investment Analysis.png",
      link: "http://investment-analysis.reallytics.ai/",
      isBlurred: true
    },
    {
      title: "Fraudulent Payment Detection",
      description: "Spot anomalies instantly with AI-driven pattern recognition.",
      image: "/financial/Fraudulent Payment Detection.png",
      link: "http://fraudulent-assistant.reallytics.ai/",
      isBlurred: true
    }
  ];

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A2559] to-[#0D3180] text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/financial/Financial Services Landing Page.png" 
            alt="Financial services background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2559]/50 to-[#0D3180]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Supercharge your finance ops with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Amazon Nova's next-gen AI
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Transform your financial operations with cutting-edge AI solutions that drive efficiency,
              reduce risk, and unlock new opportunities.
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
        title="Supercharge your finance ops with Amazon Nova's next-gen AI"
        description="Our AI-powered platform delivers comprehensive solutions for modern healthcare challenges."
        features={features}
      />
      
      <UseCasesSection 
        title="Financial Services Use Cases"
        description="See how Amazon Nova's AI solutions are revolutionizing financial operations, risk management, and customer experiences across the industry."
        useCases={useCases.filter(useCase => !useCase.isBlurred)} // Only show non-blurred by default
        allUseCases={useCases} // Pass all use cases for potential expansion
      />

      <Footer />
    </main>
  );
}