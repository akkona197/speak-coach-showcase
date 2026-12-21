// Spaced review without a schedule table.
// Simplified excerpt from the Speak Coach client. Due dates are derived from saved activity:
// every correction, taught phrase and learned word is an item; every review attempt is a saved turn.
//
// Rules
//   - A new item is due 1 day after it was created.
//   - "Recall" = said correctly on the first try without revealing the answer.
//   - After the 1st recall the item returns in 3 days, after the 2nd in 7 days, after the 3rd it is retired.
//   - A pass after peeking or after a failed try does not count as recall: the item returns tomorrow.
//   - Making the same mistake again creates a newer source, which resets the item.

const words = s => String(s || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
const dayNumber = iso => { const d = new Date(iso); return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); };
const passed = t => t.total > 0 && t.ok / t.total >= 0.8;
const GAPS = [1, 3, 7];

export function dueItems(turns, now = new Date()) {
  const today = dayNumber(now), items = new Map();

  // Sources: corrections from speaking and writing, and words from vocabulary lessons.
  for (const t of turns) {
    if ((t.kind === 'talk' || t.kind === 'write') && t.at) {
      for (const c of t.corrections || []) {
        const w = words(c.better);
        if (w.length < 3 || w.length > 14 || !c.original) continue; // too short to practise, too long to recall
        const key = 'fix:' + w.join(' '), old = items.get(key);
        if (!old || t.at > old.at) items.set(key, { key, kind: 'fix', prompt: c.original, answer: c.better, at: t.at });
      }
    }
    if (t.kind === 'vocab' && t.at) {
      for (const v of t.words || []) {
        const key = 'word:' + words(v.word).join(' ');
        if (v.word && v.vi && !items.has(key)) items.set(key, { key, kind: 'word', prompt: v.vi, answer: v.word, at: t.at });
      }
    }
  }

  // Review history: only passing attempts, grouped by item.
  const history = {};
  for (const t of turns) {
    if (t.kind !== 'review' || !t.at || !passed(t)) continue;
    const key = (t.item === 'word' ? 'word:' : 'fix:') + words(t.target).join(' ');
    (history[key] = history[key] || []).push(t);
  }

  const due = [];
  for (const item of items.values()) {
    const reviews = (history[item.key] || []).filter(r => r.at > item.at); // attempts before the latest source do not count
    const stage = reviews.filter(r => r.recall).length;
    if (stage >= GAPS.length) continue; // learned
    const last = reviews.reduce((m, r) => (r.at > m.at ? r : m), { at: item.at, source: true });
    const gap = last.source || !last.recall ? 1 : GAPS[stage];
    const dueDay = dayNumber(last.at) + gap;
    if (today >= dueDay) due.push({ ...item, stage, dueDay });
  }
  return due.sort((a, b) => a.dueDay - b.dueDay); // most overdue first
}
