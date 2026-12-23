import { actions } from "astro:actions"
import { useState, useTransition } from "react"

import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { contactFormRules } from "../const/form-config"

import type { ContactFormData } from "../types/contact-form-data"
import type { Lang } from "@/types/i18n"
import type { ContactCopy } from "../components/ContactForm"

type Params = {
  contact: ContactCopy
  lang: Lang
}

export function useContactForm({ contact, lang }: Params) {
  const [isPending, startTransition] = useTransition()
  const [hasFailed, setHasFailed] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>()

  const rules = contactFormRules(contact.validation)

  const onSubmit = handleSubmit((formData) => {
    setHasFailed(false)

    startTransition(async () => {
      try {
        const { data, error } = await actions.sendContactEmail(formData)

        if (error || !data.ok) {
          setHasFailed(true)
          return
        }

        toast.success(data.message[lang])
        reset()
      } catch {
        setHasFailed(true)
      }
    })
  })

  return { register, errors, isPending, hasFailed, onSubmit, rules }
}
