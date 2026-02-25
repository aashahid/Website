"use client";

import Link from 'next/link';
import { Cloud, Twitter, Linkedin, Github, Facebook } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#051331] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image  src='/reallytics-logo.png'
                      alt="Reallytics"
                          width={100}
                          height={100}
                          className="object-contain"
                          style={{ 
                            filter: 'hue-rotate(240deg) saturate(1.2) brightness(0.9)',
                          }}
                        />
            </Link>
            <p className="text-white/70 mb-6 max-w-md">
              Leading AWS Partner and Generative AI consultancy, helping businesses leverage 
              cloud technology and artificial intelligence to drive innovation and growth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">AWS Migration</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Gen AI Solutions</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Cloud Architecture</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">HIPAA Compliance</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">DevOps Services</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Knowledge Base</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">AWS Resources</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Gen AI Research</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/70 text-sm">
            © {currentYear} Reallytics AI. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}