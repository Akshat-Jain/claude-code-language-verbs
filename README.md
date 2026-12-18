# claude-code-language-verbs

Learn a language while Claude Code works: a plugin that replaces the spinner verbs with simple words and their translations.

Instead of `Photosynthesizing…`, the spinner shows one of 100 common Japanese verbs, with its romaji and kana:

```
✻ Eating · taberu (たべる)…
```

The verb changes every turn, so the words you see most are the ones you learn.

## Install

At the prompt of a Claude Code session in a terminal:

```
/plugin install language-verbs --marketplace Akshat-Jain/claude-code-language-verbs
```

Answer `y` to add the marketplace, pick a scope (user scope turns it on in every session), then choose the language you want to learn. Japanese is the first one available.

From a shell:

```
claude plugin install language-verbs --marketplace Akshat-Jain/claude-code-language-verbs
```

Requires a recent version of Claude Code (plugins with hooks modules).

## Turning it off and on

```
/language-verbs off      # back to Claude Code's own verbs
/language-verbs on       # Japanese verbs again
/language-verbs status   # which one is active
```

The choice is remembered across sessions. To switch languages, open `/config` and change **Language to learn** under the plugin. To remove the plugin completely, run `/plugin uninstall language-verbs`; nothing is left behind in your settings.

## Notes

- The terminal and the VS Code extension show the Japanese verbs. The desktop app keeps its own spinner text, which describes the step Claude is working on.
- The verbs are in dictionary form, roughly JLPT N5–N4 level. The list is in [`hooks/verbs.ts`](hooks/verbs.ts).

## License

MIT
