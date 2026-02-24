import React from 'react';
import { cn } from '../lib/utils';
import { motion, HTMLMotionProps } from 'motion/react';

interface CardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  hover?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { y: -4 } : undefined}
        className={cn(
          'rounded-3xl bg-white p-6 shadow-sm border border-niec-text/5',
          hover && 'cursor-pointer hover:shadow-md transition-shadow',
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = 'Card';
