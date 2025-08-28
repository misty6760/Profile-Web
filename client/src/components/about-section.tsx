import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Briefcase, Heart } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-900 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white fade-in" data-testid="text-about-title">소개</h2>
          <p className="text-xl text-gray-300 fade-in" data-testid="text-about-subtitle">저에 대해 더 알아보세요</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <h3 className="text-2xl font-semibold mb-6 text-white" data-testid="text-about-greeting">안녕하세요! 저는 강호준입니다.</h3>
            <p className="text-gray-300 mb-6 leading-relaxed" data-testid="text-about-description-1">
              2년간의 개발 경험을 바탕으로 사용자 친화적이고 혁신적인 웹 애플리케이션을 개발하는 것에 열정을 가지고 있습니다. 
              최신 기술 트렌드를 빠르게 습득하고 적용하여 비즈니스 목표 달성에 기여하는 것을 목표로 합니다.
            </p>
            <p className="text-gray-300 mb-6 leading-relaxed" data-testid="text-about-description-2">
              Next.js, HTML, CSS, JavaScript 등 다양한 프론트엔드 기술과 Python, C, C++, Java 등 백엔드 기술에 능숙하며, 
              사용자 경험(UX)과 성능 최적화에 특별한 관심을 가지고 있습니다.
            </p>
            <div className="grid grid-cols-1 gap-6">
              <Card className="text-center p-4 bg-gray-800 rounded-lg border border-gray-700">
                <CardContent className="p-0">
                  <div className="text-3xl font-bold text-cyan-400 mb-2" data-testid="text-experience-years">2+</div>
                  <div className="text-gray-300" data-testid="text-experience-label">경력</div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="space-y-6 fade-in">
            <Card className="bg-gray-800 p-6 rounded-xl border border-gray-700 card-hover">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <GraduationCap className="text-2xl text-cyan-400 mr-4" />
                  <h4 className="text-xl font-semibold text-white" data-testid="text-education-title">학력</h4>
                </div>
                <p className="text-gray-300" data-testid="text-education-details">단국대학교부속소프트웨어고등학교 재학</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-800 p-6 rounded-xl border border-gray-700 card-hover">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Heart className="text-2xl text-cyan-400 mr-4" />
                  <h4 className="text-xl font-semibold text-white" data-testid="text-interests-title">관심사</h4>
                </div>
                <p className="text-gray-300" data-testid="text-interests-details">웹 프로그래밍, 사진 촬영, 코딩</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
