"use client";

import { useEffect, useState } from 'react';
import { motion } from '@/lib/motion';
import { Button } from '@/components/ui/button';

export default function CTA() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) return null;

  return (
    <section className="py-24 bg-gradient-to-br from-[#0A2559] to-[#0D3180] text-white" id="contact">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Business with AWS and Generative AI?
            </h2>
            <p className="text-lg text-white/80 max-w-3xl mx-auto">
              Contact our team of experts to discuss your specific requirements and discover how 
              our AWS-powered Generative AI solutions can drive innovation and growth for your organization.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-white/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="Enter your email address"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-white/90 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="Enter your company name"
                  />
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/90 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="Tell us about your project requirements"
                  ></textarea>
                </div>
                <Button size="lg" className="w-full bg-white text-[#0A2559] hover:bg-white/90">
                  Submit Request
                </Button>
              </div>
            </div>
          </motion.div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-xl font-semibold mb-2">Email Us</h4>
              <p className="text-white/80">info@reallytics.ai</p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-2">Call Us</h4>
              <p className="text-white/80">+92 305 4129775</p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-2">Office</h4>
              <p className="text-white/80">Office # 1, Street # 1 Ali Villas St, near Wafaqi Colony, Lahore, 54600</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}