"use client";

import { useEffect, useState } from 'react';
import { motion } from '@/lib/motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Image from 'next/image';
import FeaturesSection from '@/components/FeaturesSection';
import UseCasesSection from '@/components/UseCasesSection';
import { 
  Shield,
  MessageSquare,
  Search,
  FileText,
  AlertCircle,
  Calculator
} from 'lucide-react';

export default function GovernmentServices() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Secure, Sovereign AI",
      description: "Deploy on-premises or in VPCs to meet clearance and data-sovereignty needs.",
      icon: <Shield className="w-12 h-12" />
    },
    {
      title: "Conversational Public Service Bots",
      description: "Auto-answer FAQs on benefits, permits, and regulations.",
      icon: <MessageSquare className="w-12 h-12" />
    },
    {
      title: "Fraud & Risk Intelligence",
      description: "Monitor transactions, claims, and permits for illicit patterns.",
      icon: <Search className="w-12 h-12" />
    },
    {
      title: "Policy & Tax Analysis",
      description: "Summarize legislative texts, budget line items, and economic impacts.",
      icon: <FileText className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Fraud Detection",
      description: "Flag suspicious subsidies, grant misuse, and benefit overclaims.",
      image: "/government/Fraud Detection.png",
      link: "http://fraud-detection.rsnacloudconnect.com/"
    },
    {
      title: "Tax Assistant AI",
      description: "AI-driven filing help, real-time deduction recommendations, and audit prep.",
      image: "/government/Tax Assistant AI.png",
      link:"http://tax-ai.rsnacloudconnect.com/"
    }
  ];

  if (!mounted) return null;

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A2559] to-[#0D3180] min-h-[500px] text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/government/Government.png" 
            alt="Government services background"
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
              Deliver citizen-first services with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                trusted AI
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Transform government operations with secure AI solutions that improve public services,
              enhance compliance, and optimize resource allocation.
            </p>
          </motion.div>
        </div>
      </section>

      <FeaturesSection 
        title="Government AI Capabilities"
        description="Our platform delivers secure solutions tailored for public sector needs."
        features={features}
      />
      
      {/* <UseCasesSection 
        title="Government Use Cases"
        description="See how Nova's AI is improving public administration and citizen services."
        useCases={useCases}
      /> */}

      <Footer />
    </main>
  );
}