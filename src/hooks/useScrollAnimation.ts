import { useEffect, useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

interface ScrollAnimationState {
  isVisible: boolean;
  isScrollingDown: boolean;
  scrollProgress: number;
  hasTriggered: boolean;
}

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    triggerOnce = false,
    delay = 0
  } = options;

  const elementRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<ScrollAnimationState>({
    isVisible: false,
    isScrollingDown: true,
    scrollProgress: 0,
    hasTriggered: false
  });

  const lastScrollY = useRef(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY.current;
      lastScrollY.current = currentScrollY;

      // Calculate scroll progress for the element
      const elementTop = element.offsetTop;
      const elementHeight = element.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrollProgress = Math.max(0, Math.min(1, 
        (currentScrollY + windowHeight - elementTop) / (windowHeight + elementHeight)
      ));

      setState(prev => ({
        ...prev,
        isScrollingDown,
        scrollProgress
      }));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const isVisible = entry.isIntersecting;
          
          if (isVisible && !state.hasTriggered) {
            setTimeout(() => {
              setState(prev => ({
                ...prev,
                isVisible: true,
                hasTriggered: triggerOnce ? true : prev.hasTriggered
              }));
            }, delay);
          } else if (!isVisible && !triggerOnce) {
            setState(prev => ({
              ...prev,
              isVisible: false
            }));
          }
        });
      },
      {
        threshold,
        rootMargin
      }
    );

    observer.observe(element);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.unobserve(element);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold, rootMargin, triggerOnce, delay, state.hasTriggered]);

  return { elementRef, ...state };
};

// Predefined animation classes
export const scrollAnimations = {
  fadeInUp: 'scroll-fade-in-up',
  fadeInDown: 'scroll-fade-in-down',
  fadeInLeft: 'scroll-fade-in-left',
  fadeInRight: 'scroll-fade-in-right',
  scaleIn: 'scroll-scale-in',
  slideInUp: 'scroll-slide-in-up',
  slideInDown: 'scroll-slide-in-down',
  slideInLeft: 'scroll-slide-in-left',
  slideInRight: 'scroll-slide-in-right',
  rotateIn: 'scroll-rotate-in',
  bounceIn: 'scroll-bounce-in',
  zoomIn: 'scroll-zoom-in',
  flipIn: 'scroll-flip-in',
  rollIn: 'scroll-roll-in'
};

// Animation timing variants
export const animationDelays = {
  none: '',
  short: 'animation-delay-100',
  medium: 'animation-delay-300',
  long: 'animation-delay-500',
  extraLong: 'animation-delay-700'
};

export const animationDurations = {
  fast: 'animation-duration-300',
  normal: 'animation-duration-500',
  slow: 'animation-duration-700',
  slower: 'animation-duration-1000'
};