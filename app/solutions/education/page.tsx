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
  BookOpen,
  FileStack,
  Users,
  ClipboardList,
  MessageSquare,
  Gift,
  GraduationCap,
  ArrowRight
} from 'lucide-react';

export default function EducationServices() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      title: "Personalized Learning Paths",
      description: "Generate custom lesson plans and quizzes per student profile.",
      icon: <BookOpen className="w-12 h-12" />
    },
    {
      title: "Rapid Enrollment Automation",
      description: "Auto-process applications, transcripts, and financial aid docs.",
      icon: <FileStack className="w-12 h-12" />
    },
    {
      title: "Donor & Alumni Outreach",
      description: "AI-crafted, relationship-aware campaigns to boost fundraising.",
      icon: <Users className="w-12 h-12" />
    },
    {
      title: "Faculty Productivity Boost",
      description: "Auto-grade assignments, summarize lectures, and generate teaching aids.",
      icon: <ClipboardList className="w-12 h-12" />
    }
  ];

  const useCases = [
    {
      title: "Accelerated Student Enrollment",
      description: "End-to-end application intake and status updates via chat.",
      image: "/education/Accelerated Student Enrollment.png",
      link: "http://accelerated-students-enrollment.rsnacloudconnect.com/",
      isBlurred: false
    },
    {
      title: "Personalized Donor Outreach",
      description: "Targeted messaging and impact reports by segment.",
      image: "/education/Personalized Donor Outreach.png",
      link: "http://education-donor-outreach.rsnacloudconnect.com/",
      isBlurred: true
    },
    {
      title: "Instructor Productivity Tools",
      description: "AI-powered syllabus creation, grading assistants, and office-hour bots.",
      image: "/education/Instructor Productivity Tools.png",
      link: "http://instructor-productivity-tools.rsnacloudconnect.com/",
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
            src="/education/Education.png" 
            alt="Education services background"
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
              Transform learning & administration with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                adaptive AI
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Revolutionize education with AI solutions that personalize learning,
              streamline administration, and enhance faculty productivity.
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
        title="Education AI Capabilities"
        description="Our platform delivers innovative solutions for modern educational challenges."
        features={features}
      />
      
      <UseCasesSection 
        title="Education Use Cases"
        description="See how Nova's AI is transforming academic institutions at every level."
        useCases={useCases.filter(useCase => !useCase.isBlurred)} // Only show non-blurred by default
        allUseCases={useCases} // Pass all use cases for potential expansion
      />

      <Footer />
    </main>
  );
}