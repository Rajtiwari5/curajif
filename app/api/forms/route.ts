import nodemailer from "nodemailer"
import { FORMS, FORMS_EMAIL, FILE_TYPES, MAX_FILE_BYTES, type FormId } from "@/lib/forms"

export const runtime = "nodejs"
export const maxDuration = 30

/**
 * Emails a form submission to the foundation.
 *
 * Environment: SMTP_USER and SMTP_PASS (for Gmail, an app password) are required.
 * FORM_TO, SMTP_HOST and SMTP_PORT are optional.
 */

const fail = (status: number, error: string) => Response.json({ error }, { status })

const EMAIL = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/

/** "phone_number" or "firstName" → "Phone number", "First name". */
const labelOf = (key: string) => {
  const words = key.replace(/\[\]$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").toLowerCase()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

export async function POST(req: Request) {
  // Browsers always send Origin on a cross-site POST; only this site may use the route.
  const origin = req.headers.get("origin")
  if (origin && origin.replace(/^https?:\/\//, "") !== req.headers.get("host")) return fail(403, "Not allowed.")

  let data: FormData
  try {
    data = await req.formData()
  } catch {
    return fail(400, "The form could not be read.")
  }

  const form = String(data.get("_form") ?? "")
  if (!Object.hasOwn(FORMS, form)) return fail(400, "Unknown form.")
  // Hidden field that only bots fill in. Answer as if it worked.
  if (data.get("_website")) return Response.json({ ok: true })

  const rows = new Map<string, string[]>()
  const attachments: { filename: string; content: Buffer }[] = []
  let bytes = 0
  let count = 0
  for (const [key, value] of data) {
    if (key.startsWith("_")) continue
    if (++count > 80 || key.length > 60) return fail(400, "The form has too many fields.")
    if (typeof value === "string") {
      if (value.length > 5000) return fail(400, "One of the answers is too long.")
      const text = value.trim()
      if (text) rows.set(key, [...(rows.get(key) ?? []), text === "on" ? "Yes" : text])
    } else if (value.size > 0) {
      bytes += value.size
      if (bytes > MAX_FILE_BYTES) return fail(413, "The file is too large. Please keep it under 4 MB.")
      if (!FILE_TYPES.includes(value.name.split(".").pop()?.toLowerCase() ?? "")) {
        return fail(415, `This file type is not accepted. Use ${FILE_TYPES.join(", ")}.`)
      }
      attachments.push({ filename: value.name, content: Buffer.from(await value.arrayBuffer()) })
    }
  }

  const email = rows.get("email")?.[0] ?? ""
  if (!EMAIL.test(email)) return fail(400, "Please enter a valid email address.")

  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465", FORM_TO = FORMS_EMAIL } = process.env
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("Form not sent: SMTP_USER and SMTP_PASS are not set.")
    return fail(503, "Online submission is not available right now.")
  }

  const title = FORMS[form as FormId]
  const who = rows.get("name")?.[0] ?? rows.get("promoter_name")?.[0] ?? [rows.get("firstName"), rows.get("lastName")].flat().filter(Boolean).join(" ")
  const lines = [...rows].map(([key, values]) => {
    const text = values.join(", ")
    return text.includes("\n") ? `${labelOf(key)}:\n${text}` : `${labelOf(key)}: ${text}`
  })

  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: SMTP_PORT === "465",
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 10_000,
        socketTimeout: 20_000,
      })
      .sendMail({
        from: { name: "CIF@CURAJ website", address: SMTP_USER },
        to: FORM_TO,
        replyTo: email,
        subject: `${title}${who ? `: ${who}` : ""}`.replace(/\s+/g, " ").slice(0, 150),
        text: `${title} from curajif.in\n\n${lines.join("\n\n")}\n\nReply to this email to answer the sender.`,
        attachments,
      })
  } catch (error) {
    console.error("Form not sent:", error instanceof Error ? error.message : error)
    return fail(502, "Your form could not be sent.")
  }
  return Response.json({ ok: true })
}
