import type { Locale } from "@/middleware"

export function getLocalizedPathName(pathname: string | null, locale: Locale): string {
  const segments = (pathname || "/").split("/")
  const currentLocale = segments[1]

  if (currentLocale === "es" || currentLocale === "pt" || currentLocale === "en") {
    segments[1] = locale
  } else {
    segments.splice(1, 0, locale)
  }

  return segments.join("/")
}

export function shouldShowCountryNotice(currentLang: Locale, targetLang: Locale): boolean {
  return currentLang !== targetLang && (targetLang === "pt" || targetLang === "en")
}
