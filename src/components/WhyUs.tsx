import { MapPin, Briefcase, Users, Rocket } from "lucide-react";

const points = [
  { icon: MapPin, title: "The only one in Sangli–Miraj", desc: "Bringing Bangalore-grade tech education to Western Maharashtra." },
  { icon: Briefcase, title: "Industry-led curriculum", desc: "Designed by working engineers — the stacks companies actually hire for." },
  { icon: Users, title: "Small batches, real mentorship", desc: "1-on-1 attention. Real code reviews. Personal career roadmaps." },
  { icon: Rocket, title: "Project-first methodology", desc: "Every student ships real apps and builds a portfolio that gets interviews." },
];

const stats = [
  { n: "15+", l: "Years experience" },
  { n: "500+", l: "Students trained" },
  { n: "4", l: "Specialized tracks" },
  { n: "#1", l: "In the region" },
];

export function WhyUs() {
  return (
    <section id="why-us" className="px-5 md:px-8 py-24 border-t border-border bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-xs text-primary mb-3">// 02_why_us</div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Local access to <span className="text-primary">global standards.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {points.map((p) => (
            <div key={p.title} className="flex gap-5">
              <div className="size-11 shrink-0 rounded-sm border border-primary/30 bg-primary/5 grid place-items-center text-primary">
                <p.icon className="size-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1.5">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-md overflow-hidden">
          {stats.map((s) => (
            <div key={s.l} className="bg-surface p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">{s.n}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
