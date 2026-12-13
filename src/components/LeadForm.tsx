import { useState, type FormEvent } from "react";
import { EMAIL, FORMSUBMIT_URL, FREEBIE_PDF_URL } from "../lib/site";

type Status = "idle" | "submitting" | "success" | "error";

interface LeadFormProps {
  id: string;
  formName: string;
  subject: string;
  submitLabel: string;
  successMessage: string;
  messageLabel?: string;
  showPdfDownload?: boolean;
}

export default function LeadForm({
  id,
  formName,
  subject,
  submitLabel,
  successMessage,
  messageLabel,
  showPdfDownload = false,
}: LeadFormProps) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const honey = String(data.get("_honey") ?? "");
    if (honey.trim() !== "") {
      setStatus("success");
      form.reset();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setStatus("submitting");
    try {
      const response = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          form: formName,
          ...(message ? { message } : {}),
          _subject: subject,
          _captcha: "false",
          _template: "table",
          _replyto: email,
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const pdfReady = showPdfDownload && FREEBIE_PDF_URL !== "";

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-ember/40 bg-ember/10 p-5" role="status">
        <p className="text-base font-medium text-foreground">{successMessage}</p>
        {pdfReady && (
          <a href={FREEBIE_PDF_URL} className="btn-ember mt-4" download>
            Download the PDF
          </a>
        )}
      </div>
    );
  }

  return (
    <form id={id} className="flex flex-col gap-5" onSubmit={onSubmit} noValidate={false}>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={`${id}-honey`}>Company</label>
        <input
          id={`${id}-honey`}
          type="text"
          name="_honey"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-name`} className="text-sm font-semibold">
          Name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          className="field"
          placeholder="Your name"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-email`} className="text-sm font-semibold">
          Email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
          placeholder="you@email.com"
        />
      </div>

      {messageLabel && (
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-message`} className="text-sm font-semibold">
            {messageLabel}
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={4}
            className="field resize-y min-h-28"
            placeholder="A few sentences is enough."
          />
        </div>
      )}

      <button type="submit" className="btn-ember mt-1" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : submitLabel}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-300" role="alert">
          That didn&apos;t send. Email{" "}
          <a className="underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>{" "}
          and I&apos;ll take it from there.
        </p>
      )}
    </form>
  );
}
