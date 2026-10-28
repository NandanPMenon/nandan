"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { profile } from "@/lib/content"

const fieldClass =
  "mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"

export function ContactForm() {
  const [opened, setOpened] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const subject = String(data.get("subject") ?? "").trim() || `Portfolio enquiry from ${name}`
    const message = String(data.get("message") ?? "").trim()
    const body = `${message}\n\n— ${name}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h2 className="text-xl font-bold">Send a message</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        This opens your email app with the message ready to send.
      </p>
      <div className="mt-6 grid gap-5">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          Subject
          <input name="subject" placeholder="e.g. Internship opportunity" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          Message
          <textarea name="message" required rows={5} className={`${fieldClass} resize-y`} />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Send className="size-4" aria-hidden="true" />
        Compose email
      </button>
      <p role="status" className="mt-4 text-sm text-muted-foreground">
        {opened ? `If your email app didn't open, write to ${profile.email}.` : ""}
      </p>
    </form>
  )
}
