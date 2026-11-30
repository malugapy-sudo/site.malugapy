import type { Locale } from "@/middleware"
import type { CountryNotice, LanguageOption } from "@/Typings/interfaces"

export const languageCodes: Locale[] = ["es", "pt", "en"]

export const languages: Record<Locale, LanguageOption> = {
  es: {
    label: "ES",
    flagUrl: "https://flagcdn.com/w20/es.png",
    switchLabel: "Cambiar idioma",
  },
  pt: {
    label: "PT",
    flagUrl: "https://flagcdn.com/w20/br.png",
    switchLabel: "Mudar idioma",
  },
  en: {
    label: "EN",
    flagUrl: "https://flagcdn.com/w20/us.png",
    switchLabel: "Change language",
  },
}

export const countryNotices: Partial<Record<Locale, CountryNotice>> = {
  pt: {
    title: "Atendimento no Paraguai",
    message: "A Maluga Telecom é uma provedora de internet do Paraguai. Nossos serviços estão disponíveis no Paraguai.",
    confirmLabel: "Entendi",
  },
  en: {
    title: "Service in Paraguay",
    message: "Maluga Telecom is an internet provider in Paraguay. Our services are available in Paraguay.",
    confirmLabel: "Got it",
  },
}
