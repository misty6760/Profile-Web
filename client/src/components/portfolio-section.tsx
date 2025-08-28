import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PortfolioSection() {
  const projects = [
    {
      title: "이커머스 플랫폼",
      description: "React와 Node.js를 활용한 풀스택 쇼핑몰 플랫폼. 결제 시스템 통합 및 실시간 재고 관리 기능 구현.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Node.js", "MongoDB"],
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "태스크 관리 앱",
      description: "Vue.js 기반의 협업 도구. 실시간 알림, 파일 공유, 프로젝트 진행률 추적 기능 제공.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Vue.js", "Firebase", "Socket.io"],
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "데이터 분석 대시보드",
      description: "기업용 데이터 시각화 플랫폼. 실시간 차트, 인터랙티브 그래프, 사용자 맞춤 리포트 생성.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "D3.js", "Python"],
      demoLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground fade-in" data-testid="text-portfolio-title">포트폴리오</h2>
          <p className="text-xl text-muted-foreground fade-in" data-testid="text-portfolio-subtitle">제가 작업한 주요 프로젝트들을 확인해보세요</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="bg-card rounded-xl border border-border overflow-hidden card-hover fade-in">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-48 object-cover"
                data-testid={`img-project-${index}`}
              />
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground" data-testid={`text-project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`text-project-description-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      data-testid={`badge-tech-${index}-${techIndex}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a 
                    href={project.demoLink} 
                    className="text-primary hover:underline"
                    data-testid={`link-demo-${index}`}
                  >
                    라이브 데모
                  </a>
                  <a 
                    href={project.githubLink} 
                    className="text-primary hover:underline"
                    data-testid={`link-github-${index}`}
                  >
                    GitHub
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            data-testid="button-more-projects"
          >
            더 많은 프로젝트 보기
          </Button>
        </div>
      </div>
    </section>
  );
}
