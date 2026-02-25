"use client";

import React from 'react';

interface MotionProps {
  initial?: any;
  animate?: any;
  transition?: any;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

export const motion = {
  div: React.forwardRef<HTMLDivElement, MotionProps>(({ 
    initial, 
    animate, 
    transition, 
    children, 
    className, 
    style,
    ...rest 
  }, ref) => {
    const [isClient, setIsClient] = React.useState(false);
    
    React.useEffect(() => {
      setIsClient(true);
    }, []);
    
    if (!isClient) {
      return React.createElement('div', {
        ref,
        className,
        style,
        ...rest
      }, children);
    }
    
    const animateStyle = animate ? {
      opacity: animate.opacity,
      transform: `translateY(${animate.y || 0}px) translateX(${animate.x || 0}px) scale(${animate.scale || 1})`,
      ...style
    } : style;
    
    return React.createElement('div', {
      ref,
      className,
      style: {
        ...animateStyle,
        transition: transition ? 
          `all ${transition.duration || 0.3}s ${transition.ease || 'ease'} ${transition.delay || 0}s` : 
          undefined
      },
      ...rest
    }, children);
  }),

  section: React.forwardRef<HTMLElement, MotionProps>(({ 
    initial, 
    animate, 
    transition, 
    children, 
    className, 
    style,
    ...rest 
  }, ref) => {
    const [isClient, setIsClient] = React.useState(false);
    
    React.useEffect(() => {
      setIsClient(true);
    }, []);
    
    if (!isClient) {
      return React.createElement('section', {
        ref,
        className,
        style,
        ...rest
      }, children);
    }
    
    const animateStyle = animate ? {
      opacity: animate.opacity,
      transform: `translateY(${animate.y || 0}px) translateX(${animate.x || 0}px) scale(${animate.scale || 1})`,
      ...style
    } : style;
    
    return React.createElement('section', {
      ref,
      className,
      style: {
        ...animateStyle,
        transition: transition ? 
          `all ${transition.duration || 0.3}s ${transition.ease || 'ease'} ${transition.delay || 0}s` : 
          undefined
      },
      ...rest
    }, children);
  })
};