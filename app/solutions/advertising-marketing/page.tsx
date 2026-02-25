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
  Lightbulb,
  Shield,
  RefreshCw,
  Users,
  Image as ImageIcon,
  PenTool,
  Layout
} from 'lucide-react';

export default function AdvertisingMarketing() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Creative Co-Pilot",
      description: "From headline ideation to full campaign storyboards—generate assets in a snap.",
      icon: <Lightbulb className="w-12 h-12" />
    },
    {
      title: "Brand-Safe Automation",
      description: "Ensure every output aligns with your voice and compliance guardrails.",
      icon: <Shield className="w-12 h-12" />
    },
    {
      title: "Real-Time Adaptation",
      description: "Optimize creatives on the fly based on performance signals.",
      icon: <RefreshCw className="w-12 h-12" />
    },
    {
      title: "Collaborative Workflows",
      description: "Seamlessly involve designers, strategists, and approval chains.",
      icon: <Users className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Marketing Asset Creation",
      description: "AI-generated banners, copy variations, and video snippets.",
      image: "/advertising/Marketing Asset Creation.png",
      link: "http://product-ad-generation.reallytics.ai/"
    },
    {
      title: "Creative Concept Development",
      description: "Brainstorm new angles, personas, and campaign themes.",
      image: "/advertising/Creative Concept Development.png",
      link: "http://creative-content-development.rsnacloudconnect.com/"
    }
  ];

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A2559] to-[#0D3180] min-h-[600px] text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/advertising/Advertising and Marketing.png" 
            alt="Advertising & Marketing background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2559]/50 to-[#0D3180]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA6LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 top-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Ignite your campaigns with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Nova's data-driven creativity
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Transform your marketing with AI solutions that enhance creativity,
              automate production, and optimize performance in real-time.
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
        title="Advertising & Marketing AI Capabilities"
        description="Our platform delivers cutting-edge solutions for campaign creation and optimization."
        features={features}
      />
      
      {/* <UseCasesSection 
        title="Advertising Use Cases"
        description="See how Nova's AI is revolutionizing campaign development and execution."
        useCases={useCases}
      /> */}


      <Footer />
    </main>
  );
}