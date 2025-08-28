import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { ExternalLink, Github, Code2, Zap, Eye } from "lucide-react";

export default function PortfolioSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: "날씨 웹 페이지 개발",
      description: "실시간 날씨 정보를 제공하는 반응형 웹 애플리케이션. 지역별 날씨 조회와 7일 예보 기능을 포함한 사용자 친화적인 인터페이스 구현.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
      demoLink: "#",
      githubLink: "https://github.com/misty6760?tab=repositories",
      category: "웹",
      status: "완료",
      gradient: "from-gray-500 to-gray-700",
      highlights: ["실시간 날씨", "반응형 디자인", "API 연동"]
    }
  ];

  const categories = ["전체", "웹"];
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const filteredProjects = selectedCategory === "전체" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-gray-900 dark:bg-gray-900">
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
        
        {/* Projects Grid - Center single project */}
        <div className="flex justify-center">
          <div className="max-w-md">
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
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center space-y-4">
            <p className="text-muted-foreground dark:text-gray-300 text-lg">더 많은 프로젝트와 경험이 궁금하신가요?</p>
            <Button 
              className="group bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-700 dark:to-gray-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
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