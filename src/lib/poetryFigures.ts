import { statSync } from 'node:fs';
import { join } from 'node:path';

const poetryFigures: Record<string, { src: string; alt: string }> = {
  'the-weather-in-all-our-matters-and-other-poems': {
    src: '/images/poetry/balloon-above-the-fence.jpg',
    alt: 'A person seen from behind at a fence, under a pale balloon and vertical bands of cloud and shadow.',
  },
  'la-lupa-and-other-poems': {
    src: '/images/poetry/wet-street-silhouette.jpg',
    alt: 'A woman in silhouette on a wet night street, standing in red light among blurred figures and teal light trails.',
  },
  'i-want-to-be-indifferent-to-myself': {
    src: '/images/poetry/split-plank-face.jpg',
    alt: 'A face seen through a narrow slot in a split plank of charred and pale wood.',
  },
};

export function poetryFigure(slug: string) {
  const figure = poetryFigures[slug];
  if (!figure) return undefined;
  try {
    const file = join(process.cwd(), 'public', figure.src.replace(/^\//, ''));
    if (statSync(file).size === 0) return undefined;
  } catch {
    return undefined;
  }
  return figure;
}
