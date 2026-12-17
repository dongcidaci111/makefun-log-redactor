// Fastest Log Secret Redactor: mask API keys, emails and card numbers.
// The three patterns name only ASCII characters and every input is valid
// UTF-8 with no BOM/NUL, so the text is handled as latin1: one byte per
// character, non-ASCII bytes stay non-word characters for \b exactly as
// the decoded characters do, and writing latin1 returns every untouched
// byte unchanged. That skips the UTF-8 decode/encode of a multi-MB log.
// Keys and cards use the brief's regexes. The email regex is the slow
// pass (it retries at every word character), so emails are found by
// scanning for '@' instead, with the same leftmost-match meaning:
// the local part is the maximal run of local characters before the '@'
// (never reaching back past the previous match), and the domain is
// the maximal run of domain characters after it, split at the
// rightmost dot that has a character before it and at least two
// letters after it, taking the whole letter run. A failed '@' is
// skipped; scanning resumes after each match, as the regex does.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

function redactEmails(text) {
  const len = text.length;
  let parts = null;
  let copied = 0; // text[0..copied) is already in parts
  let pos = 0; // search for '@' from here; also the previous match end
  for (;;) {
    const at = text.indexOf('@', pos);
    if (at < 0) break;
    // Local part: maximal run of [A-Za-z0-9._%+-] ending at at - 1.
    let start = at;
    while (start > pos) {
      const c = text.charCodeAt(start - 1);
      // [A-Za-z0-9._%+-], inlined: this loop runs per local character.
      if (!((c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) ||
            c === 46 || c === 95 || c === 37 || c === 43 || c === 45)) break;
      start--;
    }
    if (start === at) {
      pos = at + 1;
      continue;
    }
    // Domain run: maximal [A-Za-z0-9.-] after the '@'.
    let runEnd = at + 1;
    while (runEnd < len) {
      const c = text.charCodeAt(runEnd);
      // [A-Za-z0-9.-], inlined for the same reason.
      if (!((c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) ||
            c === 46 || c === 45)) break;
      runEnd++;
    }
    // Rightmost dot in the run with >=1 domain char before it and
    // >=2 letters after it; the match ends after that letter run.
    let end = -1;
    for (let dot = runEnd - 1; dot > at + 1; dot--) {
      if (text.charCodeAt(dot) !== 46) continue;
      let letters = dot + 1;
      while (letters < runEnd) {
        const c = text.charCodeAt(letters);
        if (!((c >= 65 && c <= 90) || (c >= 97 && c <= 122))) break;
        letters++;
      }
      if (letters - dot >= 3) {
        end = letters;
        break;
      }
    }
    if (end < 0) {
      pos = at + 1;
      continue;
    }
    if (parts === null) parts = [];
    parts.push(text.slice(copied, start), '[EMAIL]');
    copied = end;
    pos = end;
  }
  if (parts === null) return text;
  parts.push(text.slice(copied));
  return parts.join('');
}

function redact(text) {
  return redactEmails(
    text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]'),
  ).replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');
}

let file = null;
try {
  file = readdirSync('/input')[0] || null;
} catch {
  file = null;
}

if (file) {
  const out = redact(readFileSync('/input/' + file, 'latin1'));
  const target = '/output/' + file.slice(0, -3) + '.out';
  try {
    writeFileSync(target, out, 'latin1');
  } catch {
    mkdirSync('/output', { recursive: true });
    writeFileSync(target, out, 'latin1');
  }
} else {
  process.stdout.write(redact(readFileSync(0, 'latin1')), 'latin1');
}
