import { useEffect, useRef, useState } from "react";
import { Code2, Server, Wrench } from "lucide-react";
import type { TechStack as TechStackType } from "@/types";

const defaultTechStack: TechStackType[] = [
  // 前端
  { name: "React", icon: "⚛️", category: "frontend" },
  { name: "Vue.js", icon: "🟢", category: "frontend" },
  { name: "TypeScript", icon: "📘", category: "frontend" },
  { name: "Next.js", icon: "▲", category: "frontend" },
  { name: "Tailwind CSS", icon: "🎨", category: "frontend" },
  { name: "Vite", icon: "⚡", category: "frontend" },
  // 后端
  { name: "Node.js", icon: "🟩", category: "backend" },
  { name: "Python", icon: "🐍", category: "backend" },
  { name: "PostgreSQL", icon: "🐘", category: "backend" },
  { name: "Redis", icon: "🔴", category: "backend" },
  { name: "GraphQL", icon: "◈", category: "backend" },
  { name: "Docker", icon: "🐳", category: "backend" },
  // 工具
  { name: "Git", icon: "📦", category: "tools" },
  { name: "VS Code", icon: "📝", category: "tools" },
  { name: "Figma", icon: "🎭", category: "tools" },
  { name: "Linux", icon: "🐧", category: "tools" },
  { name: "Nginx", icon: "🌐", category: "tools" },
  { name: "AWS", icon: "☁️", category: "tools" },
];

interface TechStackProps {
  technologies?: TechStackType[];
}

export function TechStack({ technologies }: TechStackProps) {
  const techs = technologies?.length ? technologies : defaultTechStack;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { key: "frontend", label: "前端技术", icon: Code2 },
    { key: "backend", label: "后端技术", icon: Server },
    { key: "tools", label: "开发工具", icon: Wrench },
  ] as const;

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            技术栈
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            熟练掌握多种现代开发技术，持续学习新技术栈
          </p>
        </div>

        <div className="space-y-16">
          {categories.map((cat, catIndex) => {
            const catTechs = techs.filter((t) => t.category === cat.key);
            const Icon = cat.icon;

            return (
              <div
                key={cat.key}
                className={`transition-all duration-700 delay-${
                  (catIndex + 1) * 200
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {cat.label}
                  </h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {catTechs.map((tech, index) => (
                    <div
                      key={tech.name}
                      className={`group p-4 rounded-xl bg-card border border-border card-hover cursor-default transition-all duration-500 ${
                        isVisible
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      }`}
                      style={{ transitionDelay: `${catIndex * 100 + index * 50}ms` }}
                    >
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                          {tech.icon}
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {tech.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
