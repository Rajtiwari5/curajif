"use client"

import { useState } from "react"

const inquiryTypes = [
  "Program Application",
  "Partnership Opportunities",
  "Mentorship Inquiry",
  "Investment Opportunities",
  "Media & Press",
  "General Information",
  "Other",
]

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <p className="formok" role="status">
        Thank you for reaching out. We&apos;ll get back to you as soon as possible.
      </p>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="firstName">First name *</label>
        <input id="firstName" name="firstName" required autoComplete="given-name" />
      </div>
      <div>
        <label htmlFor="lastName">Last name *</label>
        <input id="lastName" name="lastName" required autoComplete="family-name" />
      </div>
      <div>
        <label htmlFor="email">Email address *</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div>
        <label htmlFor="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="company">Company / organisation</label>
        <input id="company" name="company" autoComplete="organization" />
      </div>
      <div>
        <label htmlFor="inquiryType">Inquiry type *</label>
        <select id="inquiryType" name="inquiryType" required defaultValue="">
          <option value="" disabled>
            Select inquiry type
          </option>
          {inquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="full">
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" required />
      </div>
      <div className="full">
        <label className="chk">
          <input type="checkbox" name="consent" required /> I agree to the privacy policy and terms of service *
        </label>
      </div>
      <div className="full">
        <button className="btn btn-primary" type="submit">
          Send message
        </button>
      </div>
    </form>
  )
}
