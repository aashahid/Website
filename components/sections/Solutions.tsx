"use client";

import { useEffect, useState } from 'react';
import { motion } from '@/lib/motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const industries = [
  {
    title: 'Financial Services',
    image: '/industries/Financial Services.png',
    solutions: [
      'Insurance underwriting'
    ],
    link: '/solutions/financial-services',
    isBlurred: false
  },
  {
    title: 'Media & Entertainment',
    image: '/industries/Media and Entertainment.png',
    solutions: [
      'Archive understanding'
    ],
    link: '/solutions/media-entertainment',
    isBlurred: false
  },
  {
    title: 'Retail & CPG',
    image: '/industries/Retail and CPG.png',
    solutions: [
      'Product content generation & localization'
    ],
    link: '/solutions/retail-cpg',
    isBlurred: false
  },
  {
    title: 'Healthcare & Life Sciences',
    image: '/industries/Healthcare and Life Sciences.png',
    solutions: [
      'Mental Health',
      'Improved patient engagement'
    ],
    link: '/solutions/healthcare',
    isBlurred: false
  },
  {
    title: 'Gaming',
    image: '/industries/Gaming.png',
    solutions: [
      'AI-driven game development'
    ],
    link: '/solutions/gaming',
    isBlurred: false
  },
  {
    title: 'Energy / Oil & Gas',
    image: '/industries/Energy Oil and Gas.png',
    solutions: [
      'AI-powered utility call center'
    ],
    link: '/solutions/energy-oil-gas',
    isBlurred: false
  },
  {
    title: 'Education',
    image: '/industries/Education.png',
    solutions: [
      'Accelerated student enrollment'
    ],
    link: '/solutions/education',
    isBlurred: false
  },
  {
    title: 'Manufacturing & Industrial',
    image: '/industries/Manufacturing and Industrial.png',
    solutions: [
      'Predictive maintenance',
      'Quality control',
      'Supply chain optimization'
    ],
    link: '/solutions/manufacturing',
    isBlurred: true
  },
  {
    title: 'Aerospace',
    image: '/industries/Aerospace.png',
    solutions: [
      'Video understanding'
    ],
    link: '/solutions/aerospace',
    isBlurred: true
  },
  {
    title: 'Advertising & Marketing',
    image: '/industries/Advertisment and Marketing.png',
    solutions: [
      'Marketing asset creation',
      'Creative concept development'
    ],
    link: '/solutions/advertising-marketing',
    isBlurred: true
  },
  {
    title: 'Government',
    image: '/industries/Government.png',
    solutions: [
      'Fraud detection',
      'Tax assistant AI'
    ],
    link: '/solutions/government',
    isBlurred: true
  }
];

export default function Solutions() {
  const [mounted, setMounted] = useState(false);
  const [visibleIndustries, setVisibleIndustries] = useState(6);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) return null;

  return (
    <section className="py-24 bg-gray-50" id="services">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">NOVA SOLUTIONS</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Nova-Powered Industry Solutions
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            AWS Nova delivers transformative AI solutions across industries, 
            solving complex challenges with cutting-edge generative AI capabilities.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.slice(0, visibleIndustries).map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * (index % 3) }}
              className={`bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 ${
                industry.isBlurred ? 'blur-sm opacity-50 pointer-events-none' : ''
              }`}
            >
              <div className="p-6">
                <div className="w-30 h-30 rounded-lg mb-6 overflow-hidden">
                  <Image 
                    src={industry.image}
                    alt={industry.title}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{industry.title}</h4>
                <ul className="space-y-2 mb-6">
                  {industry.solutions.map((solution, idx) => (
                    <li key={idx} className="text-gray-600 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      {solution}
                    </li>
                  ))}
                </ul>
                <a href={industry.link} className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  Learn more →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        {visibleIndustries < industries.length && (
          <div className="mt-12 text-center">
            <Button 
              size="lg" 
              className="bg-[#0A2559] hover:bg-[#0D3180] text-white"
              onClick={() => setVisibleIndustries(industries.length)}
            >
              View All Industries
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}