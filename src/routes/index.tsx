import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { Courses } from "@/components/Courses";
import { WhyUs } from "@/components/WhyUs";
import { Founder } from "@/components/Founder";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BlogSection } from "@/components/BlogSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Innovative Academy · Programming, AI & Full Stack in Miraj" },
      {
        name: "description",
        content:
          "The only institute in Sangli–Miraj teaching Programming, AI, Software Engineering and Full Stack Development. Founded by Mr. Shoukatali Mujawar (B.E., 15+ years).",
      },
      { property: "og:title", content: "Innovative Academy · Miraj" },
      {
        property: "og:description",
        content:
          "Industry-grade Programming, AI and Full Stack training in Miraj, Sangli.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />
      <TopBar />
      <Nav />
      <main>
        <Hero />
        <Courses />
        <WhyUs />
        <Founder />
        <ReviewsSection />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
