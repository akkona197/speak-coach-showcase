// Dictation scoring.
// Simplified excerpt from the Speak Coach client. The learner hears a sentence and types it.
// Words are matched in order, so a correct word typed in the wrong place does not earn credit twice,
// and the words the learner missed can be underlined in the answer.

const words = s => String(s || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);

export function scoreDictation(target, typed) {
  const want = words(target), got = words(typed), missed = [];
  let from = 0;
  for (const w of want) {
    const at = got.indexOf(w, from);
    if (at >= 0) from = at + 1; else missed.push(w);
  }
  const ok = want.length - missed.length;
  return { ok, total: want.length, missed, pass: want.length > 0 && ok / want.length >= 0.8 };
}
