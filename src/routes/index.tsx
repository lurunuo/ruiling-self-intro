import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { Articles } from "@/components/Articles";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

function PortfolioPage() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onNavClick={scrollToSection} />
      <main>
        <section id="home">
          <Hero
            name="张明远"
            title="全栈开发工程师"
            summary="专注于构建高性能、可扩展的 Web 应用。5年+开发经验，热爱开源，追求代码之美。"
          />
        </section>
        <section id="about">
          <About
            bio="我是一名热爱技术的全栈开发工程师，拥有丰富的前后端开发经验。擅长 React、Vue、Node.js 等技术栈，对系统架构和性能优化有深入理解。工作之余喜欢阅读技术博客、参与开源项目，持续学习新技术。"
          />
        </section>
        <section id="tech">
          <TechStack />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="articles">
          <Articles />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
