import { Calendar, Clock, ArrowRight } from "lucide-react";
import type { ArticlesProps, Article } from "@/types";

const defaultArticles: Article[] = [
  {
    id: "1",
    title: "React 19 新特性深度解析",
    excerpt: "深入探讨 React 19 带来的重大更新，包括 Server Components、Actions、use 等新特性的使用场景和最佳实践。",
    date: "2024-12-15",
    readTime: "8 分钟",
    tags: ["React", "前端", "JavaScript"],
  },
  {
    id: "2",
    title: "TypeScript 高级类型体操指南",
    excerpt: "从基础到进阶，全面掌握 TypeScript 类型系统的核心概念和高级技巧，提升代码的类型安全性。",
    date: "2024-11-28",
    readTime: "12 分钟",
    tags: ["TypeScript", "前端"],
  },
  {
    id: "3",
    title: "构建高性能 Node.js 微服务",
    excerpt: "分享在实际项目中构建可扩展微服务架构的经验，包括服务拆分、通信机制和性能优化策略。",
    date: "2024-10-20",
    readTime: "15 分钟",
    tags: ["Node.js", "后端", "微服务"],
  },
  {
    id: "4",
    title: "前端性能优化实战手册",
    excerpt: "从加载性能到运行时性能，全方位讲解前端性能优化的实用技巧和工具，让你的应用飞起来。",
    date: "2024-09-10",
    readTime: "10 分钟",
    tags: ["性能优化", "前端"],
  },
];

export function Articles({ articles }: ArticlesProps) {
  const data = articles?.length ? articles : defaultArticles;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            技术文章
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            分享技术心得，记录学习历程
          </p>
        </div>

        <div className="grid gap-6">
          {data.map((article, index) => (
            <article
              key={article.id}
              className="group bg-card rounded-2xl p-6 sm:p-8 border border-border card-hover cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                    <span>阅读全文</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
