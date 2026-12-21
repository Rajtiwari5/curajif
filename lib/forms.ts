/** Forms the site accepts, with the subject line used for the email. */
export const FORMS = {
  contact: "Contact message",
  apply: "Incubation application",
  idea: "Business idea",
  registration: "Incubatee registration",
  startup: "Startup introduction",
} as const

export type FormId = keyof typeof FORMS

/** Mailbox that receives submissions unless FORM_TO is set. */
export const FORMS_EMAIL = "ia.cif@curaj.ac.in"

/** Vercel rejects request bodies above 4.5 MB, so files stop a little short of that. */
export const MAX_FILE_BYTES = 4 * 1024 * 1024
export const FILE_TYPES = ["pdf", "doc", "docx", "ppt", "pptx", "jpg", "jpeg", "png", "webp"]
