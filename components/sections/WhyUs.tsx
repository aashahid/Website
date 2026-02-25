"use client";

import { useEffect, useState } from 'react';
import { motion } from '@/lib/motion';

export default function WhyUs() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) return null;

  return (
    <section className="py-20 bg-white" id="about">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">WHAT WE DO</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Unlock the Power of Generative AI with AWS Cloud Solutions | HIPAA Cloud Experts
          </h3>
          <p className="text-lg text-gray-600">
            Our team specializes in developing and implementing cutting-edge generative AI solutions on AWS, 
            enabling businesses to transform their operations, automate processes, and gain valuable insights 
            from their data. With extensive expertise in AWS cloud architecture and a focus on HIPAA compliance, 
            we help healthcare organizations leverage the power of AI while maintaining the highest standards 
            of data security and privacy.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
        >
          <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">AWS Certified Experts</h4>
            <p className="text-gray-600">
              Our team holds multiple AWS certifications, including Solutions Architect, DevOps Engineer, 
              and Machine Learning Specialist, ensuring we deliver best-in-class cloud solutions tailored 
              to your specific needs.
            </p>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Gen AI Innovation</h4>
            <p className="text-gray-600">
              We stay at the forefront of generative AI advancements, implementing cutting-edge solutions 
              like Amazon Bedrock, SageMaker, and custom LLM deployments to solve complex business challenges.
            </p>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">HIPAA Compliance</h4>
            <p className="text-gray-600">
              Our solutions adhere to strict HIPAA regulations, ensuring that healthcare organizations can 
              leverage AI capabilities while maintaining patient data privacy and security compliance.
            </p>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Scalable Infrastructure</h4>
            <p className="text-gray-600">
              We design cloud architectures that scale with your business, optimizing for performance, 
              cost-efficiency, and future growth while maintaining enterprise-grade security standards.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}