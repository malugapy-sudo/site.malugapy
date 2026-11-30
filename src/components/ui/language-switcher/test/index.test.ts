import assert from "node:assert/strict"
import test from "node:test"

import type * as ControllerModule from "../Controller"
import type * as ModelModule from "../Model"

const controllerPath = "../Controller/index.ts"
const modelPath = "../Model/index.ts"
const { getLocalizedPathName, shouldShowCountryNotice } = await import(controllerPath) as typeof ControllerModule
const { countryNotices } = await import(modelPath) as typeof ModelModule

test("keeps the current page when switching languages", () => {
  assert.equal(getLocalizedPathName("/es/planos/residencial", "pt"), "/pt/planos/residencial")
  assert.equal(getLocalizedPathName("/pt/central", "en"), "/en/central")
  assert.equal(getLocalizedPathName("/", "en"), "/en/")
})

test("shows the notice only when changing to Portuguese or English", () => {
  assert.equal(shouldShowCountryNotice("es", "pt"), true)
  assert.equal(shouldShowCountryNotice("pt", "en"), true)
  assert.equal(shouldShowCountryNotice("en", "es"), false)
  assert.equal(shouldShowCountryNotice("pt", "pt"), false)
})

test("notices explain the Paraguay service area in the selected language", () => {
  assert.match(countryNotices.pt?.message ?? "", /Paraguai/)
  assert.match(countryNotices.en?.message ?? "", /Paraguay/)
  assert.equal(countryNotices.es, undefined)
})
