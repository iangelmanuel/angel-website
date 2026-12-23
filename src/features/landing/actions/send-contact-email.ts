import { defineAction } from "astro:actions"
import { z } from "astro/zod"
import { Resend } from "resend"

import { SITE } from "@/config/site"
import { contactEmailHTML } from "../libs/contact-email-html"

import { ui } from "@/i18n/ui"

// Resend solo acepta remitentes de un dominio verificado. Sin uno, su dirección
// de pruebas entrega únicamente al correo dueño de la cuenta de Resend.
const FROM_EMAIL = import.meta.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev"

export const sendContactEmail = defineAction({
  input: z.object({
    name: z.string().min(2).max(100),
    email: z.email(),
    subject: z.string().min(2).max(100),
    message: z.string().min(10).max(1000)
  }),

  handler: async ({ name, email, subject, message }) => {
    try {
      const key = import.meta.env.RESEND_API_KEY
      const resend = new Resend(key)

      if (!key) {
        throw new Error("RESEND_API_KEY is not set in environment variables.")
      }

      const response = await resend.emails.send({
        from: `${SITE.info.name} <${FROM_EMAIL}>`,
        to: SITE.contact.email,
        replyTo: email,
        subject,
        html: contactEmailHTML(name, email, subject, message)
      })

      if (response.error) {
        console.error("[contact] Resend:", response.error.message)

        return {
          ok: false,
          message: ui.actions.contactForm.error
        }
      }

      return {
        ok: true,
        message: ui.actions.contactForm.success
      }
    } catch (error) {
      console.error("[contact]", error)

      return {
        ok: false,
        message: ui.actions.contactForm.error
      }
    }
  }
})
