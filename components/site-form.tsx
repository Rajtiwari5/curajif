"use client"

import { useEffect, useRef, useState } from "react"
import { FORMS_EMAIL, MAX_FILE_BYTES, type FormId } from "@/lib/forms"

interface SiteFormProps {
  form: FormId
  className?: string
  success: string
  /** Runs before sending; return false to stop (used by multi-step forms). */
  beforeSend?: (el: HTMLFormElement) => boolean
  noValidate?: boolean
  children: (sending: boolean) => React.ReactNode
}

/** Form that emails its answers through /api/forms and says plainly whether that worked. */
export default function SiteForm({ form, className, success, beforeSend, noValidate, children }: SiteFormProps) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle")
  const [error, setError] = useState("")
  const done = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (state !== "sent") return
    done.current?.focus({ preventScroll: true })
    done.current?.scrollIntoView({ block: "center", behavior: "smooth" })
  }, [state])

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const el = e.currentTarget
    if (state === "sending" || (beforeSend && !beforeSend(el))) return
    setError("")

    const data = new FormData(el)
    const size = [...data.values()].reduce((n, v) => n + (typeof v === "string" ? 0 : v.size), 0)
    if (size > MAX_FILE_BYTES) {
      setError("The file is too large. Please keep it under 4 MB.")
      return
    }
    data.set("_form", form)

    setState("sending")
    try {
      const res = await fetch("/api/forms", { method: "POST", body: data })
      if (res.ok) {
        setState("sent")
        return
      }
      const body = await res.json().catch(() => null)
      setError(body?.error ?? "Your form could not be sent.")
    } catch {
      setError("Your form could not be sent. Please check your connection.")
    }
    setState("idle")
  }

  if (state === "sent") {
    return (
      <p ref={done} tabIndex={-1} className="formok" role="status">
        {success}
      </p>
    )
  }

  return (
    <form className={className} onSubmit={submit} noValidate={noValidate}>
      {children(state === "sending")}
      <input type="text" name="_website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && (
        <p className="formerr full" role="alert">
          {error} Your answers are still here, so you can try again, or email us at{" "}
          <a href={`mailto:${FORMS_EMAIL}`}>{FORMS_EMAIL}</a>.
        </p>
      )}
    </form>
  )
}
