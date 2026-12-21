"use client"

import { useRef, useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import SiteForm from "@/components/site-form"
import {
  PaperForm,
  PaperFormField,
  PaperInput,
  PaperTextarea,
  PaperSelect,
  PaperCheckbox,
  PaperButton,
} from "@/components/paper-form"

export default function BusinessIdeaPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 3

  const steps = useRef<(HTMLFieldSetElement | null)[]>([])

  /** Show the browser's own messages for the step on screen. */
  const stepIsValid = () => {
    const field = [...(steps.current[currentStep - 1]?.elements ?? [])].find(
      (el) => !(el as HTMLInputElement).checkValidity(),
    )
    ;(field as HTMLInputElement | undefined)?.reportValidity()
    return !field
  }

  const goTo = (step: number) => {
    setCurrentStep(step)
    document.querySelector(".steps")?.scrollIntoView({ block: "center" })
  }

  /** Enter or the main button moves on until the last step, then sends. */
  const beforeSend = () => {
    if (!stepIsValid()) return false
    if (currentStep === totalSteps) return true
    goTo(currentStep + 1)
    return false
  }

  return (
    <>
      <Header />
      <PaperForm title="Submit your" highlight="idea" description="Three short steps: who you are, what you are building and the support you need." crumb={{ href: "/submit-idea", label: "Submit your idea" }}>
        <ol className="steps" aria-label={`Step ${currentStep} of ${totalSteps}`}>
          {["Basic information", "Business details", "Requirements"].map((label, i) => (
            <li key={label} aria-current={i + 1 === currentStep ? "step" : undefined} className={i < currentStep ? "on" : ""}>
              <span>0{i + 1}</span> {label}
            </li>
          ))}
        </ol>

        <SiteForm
          form="idea"
          noValidate
          className="space-y-6"
          beforeSend={beforeSend}
          success="Thank you. We have received your idea and will get back to you by email."
        >
          {(sending) => (
            <>
          <fieldset ref={(el) => void (steps.current[0] = el)} hidden={currentStep !== 1} className="space-y-6">
              <h3>Basic Information</h3>

              <PaperFormField label="Select University" required>
                <PaperSelect name="university" required>
                  <option value="">Select University</option>
                  <option value="Central University of Rajasthan (CURAJ)">
                    Central University of Rajasthan (CURAJ)
                  </option>
                  <option value="Mahatma Gandhi Kashi Vidyapith University (MGKVU)">
                    Mahatma Gandhi Kashi Vidyapith University (MGKVU)
                  </option>
                  <option value="Veer Bahadur Singh Purvanchal University (VBSPU)">
                    Veer Bahadur Singh Purvanchal University (VBSPU)
                  </option>
                </PaperSelect>
              </PaperFormField>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PaperFormField label="Your Name" required>
                  <PaperInput type="text" name="name" placeholder="Enter your name" required />
                </PaperFormField>

                <PaperFormField label="Phone Number" required>
                  <PaperInput type="tel" name="phone_number" placeholder="Enter your phone number" required />
                </PaperFormField>
              </div>

              <PaperFormField label="Your Email" required>
                <PaperInput type="email" name="email" placeholder="Enter your email" required />
              </PaperFormField>

              <PaperFormField label="My Idea Stage" required>
                <PaperSelect name="idea_stage" required>
                  <option value="">Select Stage</option>
                  <option value="A Concept (In my mind)">A Concept (In my mind)</option>
                  <option value="Early Stage (I have developed a prototype)">
                    Early Stage (I have developed a prototype)
                  </option>
                  <option value="Expansion (Growing user/customer base)">Expansion (Growing user/customer base)</option>
                  <option value="Mature (I want to expand)">Mature (I want to expand)</option>
                </PaperSelect>
              </PaperFormField>

              <div className="space-y-4">
                <PaperCheckbox label="My Business/Idea is technology based" name="tech_based" />
                <PaperCheckbox
                  label="My business/idea provides an innovative solution to a particular problem"
                  name="innovative_solution"
                />
                <PaperCheckbox
                  label="My business/idea provides value to a potential customer beyond its cost"
                  name="value_beyond_cost"
                />
              </div>

              <PaperFormField label="Industry" required>
                <PaperSelect name="industry" required>
                  <option value="">Select Industry</option>
                  <option value="Energy">Energy</option>
                  <option value="Clean Tech">Clean Tech</option>
                  <option value="Healthcare/Bio Tech">Healthcare/Bio Tech</option>
                  <option value="Software as Service">Software as Service</option>
                  <option value="Education">Education</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Fintech">Fintech</option>
                  <option value="Others">Others</option>
                </PaperSelect>
              </PaperFormField>
            </fieldset>

          <fieldset ref={(el) => void (steps.current[1] = el)} hidden={currentStep !== 2} className="space-y-6">
              <h3>Business Details</h3>

              <PaperFormField label="Name of Business/Idea" required>
                <PaperInput type="text" name="business_name" required />
              </PaperFormField>

              <PaperFormField label="What is your product or service?" required>
                <PaperTextarea name="product_service" rows={4} required />
              </PaperFormField>

              <PaperFormField label="Why it is Unique?" required>
                <PaperTextarea name="unique_text" rows={4} required />
              </PaperFormField>

              <PaperFormField label="Who are your customers/clients?" required>
                <PaperInput type="text" name="customers" required />
              </PaperFormField>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PaperFormField label="Age Group (From - To)">
                  <div className="flex space-x-2">
                    <PaperInput type="number" name="age_from" placeholder="From" min="0" />
                    <PaperInput type="number" name="age_to" placeholder="To" min="0" />
                  </div>
                </PaperFormField>

                <PaperFormField label="Present Team Size" required>
                  <PaperInput type="number" name="team_size" min="1" required />
                </PaperFormField>
              </div>

              <PaperFormField label="Location" required>
                <PaperSelect name="location" required>
                  <option value="">Select Location</option>
                  <option value="Local (near me)">Local (near me)</option>
                  <option value="Few cities">Few cities</option>
                  <option value="States">States</option>
                  <option value="Whole country">Whole country</option>
                  <option value="Global">Global</option>
                </PaperSelect>
              </PaperFormField>
            </fieldset>

          <fieldset ref={(el) => void (steps.current[2] = el)} hidden={currentStep !== 3} className="space-y-6">
              <h3>Requirements & Submission</h3>

              <PaperFormField label="I am looking for:">
                <div className="space-y-3">
                  <PaperCheckbox
                    label="Expert advice on My Idea/Concept product/Service"
                    name="requirement_expert_advice"
                  />
                  <PaperCheckbox
                    label="Space and infrastructure to develop the service/product"
                    name="requirement_space_infrastructure"
                  />
                  <PaperCheckbox
                    label="Funding to launch the already developed/product service"
                    name="requirement_funding"
                  />
                  <PaperCheckbox
                    label="Form a company and other legal formalities"
                    name="requirement_legal_formalities"
                  />
                  <PaperCheckbox label="Grow my team" name="requirement_grow_team" />
                </div>
              </PaperFormField>

              <PaperFormField label="Upload a supporting file (optional, up to 4 MB)">
                <input
                  type="file"
                  name="file_upload" accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.webp"
                  className="pf-file"
                />
              </PaperFormField>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PaperFormField label="Budget for Pre-launch">
                  <PaperInput type="number" name="budget_pre_launch" />
                </PaperFormField>

                <PaperFormField label="Budget for Prototype Development">
                  <PaperInput type="number" name="budget_prototype" />
                </PaperFormField>
              </div>

              <PaperFormField label="How are you going to fund your venture?">
                <div className="space-y-3">
                  <PaperCheckbox label="Self/Bootstrap" name="funding[]" value="Self/Bootstrap" />
                  <PaperCheckbox
                    label="Borrow from Family and Friends"
                    name="funding[]"
                    value="Borrow from Family and Friends"
                  />
                  <PaperCheckbox label="Find a seed Investor" name="funding[]" value="Find a seed Investor" />
                  <PaperCheckbox label="Find a Government Grant" name="funding[]" value="Find a Government Grant" />
                </div>
              </PaperFormField>
            </fieldset>

          <div className="flex justify-between pt-8">
            {currentStep > 1 && (
              <PaperButton type="button" onClick={() => goTo(currentStep - 1)} className="btn-outline noarrow">
                Previous
              </PaperButton>
            )}

            <div className="ml-auto">
              <PaperButton type="submit" disabled={sending}>
                {currentStep < totalSteps ? "Next step" : sending ? "Sending…" : "Submit business idea"}
              </PaperButton>
            </div>
          </div>
            </>
          )}
        </SiteForm>
      </PaperForm>
      <Footer />
    </>
  )
}
