import { FRENCH } from './languages/french'
import { GERMAN } from './languages/german'
import { HINDI } from './languages/hindi'
import { JAPANESE } from './languages/japanese'
import { KOREAN } from './languages/korean'
import { SPANISH } from './languages/spanish'

// One verb: `en` is the -ing word the spinner shows, `native` the verb in the
// language being learned, and `reading` how to read it, for a language not
// written in Latin letters (romaji for Japanese, romanization for others).
export type Verb = { en: string; native: string; reading?: string }

// The languages on offer. A new one is a list in ./languages plus its name
// here and in plugin.json's `userConfig.language.options`.
export const LANGUAGES: Readonly<Record<string, readonly Verb[]>> = {
  Japanese: JAPANESE,
  Spanish: SPANISH,
  French: FRENCH,
  German: GERMAN,
  Korean: KOREAN,
  Hindi: HINDI,
}

export const DEFAULT_LANGUAGE = 'Japanese'

// The verbs for a language, falling back to the default for one not listed.
export function verbsFor(language: unknown): readonly Verb[] {
  return (typeof language === 'string' && LANGUAGES[language]) || LANGUAGES[DEFAULT_LANGUAGE]
}

// What the spinner shows: "Eating · taberu (たべる)", or "Eating · comer".
export function label(verb: Verb): string {
  return verb.reading === undefined
    ? `${verb.en} · ${verb.native}`
    : `${verb.en} · ${verb.reading} (${verb.native})`
}

// Picks a verb from the word Claude Code sampled for this turn, so the choice
// stays put while the turn runs and changes from one turn to the next.
export function pick(word: string, verbs: readonly Verb[]): Verb {
  let hash = 5381
  for (let i = 0; i < word.length; i++) {
    hash = ((hash << 5) + hash + word.charCodeAt(i)) | 0
  }

  return verbs[Math.abs(hash) % verbs.length]
}
