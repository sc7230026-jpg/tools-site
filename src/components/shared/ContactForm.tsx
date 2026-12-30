"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { contactEmail } from "@/lib/site";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [notice, setNotice] = useState<string | null>(null);

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      setNotice(null);
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName.trim()) nextErrors.firstName = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Please enter a message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!contactEmail) {
      // Honest state: no inbox is configured yet, so nothing is sent.
      setNotice(
        "Email contact isn't configured yet, so your message has not been sent. Please check back later — and in the meantime, the calculator and guides need no sign-up.",
      );
      return;
    }

    const name = `${form.firstName.trim()} ${form.lastName.trim()}`.trim();
    const subject = form.subject.trim() || "RetireSmart inquiry";
    const body = `${form.message.trim()}\n\n— ${name} (${form.email.trim()})`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setNotice(
      "Your email app should open with the message ready to send. If it doesn't, please email us directly.",
    );
  };

  const inputClass =
    "h-12 bg-slate-50 border-transparent focus:bg-white focus:border-slate-200 transition-all rounded-xl";
  const labelClass =
    "text-xs font-black uppercase tracking-widest text-primary/60";
  const errorClass = "text-sm font-medium text-red-600";

  return (
    <form className="space-y-8" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label htmlFor="first-name" className={labelClass}>First Name</Label>
          <Input
            id="first-name"
            placeholder="John"
            className={inputClass}
            value={form.firstName}
            onChange={update("firstName")}
            aria-invalid={Boolean(errors.firstName)}
          />
          {errors.firstName && <p className={errorClass}>{errors.firstName}</p>}
        </div>
        <div className="space-y-3">
          <Label htmlFor="last-name" className={labelClass}>Last Name</Label>
          <Input
            id="last-name"
            placeholder="Smith"
            className={inputClass}
            value={form.lastName}
            onChange={update("lastName")}
          />
        </div>
      </div>
      <div className="space-y-3">
        <Label htmlFor="email" className={labelClass}>Email Address</Label>
        <Input
          id="email"
          type="email"
          placeholder="Your email address"
          className={inputClass}
          value={form.email}
          onChange={update("email")}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <p className={errorClass}>{errors.email}</p>}
      </div>
      <div className="space-y-3">
        <Label htmlFor="subject" className={labelClass}>Subject</Label>
        <Input
          id="subject"
          placeholder="Question about the calculator"
          className={inputClass}
          value={form.subject}
          onChange={update("subject")}
        />
      </div>
      <div className="space-y-3">
        <Label htmlFor="message" className={labelClass}>Message</Label>
        <textarea
          id="message"
          className="flex min-h-[160px] w-full rounded-xl border-transparent bg-slate-50 px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/5 focus:bg-white focus:border-slate-200 transition-all disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Tell us more about your inquiry..."
          value={form.message}
          onChange={update("message")}
          aria-invalid={Boolean(errors.message)}
        ></textarea>
        {errors.message && <p className={errorClass}>{errors.message}</p>}
      </div>

      {notice && (
        <div
          role="status"
          className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-primary"
        >
          {notice}
        </div>
      )}

      <Button
        type="submit"
        className="w-full h-14 text-base font-black uppercase tracking-widest rounded-xl bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/10 group"
        size="lg"
      >
        Send Inquiry <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </Button>
    </form>
  );
}
