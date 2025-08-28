import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-xl font-bold text-primary" data-testid="nav-logo">강호준</div>
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('hero')} 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-home"
            >
              홈
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-about"
            >
              소개
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-skills"
            >
              스킬
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-portfolio"
            >
              포트폴리오
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="nav-contact"
            >
              연락처
            </button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden p-2 text-muted-foreground hover:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <Menu className="text-xl" />
          </Button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-white/90 backdrop-blur-md">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('hero')} 
                className="text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="nav-mobile-home"
              >
                홈
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="nav-mobile-about"
              >
                소개
              </button>
              <button 
                onClick={() => scrollToSection('skills')} 
                className="text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="nav-mobile-skills"
              >
                스킬
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')} 
                className="text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="nav-mobile-portfolio"
              >
                포트폴리오
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="nav-mobile-contact"
              >
                연락처
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
