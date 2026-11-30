"use client"

import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"

import type { LanguageSwitcherViewProps } from "@/Typings/interfaces"
import { languageCodes, languages } from "../Model"

export function LanguageSwitcherView({
  currentLang,
  dropUp,
  isTransparent,
  isOpen,
  notice,
  onToggle,
  onLanguageChange,
  onCloseNotice,
}: LanguageSwitcherViewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const language = languages[currentLang]
  const textColor = isTransparent ? "text-white" : "text-slate-800"

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog || !notice) {
      return
    }

    dialog.showModal()

    return () => {
      if (dialog.open) {
        dialog.close()
      }
    }
  }, [notice])

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-label={language.switchLabel}
        aria-expanded={isOpen}
        className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${isTransparent ? "hover:bg-white/10" : "hover:bg-slate-100"} ${textColor}`}
      >
        <Image
          src={language.flagUrl}
          alt={language.label}
          width={20}
          height={15}
          className="h-auto"
        />
        <span className={`font-bold text-sm ${textColor}`}>{language.label}</span>
      </button>

      {isOpen && (
        <div className={`absolute ${dropUp ? "bottom-full left-1/2 -translate-x-1/2 mb-2" : "top-full right-0 mt-2"} w-28 bg-white rounded-lg shadow-lg border border-slate-100 py-2 z-50`}>
          {languageCodes.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => onLanguageChange(locale)}
              className={`w-full flex items-center space-x-3 px-4 py-2 text-sm font-semibold transition-colors hover:bg-slate-50 ${currentLang === locale ? "text-brand-orange" : "text-slate-600"}`}
            >
              <Image
                src={languages[locale].flagUrl}
                alt={languages[locale].label}
                width={20}
                height={15}
                className="h-auto"
              />
              <span>{languages[locale].label}</span>
            </button>
          ))}
        </div>
      )}

      {notice && typeof document !== "undefined" && createPortal(
        <dialog
          ref={dialogRef}
          onClose={onCloseNotice}
          aria-labelledby="country-notice-title"
          aria-describedby="country-notice-message"
          className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-2xl backdrop:bg-[#001f52]/75"
        >
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl" aria-hidden="true">
            🇵🇾
          </div>
          <h2 id="country-notice-title" className="mb-3 text-2xl font-bold text-brand-navy">
            {notice.title}
          </h2>
          <p id="country-notice-message" className="mb-7 text-base leading-relaxed text-slate-600">
            {notice.message}
          </p>
          <button
            type="button"
            autoFocus
            onClick={onCloseNotice}
            className="w-full rounded-lg bg-brand-blue px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            {notice.confirmLabel}
          </button>
        </dialog>,
        document.body,
      )}
    </div>
  )
}
