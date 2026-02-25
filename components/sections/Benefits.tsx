"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Benefits() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) return null;

  return (
    <section className="w-full relative h-[60vh] min-h-[600px] max-h-[800px] overflow-hidden">
      {/* Image with gradient overlays */}
      <div className="absolute inset-0">
        <Image
          src="/gen ai.png" 
          alt="Full width section image"
          fill
          className="w-full h-full object-cover"
          quality={100}
          priority
        />
        
        {/* Top gradient overlay */}
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[#0E398C] to-transparent z-10"></div>
        
        {/* Bottom gradient overlay */}
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#0E398C] to-transparent z-10"></div>
      </div>
   
    </section>
  );
}