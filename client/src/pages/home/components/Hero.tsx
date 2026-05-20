import { useState, useEffect, useRef, useCallback } from 'react';
import BubbleBackground from '../../../components/feature/BubbleBackground';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  color: string;
  pulseSpeed: number;
  pulsePhase: number;
}

function useParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  const initParticles = useCallback((width: number, height: number) => {
    const count = Math.floor((width * height) / 12000);
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      const isOrange = rand < 0.3;
      const isTeal = rand >= 0.3 && rand < 0.55;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 0.8,
        opacity: Math.random() * 0.4 + 0.15,
        color: isOrange ? 'rgba(230,105,44,' : isTeal ? 'rgba(123,191,69,' : 'rgba(26,43,74,',
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }
    particlesRef.current = particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = parent.offsetWidth * dpr;
      canvas.height = parent.offsetHeight * dpr;
      canvas.style.width = `${parent.offsetWidth}px`;
      canvas.style.height = `${parent.offsetHeight}px`;
      ctx.scale(dpr, dpr);
      initParticles(parent.offsetWidth, parent.offsetHeight);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    canvas.addEventListener('mousemove', handleMouse);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;
    const animate = () => {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);
      time += 1;
      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const connectionDist = 120;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p.vx += (dx / dist) * force * 0.15;
          p.vy += (dy / dist) * force * 0.15;
        }

        p.vx *= 0.99;
        p.vy *= 0.99;

        const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3 + 0.7;
        const currentOpacity = p.opacity * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${currentOpacity})`;
        ctx.fill();

        if (p.color.includes('230,105')) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
          grad.addColorStop(0, `rgba(230,105,44,${currentOpacity * 0.25})`);
          grad.addColorStop(1, 'rgba(230,105,44,0)');
          ctx.fillStyle = grad;
          ctx.fill();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cdist < connectionDist) {
            const lineOpacity = (1 - cdist / connectionDist) * 0.12;
            const isOrangeLine = p.color.includes('230,105') || p2.color.includes('230,105');
            const isTealLine = p.color.includes('123,191') || p2.color.includes('123,191');
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isOrangeLine
              ? `rgba(230,105,44,${lineOpacity})`
              : isTealLine
              ? `rgba(123,191,69,${lineOpacity})`
              : `rgba(26,43,74,${lineOpacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouse);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [initParticles]);

  return canvasRef;
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const canvasRef = useParticleCanvas();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const slides = [
    {
      badge: 'Pharmaceutical Excellence',
      title: 'Pioneering the',
      highlight: 'Future of',
      titleEnd: 'Life Sciences',
      description:
        'With 40+ years of API excellence, global partnerships in advanced intermediates, and CRDMO expertise in specialty formulations.',
    },
    {
      badge: 'Innovation Driven',
      title: 'Transforming',
      highlight: 'Science Into',
      titleEnd: 'Solutions',
      description:
        'From biomedical research to diagnostic sciences, we deliver clarity and precision through cutting\u2011edge scientific methods.',
    },
    {
      badge: 'Global Reach',
      title: 'Trusted Across',
      highlight: '30+ Countries',
      titleEnd: 'Worldwide',
      description:
        'Serving pharmaceutical companies, healthcare institutions, and research organizations with unmatched quality and reliability.',
    },
  ];

  const stats = [
    { value: '40+', label: 'Years Experience', icon: 'ri-time-line' },
    { value: '30+', label: 'Countries Served', icon: 'ri-global-line' },
    { value: '500+', label: 'Research Partners', icon: 'ri-team-line' },
    { value: '14K+', label: 'Client Reviews', icon: 'ri-star-line' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Light background with subtle gradient */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f4faf0 40%, #fff7f3 100%)' }} />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(123,191,69,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(123,191,69,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Bubble Background */}
      <BubbleBackground count={22} minRadius={20} maxRadius={90} opacity={0.14} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[1] pointer-events-auto" />

      {/* Animated Geometric Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        <div
          className={`absolute top-32 right-[15%] w-40 h-40 border border-[#e6692c]/15 rotate-45 transition-all duration-[2000ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20'}`}
          style={{ animation: 'float 8s ease-in-out infinite' }}
        />
        <div
          className={`absolute bottom-40 right-[25%] w-24 h-24 border border-[#7bbf45]/20 rotate-12 transition-all duration-[2500ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
          style={{ animation: 'float 6s ease-in-out infinite reverse' }}
        />
        <div
          className={`absolute top-[60%] right-[8%] w-16 h-16 border border-[#e6692c]/10 rotate-[30deg] transition-all duration-[3000ms] ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ animation: 'float 10s ease-in-out infinite' }}
        />
        {/* Glowing orbs */}
        <div
          className="absolute top-[15%] right-[28%] w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.07) 0%, transparent 70%)', animation: 'pulse-glow 4s ease-in-out infinite' }}
        />
        <div
          className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.06) 0%, transparent 70%)', animation: 'pulse-glow 6s ease-in-out infinite reverse' }}
        />
        <div
          className="absolute top-[40%] left-[5%] w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.05) 0%, transparent 70%)', animation: 'pulse-glow 5s ease-in-out infinite' }}
        />
        {/* Dot grid */}
        <div className="absolute top-[15%] right-[5%] grid grid-cols-6 gap-4 opacity-30">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#7bbf45]/50" />
          ))}
        </div>
        {/* Accent lines */}
        <div
          className={`absolute top-0 left-[48%] w-px h-[40%] transition-all duration-[2000ms] ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(230,105,44,0.15), transparent)' }}
        />
        <div
          className={`absolute bottom-0 left-[52%] w-px h-[30%] transition-all duration-[2500ms] ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: 'linear-gradient(to top, transparent, rgba(123,191,69,0.12), transparent)' }}
        />
      </div>

      {/* Right Side Image */}
      <div
        className={`absolute top-0 right-0 w-[45%] h-full hidden lg:block transition-all duration-[1500ms] z-[3] ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}
      >
        <div className="relative w-full h-full">
          <img
            src="https://readdy.ai/api/search-image?query=Professional%20pharmaceutical%20scientist%20woman%20in%20white%20lab%20coat%20examining%20test%20tubes%20in%20modern%20laboratory%2C%20advanced%20scientific%20research%20equipment%20in%20background%2C%20clean%20bright%20sterile%20environment%2C%20high%20quality%20portrait%20style%2C%20warm%20lighting%20on%20face&width=900&height=1100&seq=hero-scientist-portrait-002&orientation=portrait"
            alt="Pharmaceutical Scientist"
            className="w-full h-full object-cover object-top"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
              opacity: 0.85,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/20" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-36">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2.5 mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <span className="w-8 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">
              {slides[activeSlide].badge}
            </span>
          </div>

          {/* Title */}
          <div className="mb-8 overflow-hidden">
            <h1
              className={`font-display text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold leading-[1.1] tracking-tight transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: '500ms' }}
            >
              <span className="text-[#1a2b4a] block">{slides[activeSlide].title}</span>
              <span className="text-[#e6692c] block mt-1">{slides[activeSlide].highlight}</span>
              <span className="text-[#7bbf45] block mt-1">{slides[activeSlide].titleEnd}</span>
            </h1>
          </div>

          {/* Description */}
          <p
            className={`text-[#1a2b4a]/60 text-base lg:text-lg leading-relaxed max-w-lg mb-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '700ms' }}
          >
            {slides[activeSlide].description}
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '900ms' }}
          >
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative px-8 py-4 bg-[#e6692c] text-white text-sm font-semibold uppercase tracking-wider overflow-hidden cursor-pointer whitespace-nowrap rounded-lg shadow-lg shadow-[#e6692c]/25 hover:shadow-xl hover:shadow-[#e6692c]/30 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started
                <i className="ri-arrow-right-line text-lg transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-[#cf5a22] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="group px-8 py-4 border-2 border-[#7bbf45] text-[#7bbf45] text-sm font-semibold uppercase tracking-wider hover:bg-[#7bbf45] hover:text-white transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap rounded-lg"
            >
              <i className="ri-play-circle-line text-lg" />
              Explore Services
            </button>
          </div>

          {/* Slide Indicators */}
          <div
            className={`flex items-center gap-3 mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '1000ms' }}
          >
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`h-1 rounded-full transition-all duration-500 cursor-pointer ${activeSlide === index ? 'w-10 bg-[#e6692c]' : 'w-4 bg-[#1a2b4a]/20 hover:bg-[#1a2b4a]/40'}`}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
            <span className="text-[#1a2b4a]/40 text-xs ml-3 font-mono">
              0{activeSlide + 1} / 0{slides.length}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="bg-white/90 backdrop-blur-md border-t border-[#1a2b4a]/8 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`py-5 px-4 text-center border-r border-[#1a2b4a]/8 last:border-r-0 transition-all duration-1000 group hover:bg-[#e6692c]/4 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${1200 + index * 150}ms` }}
                >
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className={`${stat.icon} text-[#7bbf45] text-sm`} />
                    </div>
                    <p className="text-2xl lg:text-3xl font-bold text-[#e6692c] font-display">{stat.value}</p>
                  </div>
                  <p className="text-[#1a2b4a]/50 text-xs uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '1800ms' }}
      >
        <span className="text-[#1a2b4a]/30 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-5 h-8 border border-[#1a2b4a]/20 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-[#e6692c] rounded-full" style={{ animation: 'scroll-bounce 2s ease-in-out infinite' }} />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50% { transform: translateY(-20px) rotate(45deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        @keyframes scroll-bounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(6px); opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}
