import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

import { getLocalizedPathName, shouldShowCountryNotice } from "@/components/ui/language-switcher/Controller"
import { countryNotices } from "@/components/ui/language-switcher/Model"
import { trackEvent } from "@/lib/analytics"
import type { Locale } from "@/middleware"
import type { CountryNotice } from "@/Typings/interfaces"
import { pendingNoticeKey } from "../Model"

export function useLanguageSwitcher(currentLang: Locale) {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [notice, setNotice] = useState<CountryNotice | null>(null)

  useEffect(() => {
    let pendingLocale: string | null = null

    try {
      pendingLocale = window.sessionStorage.getItem(pendingNoticeKey)
    } catch {
      return
    }

    if (pendingLocale !== currentLang) {
      return
    }

    window.sessionStorage.removeItem(pendingNoticeKey)
    const content = countryNotices[currentLang]

    if (!content) {
      return
    }

    const frame = window.requestAnimationFrame(() => {
      setNotice(content)
    })

    return () => {
      window.cancelAnimationFrame(frame)
    }
  }, [currentLang])

  function toggleMenu() {
    setIsOpen((wasOpen) => !wasOpen)
  }

  function changeLanguage(locale: Locale) {
    setIsOpen(false)

    if (locale === currentLang) {
      return
    }

    trackEvent("trocou_idioma", { idioma: locale })

    try {
      if (shouldShowCountryNotice(currentLang, locale)) {
        window.sessionStorage.setItem(pendingNoticeKey, locale)
      } else {
        window.sessionStorage.removeItem(pendingNoticeKey)
      }
    } catch {
      setNotice(countryNotices[locale] ?? null)
    }

    router.push(getLocalizedPathName(pathname, locale))
  }

  function closeNotice() {
    setNotice(null)
  }

  return {
    isOpen,
    notice,
    toggleMenu,
    changeLanguage,
    closeNotice,
  }
}
