import { statSync } from 'node:fs';
import { join } from 'node:path';

const proseFigures: Record<string, { src: string; alt: string }> = {
  'better-this-way': {
    src: '/images/prose/blue-ink-nib.jpg',
    alt: 'A metal nib releasing a thread of blue ink onto a pale, fibrous surface.',
  },
  'ill-never-get-over-the-death-of-my-mother': {
    src: '/images/prose/portrait-and-chrysanthemums.jpg',
    alt: 'A person in a white cable-knit sweater holds white chrysanthemums, a framed portrait of a woman in place of their head.',
  },
};

export function proseFigure(slug: string) {
  const figure = proseFigures[slug];
  if (!figure) return undefined;
  try {
    const file = join(process.cwd(), 'public', figure.src.replace(/^\//, ''));
    if (statSync(file).size === 0) return undefined;
  } catch {
    return undefined;
  }
  return figure;
}
