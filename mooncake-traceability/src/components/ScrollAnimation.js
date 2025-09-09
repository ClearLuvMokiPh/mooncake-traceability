import React, { useRef, useEffect, useState } from 'react';

const ScrollAnimation = ({ children, animationType = 'fadeInUp', threshold = 0.1, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: threshold,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const getAnimationClass = () => {
    if (!isVisible) return 'opacity-0';
    
    switch (animationType) {
      case 'fadeInUp':
        return 'animate-fade-in-up';
      case 'fadeInLeft':
        return 'animate-fade-in-left';
      case 'fadeInRight':
        return 'animate-fade-in-right';
      case 'fadeIn':
        return 'animate-fade-in';
      case 'scaleIn':
        return 'animate-scale-in';
      case 'fadeInDown':
        return 'animate-fade-in-down';
      default:
        return 'animate-fade-in-up';
    }
  };

  return (
    <div 
      ref={ref}
      className={`${getAnimationClass()} transition-all duration-700 ease-out`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimation;