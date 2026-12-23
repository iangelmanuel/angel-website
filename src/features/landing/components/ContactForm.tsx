import { SITE } from "@/config/site"

import { useContactForm } from "../hooks/use-contact-form"

import type { ui } from "@/i18n/ui"
import type { ContactFormData } from "../types/contact-form-data"
import type { Lang, Resolved } from "@/types/i18n"

export type ContactCopy = Resolved<typeof ui.contact>

const AUTOCOMPLETE: Partial<Record<keyof ContactFormData, string>> = {
  name: "name",
  email: "email"
}

type Props = {
  contact: ContactCopy
  lang: Lang
}

export function ContactForm({ contact, lang }: Props) {
  const { register, errors, isPending, hasFailed, onSubmit, rules } =
    useContactForm({
      contact,
      lang
    })

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {contact.form.map((field) => {
          const id = field.id as keyof ContactFormData
          const errorId = `${field.id}-error`
          const control = {
            "id": field.id,
            "placeholder": field.placeholder,
            "required": true,
            "aria-invalid": Boolean(errors[id]),
            "aria-describedby": errors[id] ? errorId : undefined
          }
          const isWide = field.type === "textarea" || field.id === "subject"

          return (
            <div
              key={field.id}
              className={isWide ? "col-span-1 sm:col-span-2" : ""}
            >
              <label
                htmlFor={field.id}
                className="field-label"
              >
                {field.label}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  {...control}
                  rows={4}
                  className="field field-textarea"
                  {...register(id, rules[id])}
                />
              ) : (
                <input
                  {...control}
                  type={field.type}
                  autoComplete={AUTOCOMPLETE[id]}
                  className="field"
                  {...register(id, rules[id])}
                />
              )}

              {errors[id] && (
                <span
                  id={errorId}
                  className="field-error"
                >
                  {errors[id]?.message}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {hasFailed && (
        <p
          role="alert"
          className="field-error text-center"
        >
          {contact.submit.errorMessage}{" "}
          <a
            href={`mailto:${SITE.contact.email}`}
            className="underline underline-offset-2"
          >
            {SITE.contact.email}
          </a>
        </p>
      )}

      <div className="pt-2 text-center">
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary btn-pill px-10 sm:px-12"
        >
          {isPending ? contact.submit.pendingLabel : contact.submit.label}
        </button>
      </div>
    </form>
  )
}
