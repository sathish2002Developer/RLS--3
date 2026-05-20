
import { useEffect, useRef, useState, useCallback } from 'react';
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
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 0.8, opacity: Math.random() * 0.35 + 0.1,
        color: isOrange ? 'rgba(230,105,44,' : isGreen ? 'rgba(123,191,69,' : 'rgba(40,38,104,',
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
            ctx.strokeStyle = `${p.color}${lineOpacity})`;
            ctx.lineWidth = 0.5; ctx.stroke();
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

export default function InvestorHero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useParticleCanvas();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const stats = [
    { value: '₹850Cr', label: 'Market Cap', icon: 'ri-funds-line' },
    { value: '32%', label: 'Revenue Growth', icon: 'ri-line-chart-line' },
    { value: '45+', label: 'Countries', icon: 'ri-global-line' },
    { value: 'AAA', label: 'Credit Rating', icon: 'ri-shield-star-line' },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Light gradient background */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f4faf0 40%, #fff7f3 100%)' }} />
      </div>

      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(123,191,69,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(123,191,69,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Bubble Background */}
      <BubbleBackground count={22} minRadius={20} maxRadius={90} opacity={0.13}
        colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(40,38,104,']} />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[1] pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        <div className={`absolute top-32 right-[15%] w-40 h-40 border border-[#e6692c]/15 rotate-45 transition-all duration-[2000ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20'}`}
          style={{ animation: 'float 8s ease-in-out infinite' }} />
        <div className={`absolute bottom-40 right-[25%] w-24 h-24 border border-[#7bbf45]/20 rotate-12 transition-all duration-[2500ms] ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
          style={{ animation: 'float 6s ease-in-out infinite reverse' }} />
        <div className="absolute top-[15%] right-[28%] w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(230,105,44,0.07) 0%, transparent 70%)', animation: 'pulse-glow 4s ease-in-out infinite' }} />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(123,191,69,0.06) 0%, transparent 70%)', animation: 'pulse-glow 6s ease-in-out infinite reverse' }} />
        <div className="absolute top-[15%] right-[5%] grid grid-cols-6 gap-4 opacity-25">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#7bbf45]/50" />
          ))}
        </div>
      </div>

      {/* Right side image */}
      <div className={`absolute top-0 right-0 w-[42%] h-full hidden lg:block transition-all duration-[1500ms] z-[3] ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
        <div className="relative w-full h-full">
          <img
            src="https://readdy.ai/api/search-image?query=Professional%20business%20investor%20man%20in%20suit%20reviewing%20financial%20charts%20and%20graphs%20on%20tablet%20in%20modern%20glass%20office%2C%20stock%20market%20data%20on%20screens%20in%20background%2C%20confident%20executive%20portrait%2C%20warm%20natural%20lighting%2C%20clean%20minimal%20environment&width=900&height=1100&seq=investor-hero-white-001&orientation=portrait"
            alt="Investor Relations"
            className="w-full h-full object-cover object-top"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 20%, black 100%)',
              opacity: 0.82,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-36">
        <div className="max-w-2xl">
          <div className={`inline-flex items-center gap-2.5 mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '300ms' }}>
            <span className="w-8 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Investor Relations</span>
          </div>

          <div className="mb-8 overflow-hidden">
            <h1 className={`text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold leading-[1.1] tracking-tight transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: '500ms' }}>
              <span className="text-[#1a2b4a] block">Investing in</span>
              <span className="text-[#e6692c] block mt-1">Healthcare</span>
              <span className="text-[#7bbf45] block mt-1">Innovation</span>
            </h1>
          </div>

          <p className={`text-[#1a2b4a]/60 text-base lg:text-lg leading-relaxed max-w-lg mb-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '700ms' }}>
            Discover the growth story of Refex Life Sciences. Access financial reports,
            corporate governance information, and stay updated with our latest developments.
          </p>

          <div className={`flex flex-col sm:flex-row gap-4 mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '900ms' }}>
            <a href="#highlights"
              className="group relative px-8 py-4 bg-[#e6692c] text-white text-sm font-semibold uppercase tracking-wider overflow-hidden cursor-pointer whitespace-nowrap rounded-lg shadow-lg shadow-[#e6692c]/25 hover:shadow-xl hover:shadow-[#e6692c]/30 transition-all duration-300 flex items-center justify-center gap-2">
              <i className="ri-bar-chart-line text-lg" />
              Financial Highlights
            </a>
            <a href="#reports"
              className="group px-8 py-4 border-2 border-[#7bbf45] text-[#7bbf45] text-sm font-semibold uppercase tracking-wider hover:bg-[#7bbf45] hover:text-white transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap rounded-lg">
              <i className="ri-file-chart-line text-lg" />
              Annual Reports
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="bg-white/90 backdrop-blur-md border-t border-[#1a2b4a]/8 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index}
                  className={`py-5 px-4 text-center border-r border-[#1a2b4a]/8 last:border-r-0 transition-all duration-1000 hover:bg-[#e6692c]/4 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${1200 + index * 150}ms` }}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className={`${stat.icon} text-[#7bbf45] text-sm`} />
                    </div>
                    <p className="text-2xl lg:text-3xl font-bold text-[#e6692c]">{stat.value}</p>
                  </div>
                  <p className="text-[#1a2b4a]/50 text-xs uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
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
      `}</style>
    </section>
  );
}
