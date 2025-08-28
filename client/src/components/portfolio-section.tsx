import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { ExternalLink, Github, Code2, Zap, Eye } from "lucide-react";

export default function PortfolioSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: "이커머스 플랫폼",
      description: "React와 Node.js를 활용한 풀스택 쇼핑몰 플랫폼. 결제 시스템 통합 및 실시간 재고 관리 기능 구현.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
      demoLink: "#",
      githubLink: "#",
      category: "풀스택",
      status: "완료",
      gradient: "from-blue-500 to-purple-600",
      highlights: ["결제 시스템", "실시간 재고", "관리자 패널"]
    },
    {
      title: "태스크 관리 앱",
      description: "Vue.js 기반의 협업 도구. 실시간 알림, 파일 공유, 프로젝트 진행률 추적 기능 제공.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Vue.js", "Firebase", "Socket.io", "PWA"],
      demoLink: "#",
      githubLink: "#",
      category: "웹앱",
      status: "진행중",
      gradient: "from-green-500 to-teal-600",
      highlights: ["실시간 알림", "팀 협업", "파일 공유"]
    },
    {
      title: "데이터 분석 대시보드",
      description: "기업용 데이터 시각화 플랫폼. 실시간 차트, 인터랙티브 그래프, 사용자 맞춤 리포트 생성.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "D3.js", "Python", "FastAPI"],
      demoLink: "#",
      githubLink: "#",
      category: "데이터",
      status: "완료",
      gradient: "from-orange-500 to-red-600",
      highlights: ["실시간 차트", "데이터 시각화", "맞춤 리포트"]
    },
    {
      title: "AI 챗봇 플랫폼",
      description: "OpenAI GPT를 활용한 지능형 고객 서비스 챗봇. 자연어 처리 및 맥락 이해 기능을 통한 스마트 응답.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Next.js", "OpenAI", "TypeScript", "Prisma"],
      demoLink: "#",
      githubLink: "#",
      category: "AI",
      status: "베타",
      gradient: "from-purple-500 to-pink-600",
      highlights: ["AI 대화", "자연어 처리", "맥락 이해"]
    },
    {
      title: "블록체인 투표 시스템",
      description: "투명하고 안전한 디지털 투표를 위한 블록체인 기반 플랫폼. 스마트 컨트랙트로 조작 방지 보장.",
      image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Solidity", "Web3.js", "React", "Ethereum"],
      demoLink: "#",
      githubLink: "#",
      category: "블록체인",
      status: "완료",
      gradient: "from-indigo-500 to-blue-600",
      highlights: ["스마트 컨트랙트", "투명성", "보안"]
    },
    {
      title: "실시간 스트리밍 서비스",
      description: "WebRTC 기술을 활용한 라이브 스트리밍 플랫폼. 저지연 스트리밍과 실시간 채팅 기능 제공.",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["WebRTC", "Socket.io", "FFmpeg", "Redis"],
      demoLink: "#",
      githubLink: "#",
      category: "미디어",
      status: "진행중",
      gradient: "from-red-500 to-pink-600",
      highlights: ["WebRTC", "저지연", "실시간 채팅"]
    }
  ];

  const categories = ["전체", "풀스택", "웹앱", "데이터", "AI", "블록체인", "미디어"];
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const filteredProjects = selectedCategory === "전체" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-background dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 dark:bg-cyan-500/10 rounded-full mb-4">
            <Code2 className="w-5 h-5 text-primary dark:text-cyan-400 mr-2" />
            <span className="text-sm font-medium text-primary dark:text-cyan-400">Featured Work</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground dark:text-white fade-in" data-testid="text-portfolio-title">
            포트폴리오
          </h2>
          <p className="text-xl text-muted-foreground dark:text-gray-300 fade-in max-w-3xl mx-auto" data-testid="text-portfolio-subtitle">
            혁신적인 기술과 창의적인 솔루션으로 만들어낸 프로젝트들을 소개합니다. 
            각 프로젝트는 실제 문제 해결과 사용자 경험 개선에 중점을 두었습니다.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground dark:bg-cyan-500 dark:text-white shadow-lg scale-105'
                  : 'text-muted-foreground dark:text-gray-300 hover:text-primary dark:hover:text-cyan-400 hover:border-primary dark:hover:border-cyan-400'
              }`}
              data-testid={`filter-${category}`}
            >
              {category}
            </Button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card 
              key={index} 
              className="group relative bg-card dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer fade-in"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image with Overlay */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                  data-testid={`img-project-${index}`}
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center`}>
                  <div className="flex space-x-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Button
                      size="sm"
                      className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg"
                      data-testid={`button-demo-${index}`}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      미리보기
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white/10 border-white text-white hover:bg-white hover:text-gray-900 shadow-lg"
                      data-testid={`button-github-${index}`}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      코드
                    </Button>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <Badge 
                    variant="secondary" 
                    className={`${
                      project.status === '완료' ? 'bg-green-500/90' : 
                      project.status === '진행중' ? 'bg-blue-500/90' : 'bg-orange-500/90'
                    } text-white border-0 backdrop-blur-sm`}
                  >
                    {project.status}
                  </Badge>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="outline" className="bg-white/90 text-gray-900 border-0 backdrop-blur-sm">
                    {project.category}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-foreground dark:text-white group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors" data-testid={`text-project-title-${index}`}>
                    {project.title}
                  </h3>
                  <Zap className="w-5 h-5 text-primary dark:text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <p className="text-muted-foreground dark:text-gray-300 mb-4 leading-relaxed" data-testid={`text-project-description-${index}`}>
                  {project.description}
                </p>

                {/* Key Highlights */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <span
                        key={highlightIndex}
                        className="text-xs px-2 py-1 bg-primary/5 dark:bg-cyan-500/10 text-primary dark:text-cyan-400 rounded-md"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="px-3 py-1 bg-primary/10 dark:bg-cyan-500/10 text-primary dark:text-cyan-400 rounded-full text-sm font-medium border-0 hover:bg-primary/20 dark:hover:bg-cyan-500/20 transition-colors"
                      data-testid={`badge-tech-${index}-${techIndex}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex space-x-4">
                  <a 
                    href={project.demoLink} 
                    className="flex items-center space-x-2 text-primary dark:text-cyan-400 hover:text-primary/80 dark:hover:text-cyan-300 transition-colors group/link"
                    data-testid={`link-demo-${index}`}
                  >
                    <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    <span className="font-medium">라이브 데모</span>
                  </a>
                  <a 
                    href={project.githubLink} 
                    className="flex items-center space-x-2 text-muted-foreground dark:text-gray-400 hover:text-foreground dark:hover:text-white transition-colors group/link"
                    data-testid={`link-github-${index}`}
                  >
                    <Github className="w-4 h-4 group-hover/link:rotate-12 transition-transform" />
                    <span className="font-medium">GitHub</span>
                  </a>
                </div>
              </CardContent>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
            </Card>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center space-y-4">
            <p className="text-muted-foreground dark:text-gray-300 text-lg">더 많은 프로젝트와 경험이 궁금하신가요?</p>
            <Button 
              className="group bg-gradient-to-r from-primary to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              data-testid="button-more-projects"
            >
              <span className="mr-2">GitHub에서 더 보기</span>
              <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
