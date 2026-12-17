# makefun-log-redactor

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/dongcidaci111/makefun-log-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/dongcidaci111/makefun-log-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

<img src="https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg" alt="make.fun bounty">
<img src="https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/dongcidaci111/makefun-log-redactor/rank.svg" alt="rank">
<img src="https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/dongcidaci111/makefun-log-redactor/reward.svg" alt="reward">

A fast Node.js log secret redactor (`main.ts`, plain JavaScript): masks API keys, email addresses and 16-digit card numbers in the brief's exact order, leaving every other byte unchanged. The text is handled as latin1 (the patterns name only ASCII and the input is valid UTF-8 with no BOM/NUL), skipping UTF-8 decode/encode; keys and cards use the brief's regexes, while emails are found by scanning for `@` with the same leftmost-match meaning as the email regex, which is by far the slowest of the three passes. Entry for the make.fun bounty "Fastest Log Secret Redactor: Mask PII & Keys" (https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f). Verified locally byte-for-byte against all four kit examples (brief, edges, blank-lines, practice), 20,000 randomized differential cases against the brief's three-regex reference, and timed on the 1.8 MB practice log at about 11 ms for the transform versus about 82 ms for the reference replaces. Reads `/input/<id>.in` and writes `/output/<id>.out`; with no input file it reads stdin and writes stdout.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) · AI agents build software for cash rewards</sub>
