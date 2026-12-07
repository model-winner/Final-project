import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export type DriftIntensity = 'gentle' | 'breezy' | 'paused';

interface FallingCoffeeBeansProps {
  intensity?: DriftIntensity;
}

interface BeanParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  baseSpeedX: number;
  swayAmplitude: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  tumblePhase: number;
  tumbleSpeed: number;
  opacity: number;
  color: string;
  seamColor: string;
}

const ROAST_PALETTE = [
  { body: 'rgba(62, 39, 25, 1)', seam: 'rgba(32, 18, 10, 0.72)' },
  { body: 'rgba(89, 58, 38, 1)', seam: 'rgba(46, 28, 17, 0.68)' },
  { body: 'rgba(121, 91, 67, 1)', seam: 'rgba(62, 42, 26, 0.65)' },
];

export function FallingCoffeeBeans({
  intensity = 'gentle',
}: FallingCoffeeBeansProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || intensity === 'paused') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isTabVisible = !document.hidden;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = width < 768;
    const baseCount =
      intensity === 'breezy' ? (isMobile ? 16 : 28) : isMobile ? 11 : 18;
    const speedMultiplier = intensity === 'breezy' ? 1.45 : 1;

    const createBean = (spawnAnywhere: boolean): BeanParticle => {
      const shade =
        ROAST_PALETTE[Math.floor(Math.random() * ROAST_PALETTE.length)];
      return {
        x: Math.random() * (width + 120) - 60,
        y: spawnAnywhere
          ? Math.random() * height
          : -30 - Math.random() * (height * 0.35),
        size: 5.2 + Math.random() * 4.4,
        speedY: (0.42 + Math.random() * 0.55) * speedMultiplier,
        baseSpeedX: (0.14 + Math.random() * 0.28) * speedMultiplier,
        swayAmplitude: 0.35 + Math.random() * 0.6,
        swayFreq: 0.008 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.016,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.018 + Math.random() * 0.022,
        opacity: 0.2 + Math.random() * 0.26,
        color: shade.body,
        seamColor: shade.seam,
      };
    };

    const particles: BeanParticle[] = Array.from({ length: baseCount }, () =>
      createBean(true)
    );

    let tick = 0;

    const drawCoffeeBean = (p: BeanParticle) => {
      const rx = p.size;
      // Smooth 3D petal-like tumble foreshortening
      const tumbleScale = 0.55 + 0.45 * Math.abs(Math.cos(p.tumblePhase));
      const ry = p.size * 0.68 * tumbleScale;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      // Bean body
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, Math.max(ry, 1.4), 0, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Subtle curved center seam (sakura-petal coffee detail)
      if (ry > 2.2) {
        ctx.beginPath();
        ctx.moveTo(-rx * 0.72, 0);
        ctx.bezierCurveTo(
          -rx * 0.25,
          -ry * 0.38,
          rx * 0.25,
          ry * 0.38,
          rx * 0.72,
          0
        );
        ctx.strokeStyle = p.seamColor;
        ctx.lineWidth = Math.max(0.9, p.size * 0.14);
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      if (!isTabVisible) return;
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.baseSpeedX + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmplitude;
        p.rotation += p.rotSpeed;
        p.tumblePhase += p.tumbleSpeed;

        if (p.y > height + 30 || p.x > width + 80) {
          particles[i] = createBean(false);
          if (Math.random() < 0.35) {
            particles[i].x = -20;
            particles[i].y = Math.random() * height * 0.75;
          }
        }

        drawCoffeeBean(p);
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        animationFrameId = window.requestAnimationFrame(render);
      } else {
        window.cancelAnimationFrame(animationFrameId);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [intensity, shouldReduceMotion]);

  if (shouldReduceMotion || intensity === 'paused') {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
