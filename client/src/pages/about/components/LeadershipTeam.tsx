
import { useEffect, useRef, useState } from "react";
import BubbleBackground from "../../../components/feature/BubbleBackground";

export default function LeadershipTeam() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const leaders = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Chief Executive Officer",
      image: "https://readdy.ai/api/search-image?query=Professional%20corporate%20headshot%20of%20an%20Indian%20male%20CEO%20in%20his%2050s%20wearing%20a%20dark%20navy%20suit%20and%20tie%20with%20confident%20smile%20against%20a%20clean%20light%20gray%20studio%20background%20professional%20lighting%20high%20quality%20portrait&width=400&height=480&seq=leader1&orientation=portrait",
      linkedin: "#",
    },
    {
      name: "Dr. Priya Sharma",
      role: "Chief Scientific Officer",
      image: "https://readdy.ai/api/search-image?query=Professional%20corporate%20headshot%20of%20an%20Indian%20female%20scientist%20executive%20in%20her%2040s%20wearing%20elegant%20business%20attire%20with%20warm%20professional%20smile%20against%20a%20clean%20light%20gray%20studio%20background%20professional%20lighting%20high%20quality%20portrait&width=400&height=480&seq=leader2&orientation=portrait",
      linkedin: "#",
    },
    {
      name: "Arun Venkatesh",
      role: "Chief Operating Officer",
      image: "https://readdy.ai/api/search-image?query=Professional%20corporate%20headshot%20of%20an%20Indian%20male%20executive%20COO%20in%20his%2045s%20wearing%20a%20charcoal%20gray%20suit%20with%20confident%20expression%20against%20a%20clean%20light%20gray%20studio%20background%20professional%20lighting%20high%20quality%20portrait&width=400&height=480&seq=leader3&orientation=portrait",
      linkedin: "#",
    },
    {
      name: "Meera Krishnan",
      role: "Chief Financial Officer",
      image: "https://readdy.ai/api/search-image?query=Professional%20corporate%20headshot%20of%20an%20Indian%20female%20CFO%20executive%20in%20her%2040s%20wearing%20sophisticated%20business%20blazer%20with%20professional%20demeanor%20against%20a%20clean%20light%20gray%20studio%20background%20professional%20lighting%20high%20quality%20portrait&width=400&height=480&seq=leader4&orientation=portrait",
      linkedin: "#",
    },
    {
      name: "Dr. Sanjay Patel",
      role: "Head of R&D",
      image: "https://readdy.ai/api/search-image?query=Professional%20corporate%20headshot%20of%20an%20Indian%20male%20research%20director%20in%20his%2050s%20wearing%20a%20white%20lab%20coat%20over%20business%20shirt%20with%20intellectual%20expression%20against%20a%20clean%20light%20gray%20studio%20background%20professional%20lighting%20high%20quality%20portrait&width=400&height=480&seq=leader5&orientation=portrait",
      linkedin: "#",
    },
    {
      name: "Kavitha Rajan",
      role: "Head of Quality Assurance",
      image: "https://readdy.ai/api/search-image?query=Professional%20corporate%20headshot%20of%20an%20Indian%20female%20quality%20director%20in%20her%2040s%20wearing%20professional%20business%20attire%20with%20confident%20smile%20against%20a%20clean%20light%20gray%20studio%20background%20professional%20lighting%20high%20quality%20portrait&width=400&height=480&seq=leader6&orientation=portrait",
      linkedin: "#",
    },
  ];

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = "https://via.placeholder.com/400x480?text=Image+Unavailable";
  };

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      <BubbleBackground count={18} minRadius={20} maxRadius={80} opacity={0.12} colors={['rgba(230,105,44,', 'rgba(123,191,69,', 'rgba(26,43,74,']} />

      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(123,191,69,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(123,191,69,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-8 h-px bg-[#e6692c]" />
            <span className="text-[#e6692c] text-xs font-semibold tracking-[0.25em] uppercase">Our Leaders</span>
            <span className="w-8 h-px bg-[#e6692c]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4a] mb-4 uppercase tracking-wide">
            Leadership Team
          </h2>
          <p className="text-[#1a2b4a]/55 max-w-3xl mx-auto text-base leading-relaxed">
            Meet the visionary leaders driving Refex Life Sciences towards excellence in pharmaceutical innovation and global healthcare solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className={`group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: isVisible ? `${150 + index * 100}ms` : '0ms' }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={leader.image}
                  alt={leader.name}
                  onError={handleImgError}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b4a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <a
                  href={leader.linkedin}
                  className="absolute bottom-4 right-4 w-9 h-9 bg-[#e6692c] rounded-lg flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-[#cf5a22]"
                  aria-label={`${leader.name} LinkedIn`}
                >
                  <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
                    <title>LinkedIn</title>
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.025-3.036-1.851-3.036-1.853 0-2.136 1.447-2.136 2.944v5.661H9.352V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.369-1.85 3.603 0 4.268 2.37 4.268 5.452v6.289zM5.337 7.433c-1.144 0-2.07-.926-2.07-2.07 0-1.144.926-2.07 2.07-2.07 1.145 0 2.07.926 2.07 2.07 0 1.144-.925 2.07-2.07 2.07zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723v20.554C0 23.23.792 24 1.771 24h20.451C23.208 24 24 23.23 24 22.277V1.723C24 .771 23.208 0 22.225 0z" />
                  </svg>
                </a>
              </div>
              <div className="p-5 border-t-4 border-[#e6692c] group-hover:border-[#7bbf45] transition-colors duration-300">
                <h3 className="text-base font-bold text-[#1a2b4a] mb-1 group-hover:text-[#e6692c] transition-colors duration-300 uppercase tracking-wide">
                  {leader.name}
                </h3>
                <p className="text-[#1a2b4a]/55 font-medium text-sm">{leader.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
