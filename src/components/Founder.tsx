import founder from "@/assets/founder.jpg";

export function Founder() {
  return (
    <section id="founder" className="px-5 md:px-8 py-20 border-t border-border">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-2 flex justify-center">
          <div className="relative w-56 md:w-64">
            <div className="absolute -inset-2 bg-primary/15 blur-2xl rounded-full" aria-hidden />
            <div className="relative rounded-full overflow-hidden border-4 border-primary/40 bg-surface aspect-square shadow-xl">
              <img
                src={founder}
                alt="Mr. Shoukatali Mujawar, Founder & CEO of Innovative Academy Institute"
                width={512}
                height={512}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="font-mono text-xs text-primary mb-3">// 03_meet_the_founder</div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Mr. Shoukatali Mujawar
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Founder &amp; CEO</p>
          <p className="mt-1 text-xs font-mono uppercase tracking-widest text-primary">
            B.E. · 15+ Years Experience
          </p>

          <div className="mt-6 space-y-4 text-sm text-muted-foreground leading-relaxed max-w-2xl">
            <p>
              With over 15 years across software development and technical
              education, Shoukatali founded Innovative Academy to give the
              students of Sangli &amp; Miraj direct access to the tools, mindset
              and discipline used by engineers at top product companies.
            </p>
            <p>
              His teaching philosophy is simple: stop memorizing, start
              building. Every batch is mentored personally — from the first
              line of code to the first real-world deployment.
            </p>
          </div>

          <blockquote className="mt-6 pl-4 border-l-2 border-primary text-foreground text-sm md:text-base italic max-w-2xl">
            &ldquo;Talent in this region has never been the problem. Access
            has. We&apos;re here to change that.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
