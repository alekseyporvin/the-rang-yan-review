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
  'no-one-is-no-one-apparently-and-other-poems': {
    src: '/images/poetry/scratched-corridor.jpg',
    alt: 'A scratched black-and-white frame of a person walking a worn corridor, crossed by a bright flare.',
  },
  'xia-gui-chinese-landscape-and-other-poems': {
    src: '/images/poetry/pine-and-broken-wall.jpg',
    alt: 'A teal wall painted with a pine and mountains, broken open onto a corridor where a figure stands before a red door.',
  },
  'working-to-scam-parachutes-and-other-poems': {
    src: '/images/poetry/collaged-face.jpg',
    alt: 'A face assembled from torn photographs, newsprint, and street scenes, with riot police along the lower edge.',
  },
  'golden-shovel-diagnosis-and-other-poems': {
    src: '/images/poetry/bedside-daisies.jpg',
    alt: 'An aged hand on white bedding holds a loose bunch of daisies.',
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
