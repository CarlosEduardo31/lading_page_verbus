import { ReactNode, CSSProperties } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

type AnimationVariant = 
  | 'fade-in'
  | 'fade-in-up'
  | 'fade-in-down'
  | 'slide-in-left'
  | 'slide-in-right';

interface ScrollAnimationProps {
  children: ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}

export function ScrollAnimation({
  children,
  variant = 'fade-in-up',
  delay = 0,
  duration = 0.8,
  className = '',
  style = {}
}: ScrollAnimationProps) {
  const { elementRef, isVisible } = useScrollAnimation({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    triggerOnce: true
  });

  // Define as propriedades de transformação iniciais e finais para cada variante
  const animations: Record<AnimationVariant, { initial: CSSProperties; animate: CSSProperties }> = {
    'fade-in': {
      initial: {
        opacity: 0
      },
      animate: {
        opacity: 1
      }
    },
    'fade-in-up': {
      initial: {
        opacity: 0,
        transform: 'translateY(30px)'
      },
      animate: {
        opacity: 1,
        transform: 'translateY(0)'
      }
    },
    'fade-in-down': {
      initial: {
        opacity: 0,
        transform: 'translateY(-30px)'
      },
      animate: {
        opacity: 1,
        transform: 'translateY(0)'
      }
    },
    'slide-in-left': {
      initial: {
        opacity: 0,
        transform: 'translateX(-50px)'
      },
      animate: {
        opacity: 1,
        transform: 'translateX(0)'
      }
    },
    'slide-in-right': {
      initial: {
        opacity: 0,
        transform: 'translateX(50px)'
      },
      animate: {
        opacity: 1,
        transform: 'translateX(0)'
      }
    }
  };

  const currentAnimation = animations[variant];

  const animationStyle: CSSProperties = {
    transition: `all ${duration}s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`,
    ...(isVisible ? currentAnimation.animate : currentAnimation.initial),
    ...style
  };

  return (
    <div 
      ref={elementRef} 
      className={className}
      style={animationStyle}
    >
      {children}
    </div>
  );
}
