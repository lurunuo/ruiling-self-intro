import { useEffect, useRef, useState } from "react";
import { Code2, Database, Globe, Zap, Briefcase, GraduationCap } from "lucide-react";
import type { AboutProps } from "@/types";

const skillHighlights = [
  { icon: Code2, title: "前端开发", desc: "React, Vue, TypeScript" },
  { icon: Database, title: "后端开发", desc: "Node.js, Python, Go" },
  { icon: Globe, title: "全栈架构", desc: "系统设计, 性能优化" },
  { icon: Zap, title: "工程化", desc: "CI/CD, Docker, K8s" },
];

const experiences = [
  {
    year: "2022 - 至今",
    title: "高级前端工程师",
    company: "某知名互联网公司",
    icon: Briefcase,
  },
  {
    year: "2019 - 2022",
    title: "全栈开发工程师",
    company: "某科技创业公司",
    icon: Briefcase,
  },
  {
    year: "2015 - 2019",
    title: "计算机科学与技术",
    company: "某重点大学",
    icon: GraduationCap,
  },
];

export function About({ bio }: AboutProps) {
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 md:py-32 bg-background"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-start transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* 左侧：头像和简介 */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=developer&backgroundColor=b6e3f4`}
                alt="头像"
                className="w-32 h-32 rounded-2xl shadow-lg bg-card"
              />
              <div className="text-center sm:text-left">
                <h2 className="text-3xl font-bold text-foreground mb-2">
                  关于我
                </h2>
                <p className="text-muted-foreground">Full Stack Developer</p>
              </div>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {bio}
            </p>

            {/* 技能亮点 */}
            <div className="grid grid-cols-2 gap-4">
              {skillHighlights.map((skill, index) => (
                <div
                  key={skill.title}
                  className="p-4 rounded-xl bg-card border border-border card-hover"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <skill.icon className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold text-foreground text-sm">
                    {skill.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {skill.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧：工作经历时间线 */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              经历时间线
            </h3>

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="relative pl-8 pb-6 last:pb-0"
                  style={{ transitionDelay: `${(index + 4) * 100}ms` }}
                >
                  {/* 时间线 */}
                  <div className="absolute left-0 top-0 w-px h-full bg-border">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary" />
                  </div>

                  <div className="space-y-1">
                    <span className="text-sm font-medium text-primary">
                      {exp.year}
                    </span>
                    <h4 className="font-semibold text-foreground">
                      {exp.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {exp.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
