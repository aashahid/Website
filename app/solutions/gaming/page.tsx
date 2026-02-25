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
  Image as ImageIcon,
  FileText,
  Headphones,
  BarChart2,
  Cpu,
  ArrowRight
} from 'lucide-react';

export default function Gaming() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Asset Creation Engine",
      description: "Generate textures, concept art, and level mock-ups in minutes.",
      icon: <ImageIcon className="w-12 h-12" />
    },
    {
      title: "Narrative & Dialogue Co-Author",
      description: "Auto-script character lines, quest descriptions, and lore.",
      icon: <FileText className="w-12 h-12" />
    },
    {
      title: "Voice-Driven Testing",
      description: "Conversational agents run playtests, gather feedback, and tag bugs.",
      icon: <Headphones className="w-12 h-12" />
    },
    {
      title: "Player Engagement Intelligence",
      description: "Model churn risk, personalize in-game offers, and optimize retention loops.",
      icon: <BarChart2 className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "AI-Driven Game Development",
      description: "From rapid prototyping to live-ops content feeds—unlock fully automated workflows.",
      image: "/gaming/AI Driven Game Development.png",
      link: "http://gaming.reallytics.ai/",
      isBlurred: false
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
            src="/gaming/Gaming.png" 
            alt="Gaming industry background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2559]/50 to-[#0D3180]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA6LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 top-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Accelerate your game pipeline with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Nova's AI companion
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Revolutionize game development with AI solutions that enhance creativity, 
              automate workflows, and optimize player experiences.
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
        title="Gaming AI Capabilities"
        description="Our platform delivers cutting-edge solutions for modern game development."
        features={features}
      />
      
      <UseCasesSection 
        title="Gaming Use Cases"
        description="See how Nova's AI is transforming the game development lifecycle."
        useCases={useCases.filter(useCase => !useCase.isBlurred)} // Only show non-blurred by default
        allUseCases={useCases} // Pass all use cases for potential expansion
      />

      <Footer />
    </main>
  );
}