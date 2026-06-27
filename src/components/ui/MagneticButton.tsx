import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'gold' | 'outline';
  className?: string;
}

export function MagneticButton({ children, onClick, variant = 'gold', className }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * 0.35, y: y * 0.35 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const variants = {
    gold: 'bg-[var(--color-gold)] text-[#0A0A0F] hover:bg-[var(--color-gold-light)]',
    outline: 'bg-transparent border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]',
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.3 }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 font-medium rounded-xl cursor-pointer px-8 py-4 text-base transition-colors',
        variants[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
}
