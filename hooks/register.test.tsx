import { expect, mock, test } from 'claude-code/testing'

import { LANGUAGES, label, pick } from './verbs'

const JAPANESE = LANGUAGES.Japanese

const spinner = (surface: 'terminal' | 'desktop' | 'vscode') =>
  ({
    plugin: 'language-verbs',
    surface,
    component: 'Spinner',
    requestId: 'main',
    props: { word: 'Photosynthesizing', message: null, suffix: '…', mode: 'thinking' },
  }) as const

// Stands for the engine: draws whatever word reaches it.
const engine = (
  on: Parameters<Parameters<typeof test>[1]>[1],
  stored: Record<string, unknown> = {},
) => {
  mock.store(on, stored)
  on('command.register', () => ({ value: { command: 'language-verbs' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>{(e.props as { word: string }).word}</Text>
  })
}

test('every language has the same 100 English verbs, in the same order', () => {
  const english = JAPANESE.map(v => v.en)
  expect(new Set(english).size).toBe(100)
  for (const verbs of Object.values(LANGUAGES)) {
    expect(verbs.map(v => v.en)).toEqual(english)
    for (const verb of verbs) {
      expect(verb.native.trim().length > 0).toBe(true)
    }
  }
})

test('the picker offers exactly the languages that have verbs', () => {
  // Keep in step with plugin.json's userConfig.language.options.
  expect(Object.keys(LANGUAGES)).toEqual([
    'Japanese', 'Spanish', 'French', 'German', 'Korean', 'Hindi',
  ])
})

test('labels show the reading only for languages not in Latin letters', () => {
  expect(label(LANGUAGES.Spanish[0])).toBe('Eating · comer')
  expect(label(LANGUAGES.Korean[0])).toBe('Eating · meokda (먹다)')
  expect(label(LANGUAGES.Hindi[0])).toBe('Eating · khaana (खाना)')
})

test('a word maps to the same verb every time', () => {
  expect(pick('Photosynthesizing', JAPANESE)).toBe(pick('Photosynthesizing', JAPANESE))
  expect(label({ en: 'Eating', native: 'たべる', reading: 'taberu' })).toBe(
    'Eating · taberu (たべる)',
  )
})

test('the terminal and VS Code spinners show the Japanese verb', async ($, on) => {
  engine(on)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const want = label(pick('Photosynthesizing', JAPANESE))

  for (const surface of ['terminal', 'vscode'] as const) {
    const ui = await $.ui.mount(spinner(surface))
    expect((await ui.find({ type: 'Text' }))?.text).toBe(want)
    await ui.unmount()
  }
})

test('the desktop spinner keeps its own words', async ($, on) => {
  engine(on)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount(spinner('desktop'))
  expect((await ui.find({ type: 'Text' }))?.text).toBe('Photosynthesizing')
  await ui.unmount()
})

test('off brings back the default verbs, and on brings back Japanese', async ($, on) => {
  engine(on)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const off = await $.command.run({ command: 'language-verbs', args: 'off' })
  expect(off.text).toContain('off')
  let ui = await $.ui.mount(spinner('terminal'))
  expect((await ui.find({ type: 'Text' }))?.text).toBe('Photosynthesizing')
  await ui.unmount()

  await $.command.run({ command: 'language-verbs', args: 'on' })
  ui = await $.ui.mount(spinner('terminal'))
  expect((await ui.find({ type: 'Text' }))?.text).toBe(label(pick('Photosynthesizing', JAPANESE)))
  await ui.unmount()
})

test('status reports the current state', async ($, on) => {
  engine(on)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const status = await $.command.run({ command: 'language-verbs', args: '' })
  expect(status.text).toContain('are on')
})

test('off is remembered in the next session', async ($, on) => {
  engine(on, { isEnabled: false })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const ui = await $.ui.mount(spinner('terminal'))
  expect((await ui.find({ type: 'Text' }))?.text).toBe('Photosynthesizing')
  await ui.unmount()
})

test('the language picked at install is used', { options: { language: 'Japanese' } }, async ($, on) => {
  engine(on)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const status = await $.command.run({ command: 'language-verbs', args: 'status' })
  expect(status.text).toContain('Japanese spinner verbs are on')
  const ui = await $.ui.mount(spinner('terminal'))
  expect((await ui.find({ type: 'Text' }))?.text).toBe(label(pick('Photosynthesizing', JAPANESE)))
  await ui.unmount()
})

test('another language picked at install is used', { options: { language: 'Spanish' } }, async ($, on) => {
  engine(on)
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const status = await $.command.run({ command: 'language-verbs', args: 'status' })
  expect(status.text).toContain('Spanish spinner verbs are on')
  const ui = await $.ui.mount(spinner('terminal'))
  expect((await ui.find({ type: 'Text' }))?.text).toBe(label(pick('Photosynthesizing', LANGUAGES.Spanish)))
  await ui.unmount()
})
