import { useState, type FormEvent } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { newId, todayIso, updateSite, useSite } from "@/lib/site-store";
import { Icon } from "./Icon";
import { btnNavy, inputCls, labelCls } from "./ui";

export function validateEnquiry(v: { name: string; email: string; message: string }): Record<string, string> {
  const errors: Record<string, string> = {};
  if (v.name.trim().length < 2) errors["name"] = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors["email"] = "Please enter a valid email address.";
  if (v.message.trim().length < 10) errors["message"] = "Please write at least 10 characters.";
  return errors;
}

export function EnquiryForm({ type }: { type: "Admission" | "Contact" }) {
  const { programs } = useSite();
  const empty = { name: "", email: "", phone: "", subject: "", message: "" };
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const set = (k: keyof typeof empty, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const ok = updateSite((d) => ({
      ...d,
      enquiries: [
        {
          id: newId(),
          type,
          name: values.name.trim().slice(0, 100),
          email: values.email.trim().slice(0, 200),
          phone: values.phone.trim().slice(0, 30),
          subject: values.subject.trim().slice(0, 150),
          message: values.message.trim().slice(0, 2000),
          status: "New",
          date: todayIso(),
        },
        ...d.enquiries,
      ],
    }));
    setFailed(!ok);
    if (ok) {
      setDone(true);
      setValues(empty);
    }
  };

  if (done) {
    return (
      <div role="status" className="rounded-sm border border-gold/60 bg-card p-8 text-center shadow-elegant">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl text-navy">Enquiry recorded</h3>
        <p className="mt-3 text-muted-foreground">
          Thank you. This is a demo: your enquiry was saved in this browser only and no email was sent. It now appears in the admin panel under Enquiries.
        </p>
        <button type="button" onClick={() => setDone(false)} className="mt-6 font-semibold text-royal underline-offset-4 hover:underline cursor-pointer">
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <p className="mt-1 text-sm text-destructive">{errors[k]}</p> : null);
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-sm border border-border bg-card p-6 shadow-elegant sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${type}-name`} className={labelCls}>Full name</label>
          <input id={`${type}-name`} className={inputCls} maxLength={100} value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors["name"]} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${type}-email`} className={labelCls}>Email</label>
          <input id={`${type}-email`} type="email" className={inputCls} maxLength={200} value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors["email"]} />
          {err("email")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${type}-phone`} className={labelCls}>Phone (optional)</label>
          <input id={`${type}-phone`} type="tel" className={inputCls} maxLength={30} value={values.phone} onChange={(e) => set("phone", e.target.value)} />
        </div>
        <div>
          {type === "Admission" ? (
            <>
              <span id="program-label" className={labelCls}>Program of interest</span>
              <Select value={values.subject} onValueChange={(v) => set("subject", v)}>
                <SelectTrigger aria-labelledby="program-label" className="h-[46px] rounded-sm border-input bg-card text-base">
                  <SelectValue placeholder="Select a program" />
                </SelectTrigger>
                <SelectContent>
                  {programs.map((p) => (
                    <SelectItem key={p.id} value={p.title}>
                      {p.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          ) : (
            <>
              <label htmlFor={`${type}-subject`} className={labelCls}>Subject (optional)</label>
              <input id={`${type}-subject`} className={inputCls} maxLength={150} value={values.subject} onChange={(e) => set("subject", e.target.value)} />
            </>
          )}
        </div>
      </div>
      <div>
        <label htmlFor={`${type}-message`} className={labelCls}>Message</label>
        <textarea id={`${type}-message`} rows={5} className={inputCls} maxLength={2000} value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors["message"]} />
        {err("message")}
      </div>
      {failed && <p className="text-sm text-destructive">Your browser's storage is full, so the enquiry could not be saved.</p>}
      <div className="grid gap-3 sm:flex sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">Demo form: enquiries are stored in this browser, not emailed.</p>
        <button type="submit" className={btnNavy}>
          {type === "Admission" ? "Submit Admission Enquiry" : "Send Message"}
        </button>
      </div>
    </form>
  );
}
