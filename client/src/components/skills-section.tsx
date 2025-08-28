import { Card, CardContent } from "@/components/ui/card";
import { Code, Server, Settings, Palette } from "lucide-react";

export default function SkillsSection() {
  const skillCategories = [
    {
      icon: <Code className="text-4xl text-yellow-500 mb-4" />,
      title: "Frontend",
      skills: ["Next.js", "HTML", "CSS", "JavaScript"]
    },
    {
      icon: <Server className="text-4xl text-green-500 mb-4" />,
      title: "Backend",
      skills: ["Python", "C", "C++", "Java"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-foreground fade-in" data-testid="text-skills-title">능력</h2>
          <p className="text-xl text-muted-foreground fade-in" data-testid="text-skills-subtitle">제가 보유한 기술 스택과 전문 분야입니다</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-card p-6 rounded-xl border border-border card-hover fade-in">
              <CardContent className="p-0">
                <div className="text-center mb-6">
                  {category.icon}
                  <h3 className="text-xl font-semibold text-foreground" data-testid={`text-skill-category-${index}`}>
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex}
                      className="skill-badge px-3 py-2 rounded-full text-sm font-medium text-center"
                      data-testid={`text-skill-${index}-${skillIndex}`}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
