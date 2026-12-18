# claude-code-language-verbs

Learn a language while Claude Code works: a plugin that replaces the spinner verbs with simple words and their translations.

Instead of `Photosynthesizing…`, the spinner shows one of 100 common verbs in the language you're learning:

```
✻ Eating · taberu (たべる)…      Japanese
✻ Eating · comer…               Spanish
✻ Eating · meokda (먹다)…        Korean
```

Languages: Japanese, Spanish, French, German, Korean and Hindi. Languages not written in Latin letters show a reading (romaji or romanization) before the native script.

The verb changes every turn, so the words you see most are the ones you learn.

![Spinner verbs in Japanese, then in Hindi after switching languages](assets/demo-usage.gif)

## Install

At the prompt of a Claude Code session in a terminal:

```
/plugin install language-verbs --marketplace Akshat-Jain/claude-code-language-verbs
```

Answer `y` to add the marketplace, pick a scope (user scope turns it on in every session), then choose the language you want to learn.

![Installing the plugin and choosing a language](assets/demo-install.gif)

From a shell:

```
claude plugin install language-verbs --marketplace Akshat-Jain/claude-code-language-verbs
```

Requires a recent version of Claude Code (plugins with hooks modules).

## Commands

```
/language-verbs off      # back to Claude Code's own verbs
/language-verbs on       # your language's verbs again
/language-verbs status   # which one is active
/plugin configure language-verbs   # change the language
```

`/plugin configure language-verbs` opens the same language screen you saw when installing. Your language and the on/off choice are remembered across sessions. To remove the plugin completely, run `/plugin uninstall language-verbs`; nothing is left behind in your settings.

## Notes

- The terminal and the VS Code extension show the translated verbs. The desktop app keeps its own spinner text, which describes the step Claude is working on.
- Every language has the same 100 everyday verbs, in dictionary or infinitive form (for Japanese, roughly JLPT N5–N4). The lists are in [`hooks/languages/`](hooks/languages/).
- Korean and Hindi need a terminal font that covers Hangul and Devanagari.

## License

MIT
