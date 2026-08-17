import { useState, useEffect, useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types";

const defaultProjects: Project[] = [
  {
    id: "1",
    title: "智能任务管理系统",
    description: "基于 React 和 Node.js 的企业级任务协作平台，支持实时同步、拖拽排序、甘特图视图。",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f0d74d?w=800&h=500&fit=crop",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "2",
    title: "电商数据分析仪表盘",
    description: "可视化数据大屏，集成多维度数据分析，实时销售监控，智能报表生成。",
    tags: ["Vue 3", "ECharts", "Python", "FastAPI"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "3",
    title: "AI 代码助手插件",
    description: "VS Code 扩展插件，集成大语言模型，提供智能代码补全、重构建议和错误诊断。",
    tags: ["TypeScript", "VS Code API", "OpenAI"],
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "4",
    title: "微服务网关系统",
    description: "高性能 API 网关，支持流量控制、服务发现、负载均衡、分布式追踪。",
    tags: ["Go", "gRPC", "Redis", "Docker"],
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
    demoUrl: "#",
    repoUrl: "#",
  },
];

interface ProjectsProps {
  projects?: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const data = projects?.length ? projects : defaultProjects;
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-project-id");
            if (id) {
              setVisibleItems((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const cards = sectionRef.current?.querySelectorAll("[data-project-id]");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            项目作品
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            精选近期完成的项目，涵盖 Web 应用、数据可视化、开发工具等多个领域
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {data.map((project, index) => (
            <div
              key={project.id}
              data-project-id={project.id}
              className={`group bg-card rounded-2xl overflow-hidden border border-border card-hover ${
                visibleItems.has(project.id) ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs bg-secondary/80 hover:bg-secondary"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.demoUrl && (
                    <Button
                      size="sm"
                      className="btn-transition flex-1"
                      asChild
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        演示
                      </a>
                    </Button>
                  )}
                  {project.repoUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="btn-transition flex-1"
                      asChild
                    >
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        源码
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
