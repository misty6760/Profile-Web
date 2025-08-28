import { Button } from "@/components/ui/button";

export default function HeroSection() {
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
    <section id="hero" className="min-h-screen flex items-center gradient-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 fade-in" data-testid="text-hero-title">
              안녕하세요,<br />
              <span className="text-blue-200">강호준</span>입니다
            </h1>
            <p className="text-xl mb-8 text-blue-100 fade-in" data-testid="text-hero-description">
              혁신적인 웹 개발자이자 창의적인 문제 해결사로서, 사용자 중심의 디지털 경험을 만들어갑니다.
            </p>
            <div className="flex space-x-4 fade-in">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                data-testid="button-contact"
              >
                연락하기
              </Button>
              <Button 
                onClick={() => scrollToSection('portfolio')}
                variant="outline"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
                data-testid="button-portfolio"
              >
                포트폴리오 보기
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400" 
              alt="강호준 프로필 사진" 
              className="w-80 h-80 rounded-full object-cover shadow-2xl border-8 border-white/20 fade-in"
              data-testid="img-profile"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
