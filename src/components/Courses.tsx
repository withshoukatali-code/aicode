import { Code2, BrainCircuit, Layers, Boxes } from "lucide-react";

const courses = [
  {
    id: "01",
    icon: Code2,
    title: "Programming Foundations",
    desc: "C, C++, Java and Python. Master logic, data structures and algorithms — the bedrock of every great engineer.",
    tags: ["C / C++", "Java", "Python", "DSA"],
  },
  {
    id: "02",
    icon: Layers,
    title: "Full Stack Web Development",
    desc: "Build real production apps with React, Node.js, databases and cloud deployment. Ship end-to-end.",
    tags: ["React", "Node.js", "MongoDB", "Deploy"],
  },
  {
    id: "03",
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    desc: "Python, neural networks, LLMs and applied ML. The only AI program in the Sangli–Miraj region.",
    tags: ["Python", "TensorFlow", "LLMs", "NLP"],
  },
  {
    id: "04",
    icon: Boxes,
    title: "Software Engineering",
    desc: "System design, version control, testing and architectural patterns used by top product companies.",
    tags: ["Git", "Design", "Testing", "Cloud"],
  },
];

export function Courses() {
  return (
    <section id="courses" className="px-5 md:px-8 py-24 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <div className="font-mono text-xs text-primary mb-3">// 01_curriculum</div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Specialized tracks for the modern engineer.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-pretty">
            Rigorous, project-led courses designed for students who want to
            build — not just memorize.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {courses.map((c) => (
            <article
              key={c.id}
              className="group relative p-7 rounded-md border border-border bg-surface hover:border-primary/50 transition-all"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="size-10 rounded-sm bg-primary/10 border border-primary/20 grid place-items-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <c.icon className="size-5" />
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">MOD_{c.id}</span>
              </div>
              <h3 className="text-lg font-bold mb-3">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{c.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-background border border-border text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
