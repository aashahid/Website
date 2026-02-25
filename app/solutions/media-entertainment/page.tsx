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
  Film,
  Users,
  Sliders,
  Zap,
  Image as ImageIcon,
  Scissors,
  MessageSquare,
  Star
} from 'lucide-react';

export default function MediaEntertainment() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Rich Media Intelligence",
      description: "Analyze video, audio, and text to extract storylines and audience sentiment.",
      icon: <Film className="w-12 h-12" />
    },
    {
      title: "Seamless Collaboration",
      description: "Auto-generate scripts, storyboards, or sound cues—built for teams.",
      icon: <Users className="w-12 h-12" />
    },
    {
      title: "Dynamic Personalization",
      description: "Tailor experiences on the fly with real-time AI recommendations.",
      icon: <Sliders className="w-12 h-12" />
    },
    {
      title: "End-to-End Automation",
      description: "From archiving dusty archives to live performance enhancements.",
      icon: <Zap className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Archive Understanding",
      description: "Auto-tag and index legacy footage for instant retrieval.",
      image: "/media/Archive Understanding.png",
      link: "http://scene-sense-video-understanding.rsnacloudconnect.com/",
      isBlurred: false
    },
    {
      title: "Image Generation",
      description: "Produce concept art, set designs, or promotional visuals in minutes.",
      image: "/media/Image Generation.png",
      link: "http://image-generation.reallytics.ai/",
      isBlurred: true
    },
    {
      title: "Automated Editing",
      description: "AI-powered rough cuts, highlight reels, and audio mastering.",
      image: "/media/Automated Editing.png",
      link: "http://image-generation.reallytics.ai/",
      isBlurred: true
    },
    {
      title: "Audience Engagement",
      description: "Deliver next-best-view suggestions, custom trailers, and chatbot fan experiences.",
      image: "/media/Audience Engagement and Personalization.png",
      link: "http://retail-content-generator.reallytics.ai/",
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
            src="/media/Media and Entertainment.png" 
            alt="Media & Entertainment background"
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
              Elevate content creation and audiences with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Nova's creative AI
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Transform media production and audience experiences with AI solutions that enhance creativity,
              streamline workflows, and deliver personalized content at scale.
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
        title="Media & Entertainment AI Capabilities"
        description="Our platform delivers cutting-edge solutions for content creation and audience engagement."
        features={features}
      />
      
      <UseCasesSection 
        title="Media & Entertainment Use Cases"
        description="See how Nova's AI is revolutionizing content production and audience experiences."
        useCases={useCases.filter(useCase => !useCase.isBlurred)} // Only show non-blurred by default
        allUseCases={useCases} // Pass all use cases for potential expansion
      />

      <Footer />
    </main>
  );
}