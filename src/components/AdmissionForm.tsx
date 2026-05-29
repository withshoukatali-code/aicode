import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Send, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const COURSES = [
  "Programming Fundamentals",
  "Full Stack Development",
  "AI & Machine Learning",
  "Software Engineering",
  "Other",
];

const ADMIN_PHONE = "919421567466"; // wa.me format, no +

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "Phone can only contain digits and + - ( )"),
  email: z
    .string()
    .trim()
    .max(255)
    .email("Invalid email")
    .optional()
    .or(z.literal("")),
  course: z.string().min(2, "Select a course").max(100),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

type FormState = z.infer<typeof schema>;

const initial: FormState = { name: "", phone: "", email: "", course: "", message: "" };

export function AdmissionForm() {
  const [data, setData] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [loading, setLoading] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Partial<Record<keyof FormState, string>> = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path[0] as keyof FormState] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    const payload = {
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      course: parsed.data.course,
      message: parsed.data.message || null,
    };

    const { error } = await supabase.from("admission_requests").insert(payload);
    setLoading(false);

    if (error) {
      toast.error("Could not submit. Please try again or call us.");
      return;
    }

    toast.success("Request received! We'll get back to you shortly.");

    // Open WhatsApp with a pre-filled message to the institute
    const text = encodeURIComponent(
      `Hello, I'd like to enquire about admission.\n\n` +
        `Name: ${payload.name}\n` +
        `Phone: ${payload.phone}\n` +
        (payload.email ? `Email: ${payload.email}\n` : "") +
        `Course: ${payload.course}\n` +
        (payload.message ? `Message: ${payload.message}\n` : "")
    );
    window.open(`https://wa.me/${ADMIN_PHONE}?text=${text}`, "_blank", "noopener,noreferrer");

    setData(initial);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-md border border-border bg-surface p-6 md:p-8 space-y-4"
      noValidate
    >
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">
          // request_admission
        </div>
        <h3 className="text-xl font-bold tracking-tight">Request Admission</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Fill the form — we'll WhatsApp you back within a few hours.
        </p>
      </div>

      <Field label="Full Name" error={errors.name}>
        <input
          type="text"
          value={data.name}
          onChange={(e) => set("name", e.target.value)}
          maxLength={100}
          className={inputCls}
          placeholder="Your name"
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Phone" error={errors.phone}>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => set("phone", e.target.value)}
            maxLength={20}
            className={inputCls}
            placeholder="+91 …"
          />
        </Field>
        <Field label="Email (optional)" error={errors.email}>
          <input
            type="email"
            value={data.email}
            onChange={(e) => set("email", e.target.value)}
            maxLength={255}
            className={inputCls}
            placeholder="you@example.com"
          />
        </Field>
      </div>

      <Field label="Course Interested In" error={errors.course}>
        <select
          value={data.course}
          onChange={(e) => set("course", e.target.value)}
          className={inputCls}
        >
          <option value="">Select a course</option>
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message (optional)" error={errors.message}>
        <textarea
          value={data.message}
          onChange={(e) => set("message", e.target.value)}
          maxLength={1000}
          rows={3}
          className={inputCls}
          placeholder="Anything you'd like us to know"
        />
      </Field>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground font-semibold text-sm h-11 hover:opacity-90 transition disabled:opacity-60"
      >
        {loading ? (
          "Submitting…"
        ) : (
          <>
            <Send className="size-4" /> Submit & open WhatsApp
          </>
        )}
      </button>

      <p className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
        <MessageCircle className="size-3 text-primary" />
        On submit we'll save your request and open WhatsApp to confirm.
      </p>
    </form>
  );
}

const inputCls =
  "w-full h-10 px-3 rounded-md bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5">
        {label}
      </span>
      {children}
      {error && <span className="block mt-1 text-[11px] text-destructive">{error}</span>}
    </label>
  );
}
