import { atom, read } from 'claude-code'
import type { Register } from 'claude-code'

import { label, pick } from './verbs'

const COMMAND = 'language-verbs'
const STORE_KEY = 'isEnabled'

// On or off for this session; kept across sessions in $.store.
const IS_ENABLED = { plugin: 'language-verbs', key: 'isEnabled' } as const
const isEnabled = atom(IS_ENABLED, true)

const USAGE = `Usage: /${COMMAND} on | off | status`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'Turn the Japanese spinner verbs on or off',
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
          ? 'Japanese spinner verbs are on. がんばって!'
          : 'Japanese spinner verbs are off. Claude Code’s own verbs are back.',
      }
    }

    const current = await read($, isEnabled)
    const status = `Japanese spinner verbs are ${current ? 'on' : 'off'}.`

    return { text: arg === '' || arg === 'status' ? `${status}\n${USAGE}` : USAGE }
  }).catch(() => ({ text: `/${COMMAND} could not run. ${USAGE}` }))

  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    // The desktop app puts the step's own words here ("Creating notes.md"),
    // which are worth keeping, so only the terminal and VS Code change.
    if (e.surface === 'desktop' || !(await read($, isEnabled))) {
      return next(e)
    }

    return next({ ...e, props: { ...e.props, word: label(pick(e.props.word)) } })
  })
}
