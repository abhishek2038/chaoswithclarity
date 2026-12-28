import { sections } from '../data/poems';
import type { Poem } from '../data/poems';

/** Poems outside the taster set that are still open to read in full. */
const ALSO_OPEN = ['unstruck-silence'];

/** True when the whole poem can be read on the site; the rest live in the collection. */
export const isOpen = (p: Poem) => (!!p.taster && !p.previewOnly) || ALSO_OPEN.includes(p.id);

export const allPoems = sections.flatMap((s) => s.poems);
export const openPoems = allPoems.filter(isOpen);

export const poemById = (id: string): Poem => {
  const poem = allPoems.find((p) => p.id === id);
  if (!poem) throw new Error(`No poem with id "${id}" in src/data/poems.ts`);
  return poem;
};

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
export const inWords = (n: number) => WORDS[n] ?? String(n);
