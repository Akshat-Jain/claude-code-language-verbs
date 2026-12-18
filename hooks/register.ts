import { atom, read } from 'claude-code'
import type { Register } from 'claude-code'

import { DEFAULT_LANGUAGE, LANGUAGES, label, pick, verbsFor } from './verbs'

const COMMAND = 'language-verbs'
const STORE_KEY = 'isEnabled'

// On or off for this session; kept across sessions in $.store.
const IS_ENABLED = { plugin: 'language-verbs', key: 'isEnabled' } as const
const isEnabled = atom(IS_ENABLED, true)

const USAGE = `Usage: /${COMMAND} on | off | status`

// Claude Code's own screen for this plugin's options, the one shown at install.
const CONFIGURE = '/plugin configure language-verbs'

// `options.language` is what the person picked when installing (or later in
// /plugin configure language-verbs); a change there reloads this module.
export const register: Register = (on, options) => {
  const language =
    typeof options.language === 'string' && options.language in LANGUAGES
      ? options.language
      : DEFAULT_LANGUAGE
  const verbs = verbsFor(language)

  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'Turn the language-learning spinner verbs on or off',
      argumentHint: 'on | off | status',
    })
    const stored = await $.store.get(STORE_KEY)
    await $.state.set(IS_ENABLED, stored !== false)

    return next(e)
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()

    if (arg === 'on' || arg === 'off') {
      const value = arg === 'on'
      await $.store.set(STORE_KEY, value)
      await $.state.set(IS_ENABLED, value)

      return {
        text: value
          ? `${language} spinner verbs are on.`
          : 'Spinner verbs are off. Claude Code’s own verbs are back.',
      }
    }

    const current = await read($, isEnabled)
    const status =
      `${language} spinner verbs are ${current ? 'on' : 'off'}.` +
      ` Change the language with ${CONFIGURE}.`

    return { text: arg === '' || arg === 'status' ? `${status}\n${USAGE}` : USAGE }
  }).catch(() => ({ text: `/${COMMAND} could not run. ${USAGE}` }))

  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    // The desktop app puts the step's own words here ("Creating notes.md"),
    // which are worth keeping, so only the terminal and VS Code change.
    if (e.surface === 'desktop' || !(await read($, isEnabled))) {
      return next(e)
    }

    return next({ ...e, props: { ...e.props, word: label(pick(e.props.word, verbs)) } })
  })
}
