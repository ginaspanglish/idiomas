// helpers for compact lesson data
const P = (...p) => ({p});
const T = (...t) => ({t});
const S = (h, ...b) => ({h, b});
// word: [ar, translit, ru, en, example_ar, example_ru, bashkir?]
const W = (a, x, m, en, e, er, k) => ({a, x, m, en, e, er, ...(k ? {k} : {})});
// text line: [ar, translit, ru]
const L = (a, x, ru) => ({a, x, ru});
// practice block: heading, letter, body blocks, key blocks
const X = (l, h, b, k) => ({l, h, b, k});
module.exports = {P, T, S, W, L, X};
