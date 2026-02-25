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
  ClipboardList,
  ShieldCheck,
  UserCircle,
  HeartPulse,
  Stethoscope,
  MessageSquare,
  Bell,
  Activity
} from 'lucide-react';

export default function HealthcareServices() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Unified Data Understanding",
      description: "Fuse clinical notes, lab images, and voice logs into a single analytical view.",
      icon: <ClipboardList className="w-12 h-12" />
    },
    {
      title: "Secure, Compliant Workflows",
      description: "Built-in governance for HIPAA and life-sciences regulations.",
      icon: <ShieldCheck className="w-12 h-12" />
    },
    {
      title: "AI-Driven Assistants",
      description: "Empower care teams with on-demand virtual specialists and autonomous triage bots.",
      icon: <UserCircle className="w-12 h-12" />
    },
    {
      title: "Outcome-Oriented Solutions",
      description: "From back-office efficiency to frontline patient engagement.",
      icon: <HeartPulse className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Optimized Clinical Workflows",
      description: "Auto-route cases, summarize charts, and flag critical labs.",
      image: "/healthcare/Optimized Clinical Workflows.png",
      link: "http://optimized-clinical-workflows.rsnacloudconnect.com/",
      isBlurred: true
    },
    {
      title: "Improved Patient Engagement",
      description: "Personalized reminders, multilingual chatbots, and virtual check-ins.",
      image: "/healthcare/Improved Patient Engagement.png",
      link: "https://medical-speech-to-speech.rsnacloudconnect.com/",
      isBlurred: false
    },
    {
      title: "Patient Assistance",
      description: "Voice-activated symptom checkers and discharge planners.",
      image: "/healthcare/Patient Assistance.png",
      link: "https://medical-speech-to-speech.rsnacloudconnect.com/",
      isBlurred: true
    },
    {
      title: "Mental Health Assistant",
      description: "AI-powered voice assistant providing mental health support, mood tracking, and coping strategies",
      image: "/healthcare/mental-health-assistant.png",
      link: "https://convoai-mindseed.reallytics.ai/",
      isBlurred: false
    },
    {
      title: "Pharmacovigilance",
      description: "Monitor safety signals across unstructured reports and social chatter.",
      image: "/healthcare/Pharmaco-vigilance.png",
      link: "https://medical-speech-to-speech.rsnacloudconnect.com/",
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
            src="/healthcare/Healthcare & Life Sciences Landing Page.png" 
            alt="Healthcare services background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A2559]/50 to-[#0D3180]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2n+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Reinvent patient care and research with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Amazon Nova's AI powerhouse
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Transform healthcare delivery with AI solutions that enhance clinical outcomes,
              streamline operations, and improve patient experiences.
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
        title="Healthcare AI Capabilities"
        description="Our platform delivers transformative solutions for modern healthcare challenges."
        features={features}
      />
      
      <UseCasesSection 
        title="Healthcare Use Cases"
        description="See how Nova's AI is revolutionizing patient care, clinical operations, and medical research."
        useCases={useCases.filter(useCase => !useCase.isBlurred)} // Only show non-blurred by default
        allUseCases={useCases} // Pass all use cases for potential expansion
      />

      <Footer />
    </main>
  );
}