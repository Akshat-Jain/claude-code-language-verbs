// Each language's verbs: `en` is the -ing word the spinner shows, `romaji`
// and `kana` the reading. A new language is a list here plus its name in
// plugin.json's `userConfig.language.options`.

export type Verb = { en: string; romaji: string; kana: string }

// 100 common Japanese verbs (roughly JLPT N5/N4), in dictionary form.
const JAPANESE: readonly Verb[] = [
  { en: 'Eating', romaji: 'taberu', kana: 'たべる' },
  { en: 'Drinking', romaji: 'nomu', kana: 'のむ' },
  { en: 'Going', romaji: 'iku', kana: 'いく' },
  { en: 'Coming', romaji: 'kuru', kana: 'くる' },
  { en: 'Doing', romaji: 'suru', kana: 'する' },
  { en: 'Seeing', romaji: 'miru', kana: 'みる' },
  { en: 'Listening', romaji: 'kiku', kana: 'きく' },
  { en: 'Reading', romaji: 'yomu', kana: 'よむ' },
  { en: 'Writing', romaji: 'kaku', kana: 'かく' },
  { en: 'Speaking', romaji: 'hanasu', kana: 'はなす' },
  { en: 'Saying', romaji: 'iu', kana: 'いう' },
  { en: 'Buying', romaji: 'kau', kana: 'かう' },
  { en: 'Selling', romaji: 'uru', kana: 'うる' },
  { en: 'Waiting', romaji: 'matsu', kana: 'まつ' },
  { en: 'Meeting', romaji: 'au', kana: 'あう' },
  { en: 'Returning', romaji: 'kaeru', kana: 'かえる' },
  { en: 'Sleeping', romaji: 'neru', kana: 'ねる' },
  { en: 'Waking up', romaji: 'okiru', kana: 'おきる' },
  { en: 'Making', romaji: 'tsukuru', kana: 'つくる' },
  { en: 'Using', romaji: 'tsukau', kana: 'つかう' },
  { en: 'Thinking', romaji: 'omou', kana: 'おもう' },
  { en: 'Considering', romaji: 'kangaeru', kana: 'かんがえる' },
  { en: 'Knowing', romaji: 'shiru', kana: 'しる' },
  { en: 'Understanding', romaji: 'wakaru', kana: 'わかる' },
  { en: 'Teaching', romaji: 'oshieru', kana: 'おしえる' },
  { en: 'Learning', romaji: 'narau', kana: 'ならう' },
  { en: 'Studying', romaji: 'benkyou suru', kana: 'べんきょうする' },
  { en: 'Working', romaji: 'hataraku', kana: 'はたらく' },
  { en: 'Resting', romaji: 'yasumu', kana: 'やすむ' },
  { en: 'Playing', romaji: 'asobu', kana: 'あそぶ' },
  { en: 'Walking', romaji: 'aruku', kana: 'あるく' },
  { en: 'Running', romaji: 'hashiru', kana: 'はしる' },
  { en: 'Swimming', romaji: 'oyogu', kana: 'およぐ' },
  { en: 'Flying', romaji: 'tobu', kana: 'とぶ' },
  { en: 'Riding', romaji: 'noru', kana: 'のる' },
  { en: 'Getting off', romaji: 'oriru', kana: 'おりる' },
  { en: 'Entering', romaji: 'hairu', kana: 'はいる' },
  { en: 'Leaving', romaji: 'deru', kana: 'でる' },
  { en: 'Opening', romaji: 'akeru', kana: 'あける' },
  { en: 'Closing', romaji: 'shimeru', kana: 'しめる' },
  { en: 'Starting', romaji: 'hajimeru', kana: 'はじめる' },
  { en: 'Ending', romaji: 'owaru', kana: 'おわる' },
  { en: 'Stopping', romaji: 'tomeru', kana: 'とめる' },
  { en: 'Putting', romaji: 'oku', kana: 'おく' },
  { en: 'Taking', romaji: 'toru', kana: 'とる' },
  { en: 'Holding', romaji: 'motsu', kana: 'もつ' },
  { en: 'Giving', romaji: 'ageru', kana: 'あげる' },
  { en: 'Receiving', romaji: 'morau', kana: 'もらう' },
  { en: 'Lending', romaji: 'kasu', kana: 'かす' },
  { en: 'Borrowing', romaji: 'kariru', kana: 'かりる' },
  { en: 'Sending', romaji: 'okuru', kana: 'おくる' },
  { en: 'Calling', romaji: 'yobu', kana: 'よぶ' },
  { en: 'Answering', romaji: 'kotaeru', kana: 'こたえる' },
  { en: 'Asking', romaji: 'tazuneru', kana: 'たずねる' },
  { en: 'Searching', romaji: 'sagasu', kana: 'さがす' },
  { en: 'Finding', romaji: 'mitsukeru', kana: 'みつける' },
  { en: 'Choosing', romaji: 'erabu', kana: 'えらぶ' },
  { en: 'Deciding', romaji: 'kimeru', kana: 'きめる' },
  { en: 'Trying', romaji: 'tamesu', kana: 'ためす' },
  { en: 'Remembering', romaji: 'oboeru', kana: 'おぼえる' },
  { en: 'Forgetting', romaji: 'wasureru', kana: 'わすれる' },
  { en: 'Showing', romaji: 'miseru', kana: 'みせる' },
  { en: 'Turning on', romaji: 'tsukeru', kana: 'つける' },
  { en: 'Turning off', romaji: 'kesu', kana: 'けす' },
  { en: 'Washing', romaji: 'arau', kana: 'あらう' },
  { en: 'Cleaning', romaji: 'souji suru', kana: 'そうじする' },
  { en: 'Cooking', romaji: 'ryouri suru', kana: 'りょうりする' },
  { en: 'Cutting', romaji: 'kiru', kana: 'きる' },
  { en: 'Singing', romaji: 'utau', kana: 'うたう' },
  { en: 'Dancing', romaji: 'odoru', kana: 'おどる' },
  { en: 'Laughing', romaji: 'warau', kana: 'わらう' },
  { en: 'Crying', romaji: 'naku', kana: 'なく' },
  { en: 'Living', romaji: 'sumu', kana: 'すむ' },
  { en: 'Sitting', romaji: 'suwaru', kana: 'すわる' },
  { en: 'Standing', romaji: 'tatsu', kana: 'たつ' },
  { en: 'Carrying', romaji: 'hakobu', kana: 'はこぶ' },
  { en: 'Pushing', romaji: 'osu', kana: 'おす' },
  { en: 'Pulling', romaji: 'hiku', kana: 'ひく' },
  { en: 'Throwing', romaji: 'nageru', kana: 'なげる' },
  { en: 'Building', romaji: 'tateru', kana: 'たてる' },
  { en: 'Fixing', romaji: 'naosu', kana: 'なおす' },
  { en: 'Changing', romaji: 'kawaru', kana: 'かわる' },
  { en: 'Helping', romaji: 'tetsudau', kana: 'てつだう' },
  { en: 'Preparing', romaji: 'junbi suru', kana: 'じゅんびする' },
  { en: 'Looking up', romaji: 'shiraberu', kana: 'しらべる' },
  { en: 'Checking', romaji: 'tashikameru', kana: 'たしかめる' },
  { en: 'Connecting', romaji: 'tsunagu', kana: 'つなぐ' },
  { en: 'Moving', romaji: 'ugoku', kana: 'うごく' },
  { en: 'Hurrying', romaji: 'isogu', kana: 'いそぐ' },
  { en: 'Practicing', romaji: 'renshuu suru', kana: 'れんしゅうする' },
  { en: 'Traveling', romaji: 'ryokou suru', kana: 'りょこうする' },
  { en: 'Arriving', romaji: 'tsuku', kana: 'つく' },
  { en: 'Crossing', romaji: 'wataru', kana: 'わたる' },
  { en: 'Turning', romaji: 'magaru', kana: 'まがる' },
  { en: 'Climbing', romaji: 'noboru', kana: 'のぼる' },
  { en: 'Falling', romaji: 'ochiru', kana: 'おちる' },
  { en: 'Counting', romaji: 'kazoeru', kana: 'かぞえる' },
  { en: 'Drawing', romaji: 'egaku', kana: 'えがく' },
  { en: 'Explaining', romaji: 'setsumei suru', kana: 'せつめいする' },
  { en: 'Trying hard', romaji: 'ganbaru', kana: 'がんばる' },
]

export const LANGUAGES: Readonly<Record<string, readonly Verb[]>> = {
  Japanese: JAPANESE,
}

export const DEFAULT_LANGUAGE = 'Japanese'

// The verbs for a language, falling back to the default for one not listed.
export function verbsFor(language: unknown): readonly Verb[] {
  return (typeof language === 'string' && LANGUAGES[language]) || LANGUAGES[DEFAULT_LANGUAGE]
}

// What the spinner shows, e.g. "Eating · taberu (たべる)".
export function label(verb: Verb): string {
  return `${verb.en} · ${verb.romaji} (${verb.kana})`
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
