import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Instagram, ExternalLink } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-muted dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground dark:text-white fade-in" data-testid="text-contact-title">연락</h2>
          <p className="text-xl text-muted-foreground dark:text-gray-300 fade-in" data-testid="text-contact-subtitle">언제든지 연락주세요! 함께 멋진 프로젝트를 만들어가요</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <h3 className="text-2xl font-semibold mb-6 text-foreground dark:text-white" data-testid="text-contact-greeting">함께 소통해요!</h3>
            <p className="text-muted-foreground dark:text-gray-300 mb-6 leading-relaxed" data-testid="text-contact-description">
              새로운 프로젝트, 협업 기회, 또는 단순한 대화 모든 것을 환영합니다. 
              언제든지 편하게 연락주세요!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 dark:bg-cyan-500/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary dark:text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground dark:text-white">이메일</h4>
                  <a href="mailto:kinghojoon12@gmail.com" className="text-muted-foreground dark:text-gray-300 hover:text-primary dark:hover:text-cyan-400 transition-colors" data-testid="link-email">
                    kinghojoon12@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 dark:bg-cyan-500/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary dark:text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground dark:text-white">전화</h4>
                  <p className="text-muted-foreground dark:text-gray-300" data-testid="text-phone">010-2695-7263</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6 fade-in">
            <h4 className="text-xl font-semibold text-foreground dark:text-white mb-6">소셜 미디어</h4>
            
            <Card className="bg-card dark:bg-gray-700 p-6 rounded-xl border border-border dark:border-gray-600 card-hover">
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Github className="text-2xl text-foreground dark:text-white mr-4" />
                    <div>
                      <h5 className="font-semibold text-foreground dark:text-white" data-testid="text-github-title">GitHub</h5>
                      <p className="text-sm text-muted-foreground dark:text-gray-300">코드와 프로젝트를 확인하세요</p>
                    </div>
                  </div>
                  <a 
                    href="https://github.com/misty6760?tab=repositories" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary dark:text-cyan-400 hover:text-primary/80 dark:hover:text-cyan-300 transition-colors"
                    data-testid="link-github"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card dark:bg-gray-700 p-6 rounded-xl border border-border dark:border-gray-600 card-hover">
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Instagram className="text-2xl text-foreground dark:text-white mr-4" />
                    <div>
                      <h5 className="font-semibold text-foreground dark:text-white" data-testid="text-instagram-title">Instagram</h5>
                      <p className="text-sm text-muted-foreground dark:text-gray-300">일상과 사진을 공유합니다</p>
                    </div>
                  </div>
                  <a 
                    href="https://www.instagram.com/river_hj_/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary dark:text-cyan-400 hover:text-primary/80 dark:hover:text-cyan-300 transition-colors"
                    data-testid="link-instagram"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card dark:bg-gray-700 p-6 rounded-xl border border-border dark:border-gray-600 card-hover">
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-sm">N</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-foreground dark:text-white" data-testid="text-blog-title">네이버 블로그</h5>
                      <p className="text-sm text-muted-foreground dark:text-gray-300">개발 이야기와 경험을 나눕니다</p>
                    </div>
                  </div>
                  <a 
                    href="https://blog.naver.com/misty6760" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary dark:text-cyan-400 hover:text-primary/80 dark:hover:text-cyan-300 transition-colors"
                    data-testid="link-blog"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="text-center mt-16">
          <a href="mailto:kinghojoon12@gmail.com">
            <Button 
              className="group bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-700 dark:to-gray-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              data-testid="button-contact-email"
            >
              <Mail className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              <span>이메일 보내기</span>
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}