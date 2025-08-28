import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background with floating particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800 dark:from-gray-800 dark:via-gray-900 dark:to-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+")`
          }}></div>
        </div>
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">
            {/* Interactive name with mouse follow effect */}
            <div className="relative">
              <h1 
                className="text-5xl lg:text-7xl font-black mb-6 fade-in tracking-tight leading-none"
                data-testid="text-hero-title"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                  transform: isHovered ? `translate(${(mousePosition.x - window.innerWidth/2) * 0.01}px, ${(mousePosition.y - window.innerHeight/2) * 0.01}px)` : 'translate(0, 0)',
                  transition: 'transform 0.3s ease-out'
                }}
              >
                안녕하세요,<br />
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-gray-200 via-gray-100 to-gray-300 dark:from-gray-300 dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent animate-pulse">
                    강호준
                  </span>
                  <span className="absolute -inset-1 bg-gradient-to-r from-gray-300/20 to-gray-400/20 dark:from-gray-400/20 dark:to-gray-500/20 blur-lg -z-10 opacity-75"></span>
                </span>
                입니다
              </h1>
            </div>

            {/* Typing effect subtitle */}
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-300">Available for hire</span>
                </div>
              </div>
              
              <p className="text-xl lg:text-2xl mb-8 text-gray-100 dark:text-gray-300 fade-in leading-relaxed" data-testid="text-hero-description">
                혁신적인 웹 개발자이자 창의적인 문제 해결사로서,<br />
                <span className="text-gray-200 dark:text-gray-100 font-semibold">사용자 중심의 디지털 경험</span>을 만들어갑니다.
              </p>
            </div>

            {/* Enhanced CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 fade-in">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="group relative px-8 py-4 bg-white text-gray-700 dark:text-gray-900 rounded-xl font-bold text-lg hover:bg-gray-50 dark:hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-xl overflow-hidden"
                data-testid="button-contact"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>연락하기</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-400 to-gray-600 dark:from-gray-500 dark:to-gray-700 opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </Button>
              
              <Button 
                onClick={() => scrollToSection('portfolio')}
                variant="outline"
                className="group px-8 py-4 border-2 border-white/80 text-white rounded-xl font-bold text-lg hover:bg-white hover:text-gray-700 dark:hover:text-gray-900 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-white/5"
                data-testid="button-portfolio"
              >
                <span className="flex items-center space-x-2">
                  <span>포트폴리오 보기</span>
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </span>
              </Button>
            </div>

            {/* Social proof indicators */}
            <div className="flex items-center space-x-6 pt-4 fade-in">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 dark:from-gray-500 dark:to-gray-700 border-2 border-white/50"></div>
                  ))}
                </div>
                <span className="text-sm text-gray-200 dark:text-gray-300">50+ 만족한 클라이언트</span>
              </div>
            </div>
          </div>

          {/* Geometric design element instead of profile image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Abstract geometric shapes */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-500 dark:from-gray-600 dark:to-gray-800 rounded-2xl rotate-12 opacity-80 group-hover:rotate-6 transition-transform duration-500"></div>
                <div className="absolute inset-4 bg-gradient-to-tl from-gray-200 to-gray-400 dark:from-gray-700 dark:to-gray-900 rounded-2xl -rotate-6 opacity-90 group-hover:rotate-3 transition-transform duration-700"></div>
                <div className="absolute inset-8 bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-800 dark:to-gray-950 rounded-2xl rotate-3 group-hover:-rotate-12 transition-transform duration-500 flex items-center justify-center">
                  <div className="text-6xl lg:text-8xl font-black text-gray-600 dark:text-gray-400 opacity-50">HJ</div>
                </div>
                
                {/* Floating skill badges around geometric design */}
                <div className="absolute -top-4 -right-4 bg-gray-800/80 dark:bg-gray-200/80 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white dark:text-gray-900 border border-gray-600/30 dark:border-gray-400/30 animate-bounce" style={{animationDelay: '0.5s'}}>
                  React
                </div>
                <div className="absolute -bottom-4 -left-4 bg-gray-800/80 dark:bg-gray-200/80 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white dark:text-gray-900 border border-gray-600/30 dark:border-gray-400/30 animate-bounce" style={{animationDelay: '1s'}}>
                  TypeScript
                </div>
                <div className="absolute top-1/2 -left-8 bg-gray-800/80 dark:bg-gray-200/80 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white dark:text-gray-900 border border-gray-600/30 dark:border-gray-400/30 animate-bounce" style={{animationDelay: '1.5s'}}>
                  Node.js
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-ping"></div>
        </div>
        <div className="mt-2 text-white/70 text-sm animate-bounce">
          <svg className="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}