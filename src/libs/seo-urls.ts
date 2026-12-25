import { SITE } from "@/config/site"
import { DEFAULT_LANG, LANGS } from "@/i18n"

import type { Lang } from "@/types/i18n"

/**
 * Official address of a page in a language. `/es/...` repeats `/...`, and
 * `/formal` is the same content in another design: both point to the main one.
 */
export const officialUrl = (pathname: string, lang: Lang) => {
  const page = pathname
    .split("/")
    .filter(Boolean)
    .filter((part, i) => !(i === 0 && LANGS.includes(part as Lang)))
    .filter((part, i) => !(i === 0 && part === "formal"))
  const path = [lang === DEFAULT_LANG ? "" : lang, ...page]
    .filter(Boolean)
    .join("/")

  return new URL(`/${path}`, SITE.seo.url).href
}
