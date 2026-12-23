import type { Lang } from "@/types/i18n"

const LOCALES: Record<Lang, string> = { es: "es-CO", en: "en-US" }

// Las fechas del contenido son días sin hora (medianoche UTC): formatear en otra
// zona horaria las movería al día anterior.
export const dateFormatter = (
  date: Date,
  lang: Lang,
  options: Intl.DateTimeFormatOptions
) =>
  new Intl.DateTimeFormat(LOCALES[lang], {
    timeZone: "UTC",
    ...options
  }).format(date)
