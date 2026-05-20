import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import BubbleBackground from '../../../components/feature/BubbleBackground';

interface Particle {
  x: number; y: number; vx: number; vy: number;
  radius: number; opacity: number; color: string;
  pulseSpeed: number; pulsePhase: number;
}

function useParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  const initParticles = useCallback((width: number, height: number) => {
    const count = Math.floor((width * height) / 14000);
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      const isOrange = rand < 0.3;
      const isGreen = rand >= 0.3 && rand < 0.55;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 0.8,
        opacity: Math.random() * 0.4 + 0.15,
        color: isOrange ? 'rgba(230,105,44,' : isGreen ? 'rgba(123,191,69,' : 'rgba(26,43,74,',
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

    let time = 0;
    const animate = () => {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);
      time += 1;
      const particles = particlesRef.current;
      const connectionDist = 110;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        p.vx *= 0.99; p.vy *= 0.99;
        const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3 + 0.7;
        const currentOpacity = p.opacity * pulse;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${currentOpacity})`;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const cdx = p.x - p2.x; const cdy = p.y - p2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cdist < connectionDist) {
            const lineOpacity = (1 - cdist / connectionDist) * 0.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color.includes('230,105')
              ? `rgba(230,105,44,${lineOpacity})`
              : p.color.includes('123,191')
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
    };
  }, [initParticles]);

  return canvasRef;
}

export default function AboutHero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useParticleCanvas();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden bg-white">
      {/* Light gradient background */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f4faf0 40%, #fff7f3 100%)' }} />

      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(123,191,69,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(123,191,69,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Bubble Background */}
      <BubbleBackground count={18} minRadius={20} maxRadius={85} opacity={0.13} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[1] pointer-events-none" />

      {/* Geometric floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        <div className={`absolute top-28 right-[18%] w-32 h-32 border border-[#e6692c]/15 rotate-45 transition-all duration-[2000ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20'}`}
          style={{ animation: 'float-about 8s ease-in-out infinite' }} />
        <div className={`absolute bottom-20 right-[28%] w-20 h-20 border border-[#7bbf45]/20 rotate-12 transition-all duration-[2500ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
          style={{ animation: 'float-about 6s ease-in-out infinite reverse' }} />
        <div className="absolute top-[20%] right-[30%] w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.07) 0%, transparent 70%)', animation: 'pulse-glow-about 4s ease-in-out infinite' }} />
        <div className="absolute bottom-[15%] right-[8%] w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.06) 0%, transparent 70%)', animation: 'pulse-glow-about 6s ease-in-out infinite reverse' }} />
        <div className="absolute top-[15%] right-[5%] grid grid-cols-5 gap-4 opacity-25">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#7bbf45]/50" />
          ))}
        </div>
      </div>

      {/* Right Side Image */}
      <div className={`absolute top-0 right-0 w-[45%] h-full hidden lg:block transition-all duration-[1500ms] z-[3] ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
        <div className="relative w-full h-full">
          <img
            src="https://readdy.ai/api/search-image?query=Professional%20pharmaceutical%20team%20of%20diverse%20executives%20in%20a%20modern%20bright%20corporate%20boardroom%2C%20confident%20business%20professionals%20in%20formal%20attire%20discussing%20strategy%20with%20charts%20and%20glass%20walls%20in%20background%2C%20clean%20white%20and%20warm%20lighting%2C%20high%20quality%20corporate%20photography%20portrait%20style&width=900&height=700&seq=about-hero-redesign-001&orientation=portrait"
            alt="About Refex Life Sciences Team"
            className="w-full h-full object-cover object-top"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
              opacity: 0.85,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-36 pb-24">
        <div className="max-w-2xl">
          {/* Breadcrumb */}
          <nav className={`flex items-center gap-2 text-sm mb-6 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
            style={{ transitionDelay: '200ms' }}>
            <Link to="/" className="text-[#1a2b4a]/50 hover:text-[#e6692c] transition-colors cursor-pointer">Home</Link>
            <span className="text-[#1a2b4a]/30">–</span>
            <span className="text-[#e6692c] font-medium">About Us</span>
          </nav>

          {/* Badge */}
          <div className={`inline-flex items-center gap-2.5 mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '300ms' }}>
            <span className="w-8 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Who We Are</span>
          </div>

          {/* Title */}
          <div className="mb-8 overflow-hidden">
            <h1 className={`font-display text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold leading-[1.1] tracking-tight transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: '500ms' }}>
              <span className="text-[#1a2b4a] block">Pioneering the</span>
              <span className="text-[#e6692c] block mt-1">Future of</span>
              <span className="text-[#7bbf45] block mt-1">Life Sciences</span>
            </h1>
          </div>

          {/* Description */}
          <p className={`text-[#1a2b4a]/60 text-base lg:text-lg leading-relaxed max-w-lg mb-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '700ms' }}>
            Discover our journey of innovation, excellence, and commitment to transforming healthcare through cutting-edge pharmaceutical solutions across APIs, Advanced Intermediates, and Specialty Formulations.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-row items-center gap-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '900ms' }}>
            <Link to="/#contact"
              className="group relative px-8 py-4 bg-[#e6692c] text-white text-sm font-semibold uppercase tracking-wider overflow-hidden cursor-pointer whitespace-nowrap rounded-lg shadow-lg shadow-[#e6692c]/25 hover:shadow-xl hover:shadow-[#e6692c]/30 transition-all duration-300 text-center">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get In Touch
                <i className="ri-arrow-right-line text-lg transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-[#cf5a22] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link to="/business/rlfc"
              className="group px-8 py-4 border-2 border-[#7bbf45] text-[#7bbf45] text-sm font-semibold uppercase tracking-wider hover:bg-[#7bbf45] hover:text-white transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap rounded-lg">
              <i className="ri-building-line text-lg" />
              Our Businesses
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="bg-white/90 backdrop-blur-md border-t border-[#1a2b4a]/8 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {[
                { value: '40+', label: 'Years Experience', icon: 'ri-time-line' },
                { value: '30+', label: 'Countries Served', icon: 'ri-global-line' },
                { value: '3', label: 'Business Verticals', icon: 'ri-building-2-line' },
                { value: '500+', label: 'Research Partners', icon: 'ri-team-line' },
              ].map((stat, index) => (
                <div key={index}
                  className={`py-5 px-4 text-center border-r border-[#1a2b4a]/8 last:border-r-0 transition-all duration-1000 hover:bg-[#e6692c]/4 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${1100 + index * 150}ms` }}>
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

      <style>{`
        @keyframes float-about {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50% { transform: translateY(-18px) rotate(45deg); }
        }
        @keyframes pulse-glow-about {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </section>
  );
}
