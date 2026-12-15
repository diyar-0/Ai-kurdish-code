// وشە لاتینییەکان (C#، HTML/CSS، To-do ...) لەناو دەقی کوردی ڕێکەوتنی خۆیان دەپارێزن؛
// بێ ئەمە «C#» وەک «#C» پیشان دەدرێت.
export const isolateLtr = (text) =>
  text.replace(/[A-Za-z][A-Za-z0-9#+./-]*/g, (m) => '⁦' + m + '⁩');
