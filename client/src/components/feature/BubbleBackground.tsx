
import { useEffect, useRef } from 'react';

interface Bubble {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  opacitySpeed: number;
  color: string;
}

interface BubbleBackgroundProps {
  count?: number;
  className?: string;
  colors?: string[];
  minRadius?: number;
  maxRadius?: number;
  opacity?: number;
}

export default function BubbleBackground({
  count = 18,
  className = '',
  colors = ['rgba(238,106,49,', 'rgba(13,148,136,', 'rgba(26,43,74,'],
  minRadius = 18,
  maxRadius = 80,
  opacity = 0.13,
}: BubbleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const animRef = useRef<number>(0);
  const sizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const getParentSize = (): { w: number; h: number } => {
      // Walk up DOM to find a positioned ancestor with real dimensions
      let el: HTMLElement | null = canvas.parentElement;
      while (el) {
        const style = window.getComputedStyle(el);
        const pos = style.position;
        if (
          (pos === 'relative' || pos === 'absolute' || pos === 'fixed' || pos === 'sticky') &&
          el.offsetWidth > 0 &&
          el.offsetHeight > 0
        ) {
          return { w: el.offsetWidth, h: el.offsetHeight };
        }
        el = el.parentElement;
      }
      return { w: window.innerWidth, h: window.innerHeight };
    };

    const initBubbles = (w: number, h: number) => {
      const bubbles: Bubble[] = [];
      for (let i = 0; i < count; i++) {
        const r = minRadius + Math.random() * (maxRadius - minRadius);
        const colorBase = colors[Math.floor(Math.random() * colors.length)];
        bubbles.push({
          x: Math.random() * w,
          y: h + r + Math.random() * h,
          radius: r,
          speedY: 0.25 + Math.random() * 0.55,
          speedX: (Math.random() - 0.5) * 0.3,
          opacity: opacity * (0.4 + Math.random() * 0.6),
          opacitySpeed: 0.003 + Math.random() * 0.005,
          color: colorBase,
        });
      }
      bubblesRef.current = bubbles;
    };

    const resize = () => {
      const { w, h } = getParentSize();
      if (w === sizeRef.current.w && h === sizeRef.current.h) return;
      sizeRef.current = { w, h };
      const dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initBubbles(w, h);
    };

    // Initial resize with a small delay to let layout settle
    resize();
    const initTimer = setTimeout(resize, 100);

    window.addEventListener('resize', resize);

    // ResizeObserver on the parent for dynamic height changes
    const parent = canvas.parentElement;
    let ro: ResizeObserver | null = null;
    if (parent && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => resize());
      ro.observe(parent);
    }

    let time = 0;
    const animate = () => {
      const { w, h } = sizeRef.current;
      if (w === 0 || h === 0) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      time += 0.012;

      bubblesRef.current.forEach((b) => {
        b.y -= b.speedY;
        b.x += b.speedX + Math.sin(time + b.radius) * 0.18;

        b.opacity += Math.sin(time * b.opacitySpeed * 60) * 0.0008;
        b.opacity = Math.max(0.02, Math.min(opacity, b.opacity));

        if (b.y + b.radius < 0) {
          b.y = h + b.radius + Math.random() * 60;
          b.x = Math.random() * w;
        }
        if (b.x - b.radius > w) b.x = -b.radius;
        if (b.x + b.radius < 0) b.x = w + b.radius;

        const grad = ctx.createRadialGradient(
          b.x - b.radius * 0.3,
          b.y - b.radius * 0.3,
          b.radius * 0.05,
          b.x,
          b.y,
          b.radius,
        );
        grad.addColorStop(0, `${b.color}${(b.opacity * 0.55).toFixed(3)})`);
        grad.addColorStop(0.5, `${b.color}${(b.opacity * 0.25).toFixed(3)})`);
        grad.addColorStop(1, `${b.color}0)`);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `${b.color}${(b.opacity * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(
          b.x - b.radius * 0.28,
          b.y - b.radius * 0.28,
          b.radius * 0.38,
          Math.PI * 1.1,
          Math.PI * 1.7,
        );
        ctx.strokeStyle = `${b.color}${(b.opacity * 0.6).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      clearTimeout(initTimer);
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
    };
  }, [count, colors, minRadius, maxRadius, opacity]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
      aria-hidden="true"
    />
  );
}
