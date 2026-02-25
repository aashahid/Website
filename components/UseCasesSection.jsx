"use client";

import { useState } from 'react';
import { motion } from '@/lib/motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function UseCasesSection({ title, description, useCases, allUseCases }) {
  const [showAll, setShowAll] = useState(false);
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{title}</h2>
          {description && (
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(showAll ? allUseCases : useCases).map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col ${
                useCase.isBlurred ? 'blur-sm opacity-50 pointer-events-none' : ''
              }`}
            >
              <div className="relative w-full aspect-square bg-gray-100">
                <Image
                  src={useCase.image}
                  alt={useCase.title}
                  width={512}
                  height={512}
                  className="object-contain w-full h-full p-4"
                />
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold mb-3">{useCase.title}</h3>
                <p className="text-gray-600 mb-4">{useCase.description}</p>
                {useCase.link && !useCase.isBlurred && (
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => window.open(useCase.link, '_blank')}
                  >
                    Live Demo
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {!showAll && allUseCases?.length > useCases?.length && (
          <div className="mt-12 text-center">
            <Button 
              size="lg" 
              className="bg-[#0A2559] hover:bg-[#0D3180] text-white"
              onClick={() => setShowAll(true)}
            >
              View All Use Cases
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}