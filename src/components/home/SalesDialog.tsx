"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/lime/ui/dialog";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/lime/ui/field";
import { Input } from "@/components/lime/ui/input";
import { Textarea } from "@/components/lime/ui/textarea";
import { SALES } from "@/data/site";
import { useI18n } from "@/i18n/context";

// "Contact sales": a short form that drafts the letter in the reader's own mail app, addressed to sales, so
// nothing is stored on our side. The address is shown too, with a copy button, for people without a mail app.

type Errors = Partial<Record<"name" | "email" | "company", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SalesDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useI18n();
  const s = t.sales;
  const [errors, setErrors] = useState<Errors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const form = { name: get("name"), email: get("email"), company: get("company"), seats: get("seats"), message: get("message") };
    const next: Errors = {};
    if (!form.name) next.name = s.required;
    if (!form.company) next.company = s.required;
    if (!EMAIL.test(form.email)) next.email = form.email ? s.emailInvalid : s.required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const body = [
      `${s.name}: ${form.name}`,
      `${s.email}: ${form.email}`,
      `${s.company}: ${form.company}`,
      form.seats && `${s.seats}: ${form.seats}`,
      "",
      form.message,
    ]
      .filter((line) => line !== "" || form.message)
      .join("\n");
    window.location.href = `mailto:${SALES.email}?subject=${encodeURIComponent(s.subject(form.company))}&body=${encodeURIComponent(body)}`;
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) setErrors({}); onOpenChange(next); }}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{s.title}</DialogTitle>
          <DialogDescription>{s.text}</DialogDescription>
        </DialogHeader>
        <form
          noValidate
          onSubmit={submit}
          onChange={(event) => {
            const key = (event.target as unknown as HTMLInputElement).name as keyof Errors;
            if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest);
          }}
          className="flex flex-col gap-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name" invalid={!!errors.name}>
              <FieldLabel>{s.name}</FieldLabel>
              <Input autoComplete="name" />
              <FieldError match={!!errors.name}>{errors.name}</FieldError>
            </Field>
            <Field name="company" invalid={!!errors.company}>
              <FieldLabel>{s.company}</FieldLabel>
              <Input autoComplete="organization" />
              <FieldError match={!!errors.company}>{errors.company}</FieldError>
            </Field>
            <Field name="email" invalid={!!errors.email}>
              <FieldLabel>{s.email}</FieldLabel>
              <Input type="email" autoComplete="email" inputMode="email" />
              <FieldError match={!!errors.email}>{errors.email}</FieldError>
            </Field>
            <Field name="seats">
              <FieldLabel>{s.seats}</FieldLabel>
              <Input type="number" min={1} inputMode="numeric" />
              <FieldDescription>{s.seatsHint}</FieldDescription>
            </Field>
          </div>
          <Field name="message">
            <FieldLabel>{s.message}</FieldLabel>
            <Textarea name="message" autoGrow />
            <FieldDescription>{s.messageHint}</FieldDescription>
          </Field>
          <p className="flex flex-wrap items-center gap-x-1 text-sm text-fg-2">
            {s.sendHint}
            <a href={`mailto:${SALES.email}`} className="font-medium text-fg">{SALES.email}</a>
            <CopyButton value={SALES.email} label={s.copy} />
          </p>
          <DialogFooter>
            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">{s.send}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
