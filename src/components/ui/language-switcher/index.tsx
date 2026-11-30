"use client"

import { useLanguageSwitcher } from "@/hooks/useLanguageSwitcher"
import type { LanguageSwitcherProps } from "@/Typings/interfaces"
import { LanguageSwitcherView } from "./View"

export function LanguageSwitcher({
  currentLang,
  dropUp = false,
  isTransparent = false,
}: LanguageSwitcherProps) {
  const {
    isOpen,
    notice,
    toggleMenu,
    changeLanguage,
    closeNotice,
  } = useLanguageSwitcher(currentLang)

  return (
    <LanguageSwitcherView
      currentLang={currentLang}
      dropUp={dropUp}
      isTransparent={isTransparent}
      isOpen={isOpen}
      notice={notice}
      onToggle={toggleMenu}
      onLanguageChange={changeLanguage}
      onCloseNotice={closeNotice}
    />
  )
}
