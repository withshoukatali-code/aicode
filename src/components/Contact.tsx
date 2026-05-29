import { MapPin, Phone, Clock } from "lucide-react";
import { AdmissionForm } from "./AdmissionForm";

export function Contact() {
  return (
    <section id="contact" className="px-5 md:px-8 py-24 border-t border-border bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-xs text-primary mb-3">// 04_visit_us</div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Walk in. Start building.
          </h2>
          <p className="mt-5 text-muted-foreground text-pretty">
            Drop by our Miraj campus, call to book a slot, or request admission
            online — we'll WhatsApp you back.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <InfoCard icon={MapPin} label="Address">
              2nd Floor, Vedika Heights,<br />
              Near HDFC Bank, Hira Hotel Chowk,<br />
              Shivaji Road, Miraj, Sangli, Maharashtra
            </InfoCard>
            <InfoCard icon={Phone} label="Call">
              <a href="tel:+919421567466" className="text-foreground text-xl font-bold tracking-tight hover:text-primary transition">
                +91 94215 67466
              </a>
            </InfoCard>
            <InfoCard icon={Clock} label="Hours">
              Mon – Sat · 9:00 AM – 8:00 PM
            </InfoCard>
            <div className="rounded-md overflow-hidden border border-border bg-surface h-56">
              <iframe
                title="Innovative Academy Institute, Miraj location map"
                src="https://www.google.com/maps?q=Vedika+Heights+Shivaji+Road+Miraj&output=embed"
                className="w-full h-full grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <AdmissionForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 rounded-md border border-border bg-surface">
      <div className="flex items-center gap-3 mb-3">
        <div className="size-8 rounded-sm bg-primary/10 border border-primary/20 grid place-items-center text-primary">
          <Icon className="size-4" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          [{label}]
        </span>
      </div>
      <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
