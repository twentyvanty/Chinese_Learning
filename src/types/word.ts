// The shape of one vocabulary word.
// TypeScript checks every word against this, so typos like `meaning` vs `meaning_en`
// show a red underline in VS Code before you even open the browser.
export type Word = {
  id: number;
  hanzi: string;
  pinyin: string;
  meaning_en: string;
  meaning_th: string;
  hsk_level: number;
};
