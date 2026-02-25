"use client";

import { useEffect, useState } from 'react';
import { motion } from '@/lib/motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Image from 'next/image';
import FeaturesSection from '@/components/FeaturesSection';
import UseCasesSection from '@/components/UseCasesSection';
import { 
  Satellite,
  Navigation,
  Headset,
  ShieldCheck,
  Camera,
  Radar
} from 'lucide-react';

export default function AerospaceServices() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "High-Resolution Video Understanding",
      description: "Analyze test-flight footage, satellite imagery, and ground-station feeds.",
      icon: <Camera className="w-12 h-12" />
    },
    {
      title: "Autonomous Mission Planning",
      description: "Script flight plans, simulate trajectories, and optimize payloads.",
      icon: <Navigation className="w-12 h-12" />
    },
    {
      title: "Voice-Enabled Ops Support",
      description: "Cockpit assistants for checklists, alerts, and real-time advisories.",
      icon: <Headset className="w-12 h-12" />
    },
    {
      title: "Compliance & Safety Intelligence",
      description: "Auto-generate maintenance logs and regulatory filings.",
      icon: <ShieldCheck className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Video Understanding",
      description: "Automated object tracking, anomaly detection, and performance analytics from any aerial feed.",
      image: "/aerospace/Video Understanding.png",
      link: "http://video-understanding.reallytics.ai/"
    }
  ];

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] min-h-[500px] text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/aerospace/Aerospace.png" 
            alt="Aerospace services background"
            fill
            className="object-cover"
            quality={100}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/50 to-[#1E3A8A]/70"></div>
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
              Propel innovation skyward with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-400">
                Nova's aerospace AI
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Revolutionize aerospace operations with AI solutions that enhance mission success,
              improve safety, and optimize flight operations.
            </p>
          </motion.div>
        </div>
      </section>

      <FeaturesSection 
        title="Aerospace AI Capabilities"
        description="Our platform delivers cutting-edge solutions for modern aerospace challenges."
        features={features}
      />
      
      {/* <UseCasesSection 
        title="Key Use Cases"
        description="See how Nova's AI is transforming aerospace operations at every level."
        useCases={useCases}
      /> */}

      <Footer />
    </main>
  );
}