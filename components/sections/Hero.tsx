"use client";

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from '@/lib/motion';
import { ArrowRight, Cloud, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="flex items-center pt-20 bg-gradient-to-br from-[#0A2559] to-[#0D3180] text-white relative overflow-hidden">
      {/* Background Image with stronger overlay */}
      <div className="absolute inset-0">
        <Image
          src="/image-2024-12-01T105956.977.jpg"
          alt="AWS NOVA platform"
          fill
          className="object-cover"
          quality={100}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2559] to-[#0D3180] opacity-80"></div>
      </div>
 
      <div className="absolute top-0 right-0 w-full h-full origin-top-right transform overflow-hidden">
        <div className="relative w-full h-full transform -rotate-[10deg] scale-125">
            <Image
             src="/digital-marketing-agency-hero-img-bg-overlay.svg"
             alt=""
             fill
             className="object-cover object-left-top"
             quality={90}
             priority
            />
          </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-10"></div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm w-fit px-4 py-2 rounded-full">
              <Cloud className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-medium">Gen AI</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Transform Your Business with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Gen AI
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 max-w-2xl">
              Accelerate your cloud journey with Gen AI - the comprehensive suite of AI-powered solutions 
              designed for enterprise scalability, security, and innovation.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-4">
              <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-sm">Enterprise-Grade Security</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-sm">AI-Powered Solutions</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-sm">24/7 Expert Support</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-sm">Cost Optimization</span>
              </div>
            </div>
          </motion.div>
          
          
         
            
            
          
        </div>
      </div>
    </section>
  );
}