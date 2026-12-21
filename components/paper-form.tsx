import type React from "react"
import type { ReactNode } from "react"
import PageHero from "@/components/page-hero"

interface PaperFormProps {
  children: ReactNode
  title: string
  highlight?: string
  description: string
  crumb: { href: string; label: string }
}

/** Application form set on the foundation's letterhead, overlapping the page header. */
export function PaperForm({ children, title, highlight, description, crumb }: PaperFormProps) {
  return (
    <main id="main">
      <PageHero compact eyebrow="Get started" title={title} highlight={highlight} description={description} crumbs={[crumb]} />
      <section className="doc-sec">
        <div className="wrap">
          <div className="doc">
            <div className="doc-head">
              <div className="doc-brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/CIF Logo Final.png" alt="" />
                <div>
                  <b>CURAJ Incubation Foundation</b>
                  <span>Central University of Rajasthan</span>
                </div>
              </div>
              <address>
                Bandarsindri, Tehsil Kishangarh
                <br />
                Ajmer, Rajasthan 305817
              </address>
            </div>
            <div className="doc-body">{children}</div>
          </div>
        </div>
      </section>
    </main>
  )
}

export function PaperFormField({
  label,
  children,
  required = false,
  className = "",
}: {
  label?: string
  children: ReactNode
  required?: boolean
  className?: string
}) {
  return (
    <div className={`pf-field ${className}`}>
      {label && (
        <label>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      {children}
    </div>
  )
}

export function PaperInput({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input aria-label={props.placeholder} className={`pf-input ${className}`} {...props} />
}

export function PaperTextarea({ className = "", ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`pf-input ${className}`} {...props} />
}

export function PaperSelect({ className = "", children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={`pf-input ${className}`} {...props}>
      {children}
    </select>
  )
}

type ChoiceProps = React.InputHTMLAttributes<HTMLInputElement> & { label?: string }

export function PaperCheckbox({ label, className = "", ...props }: ChoiceProps) {
  return (
    <label className={`pf-choice ${className}`}>
      <input type="checkbox" {...props} />
      {label && <span>{label}</span>}
    </label>
  )
}

export function PaperRadio({ label, className = "", ...props }: ChoiceProps) {
  return (
    <label className={`pf-choice ${className}`}>
      <input type="radio" {...props} />
      {label && <span>{label}</span>}
    </label>
  )
}

export function PaperButton({ className = "btn-primary", children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn ${className}`} {...props}>
      {children}
    </button>
  )
}
