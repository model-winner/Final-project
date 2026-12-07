import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  figureLabel?: string;
  caption?: string;
  priority?: boolean;
  frameClassName?: string;
  parallax?: boolean;
  darkCaption?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'object-center',
  figureLabel,
  caption,
  priority = false,
  frameClassName = '',
  parallax = false,
  darkCaption = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <figure className={`group ${className}`}>
      <div
        ref={frameRef}
        className={`relative w-full overflow-hidden bg-[#EAE3D5] ${frameClassName}`}
      >
        {!hasError ? (
          <motion.div
            initial={shouldReduceMotion || priority ? false : { scale: 1.07 }}
            whileInView={shouldReduceMotion || priority ? undefined : { scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            style={
              parallax && !shouldReduceMotion
                ? { y: parallaxY }
                : undefined
            }
            className={`w-full ${
              parallax ? 'h-[112%] -my-[6%] will-change-transform' : 'h-full'
            }`}
          >
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`w-full h-full object-cover ${objectPosition} transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] ${imgClassName}`}
            />
          </motion.div>
        ) : (
          <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EAE3D5] to-[#D9CBB7] text-[#233C30]">
            <BookOpen className="w-7 h-7 opacity-60 mb-3" strokeWidth={1.25} />
            <p className="font-serif text-lg italic">{alt}</p>
          </div>
        )}
      </div>

      {(figureLabel || caption) && (
        <figcaption
          className={`mt-3 flex items-baseline justify-between gap-4 border-t pt-2.5 text-xs tracking-wide ${
            darkCaption
              ? 'border-[#F4F0E7]/20 text-[#D9CBB7]/85'
              : 'border-[#D9CBB7]/75 text-[#795B43]'
          }`}
        >
          <span className="leading-relaxed">{caption}</span>
          {figureLabel && (
            <span
              className={`font-serif italic text-sm shrink-0 ${
                darkCaption ? 'text-[#F4F0E7]' : 'text-[#25251F]/80'
              }`}
            >
              {figureLabel}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
