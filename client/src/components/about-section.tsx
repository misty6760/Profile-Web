import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Briefcase, Heart } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground fade-in" data-testid="text-about-title">소개</h2>
          <p className="text-xl text-muted-foreground fade-in" data-testid="text-about-subtitle">저에 대해 더 알아보세요</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <h3 className="text-2xl font-semibold mb-6 text-foreground" data-testid="text-about-greeting">안녕하세요! 저는 강호준입니다.</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-about-description-1">
              7년간의 풍부한 개발 경험을 바탕으로 사용자 친화적이고 혁신적인 웹 애플리케이션을 개발하는 것에 열정을 가지고 있습니다. 
              최신 기술 트렌드를 빠르게 습득하고 적용하여 비즈니스 목표 달성에 기여하는 것을 목표로 합니다.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-about-description-2">
              React, Vue.js, Node.js 등 다양한 프론트엔드 및 백엔드 기술에 능숙하며, 
              사용자 경험(UX)과 성능 최적화에 특별한 관심을 가지고 있습니다.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center p-4 bg-card rounded-lg border border-border">
                <CardContent className="p-0">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="text-experience-years">7+</div>
                  <div className="text-muted-foreground" data-testid="text-experience-label">년 경력</div>
                </CardContent>
              </Card>
              <Card className="text-center p-4 bg-card rounded-lg border border-border">
                <CardContent className="p-0">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="text-projects-count">50+</div>
                  <div className="text-muted-foreground" data-testid="text-projects-label">완료 프로젝트</div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="space-y-6 fade-in">
            <Card className="bg-card p-6 rounded-xl border border-border card-hover">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <GraduationCap className="text-2xl text-primary mr-4" />
                  <h4 className="text-xl font-semibold text-foreground" data-testid="text-education-title">학력</h4>
                </div>
                <p className="text-muted-foreground" data-testid="text-education-details">서울대학교 컴퓨터공학과 학사 (2014-2018)</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card p-6 rounded-xl border border-border card-hover">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Briefcase className="text-2xl text-primary mr-4" />
                  <h4 className="text-xl font-semibold text-foreground" data-testid="text-position-title">현재 직책</h4>
                </div>
                <p className="text-muted-foreground" data-testid="text-position-details">네이버 - 시니어 프론트엔드 개발자</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card p-6 rounded-xl border border-border card-hover">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Heart className="text-2xl text-primary mr-4" />
                  <h4 className="text-xl font-semibold text-foreground" data-testid="text-interests-title">관심사</h4>
                </div>
                <p className="text-muted-foreground" data-testid="text-interests-details">AI/ML, 오픈소스 기여, 기술 블로깅, 사진촬영</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
