import React from 'react';
import { useScrollAnimation, scrollAnimations, animationDelays, animationDurations } from '../hooks/useScrollAnimation';

interface ScrollAnimatedSectionProps {
  children: React.ReactNode;
  animation?: keyof typeof scrollAnimations;
  delay?: keyof typeof animationDelays;
  duration?: keyof typeof animationDurations;
  className?: string;
  threshold?: number;
  triggerOnce?: boolean;
  as?: React.ElementType;
}

export const ScrollAnimatedSection: React.FC<ScrollAnimatedSectionProps> = ({
  children,
  animation = 'fadeInUp',
  delay = 'none',
  duration = 'normal',
  className = '',
  threshold = 0.1,
  triggerOnce = true,
  as: Component = 'div'
}) => {
  const { elementRef, isVisible, isScrollingDown } = useScrollAnimation({
    threshold,
    triggerOnce
  });

  const animationClass = scrollAnimations[animation];
  const delayClass = animationDelays[delay];
  const durationClass = animationDurations[duration];
  
  const scrollDirectionClass = isScrollingDown ? 'scroll-direction-down' : 'scroll-direction-up';
  const visibilityClass = isVisible ? 'scroll-animate-in' : 'scroll-animate-out';

  const combinedClassName = [
    className,
    animationClass,
    delayClass,
    durationClass,
    scrollDirectionClass,
    visibilityClass,
    'scroll-animation-element'
  ].filter(Boolean).join(' ');

  return (
    <Component
      ref={elementRef as any}
      className={combinedClassName}
    >
      {children}
    </Component>
  );
};