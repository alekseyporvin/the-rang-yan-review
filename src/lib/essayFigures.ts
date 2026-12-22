import { statSync } from 'node:fs';
import { join } from 'node:path';

const essayFigures: Record<string, { src: string; alt: string }> = {
  'cold-reading': {
    src: '/images/essays/stacked-books-with-a-blue-edge.jpg',
    alt: 'A stack of worn books, mostly black and white, with one bright blue page edge in the middle.',
  },
  'law-and-literature-before-disaster': {
    src: '/images/essays/figures-in-white-with-red-marks.jpg',
    alt: 'Figures in white robes stand in a pale field, with red marks across the cloth and a map-like pattern behind them.',
  },
  'olfactory-writing': {
    src: '/images/essays/perfume-seller.jpg',
    alt: 'A painted scene of two men with perfume bottles, one standing and one seated beneath a red awning.',
  },
  'the-body-before-the-we': {
    src: '/images/essays/parasols-on-the-beach.jpg',
    alt: 'Dancers on a beach, leaning into the wind with open parasols.',
  },
  'my-home-your-home-our-home': {
    src: '/images/essays/ox-cart-under-palms.jpg',
    alt: 'An ox cart on a palm-lined road, with people walking beside it.',
  },
  'an-absolutely-average-summer-in-los-angeles': {
    src: '/images/essays/parking-lot.jpg',
    alt: 'Rows of parked cars filling a wide lot, with two people walking between them.',
  },
  'how-to-have-a-five-year-plan-when-the-world-is-falling-apart': {
    src: '/images/essays/balloon-seller.jpg',
    alt: 'A man holding a bunch of large painted balloons against a purple sky.',
  },
  'to-demonstrate': {
    src: '/images/essays/roadside-figure.jpg',
    alt: 'A tall figure assembled from metal pipes and cans, standing beside a road.',
  },
  'quaintness-in-flowers': {
    src: '/images/essays/color-plate.jpg',
    alt: 'A printed color plate of yellow, silver, and black squares, titled Color Analysis from a Butterfly.',
  },
  'postpata-prepositions-afield': {
    src: '/images/essays/kite-and-dog.jpg',
    alt: 'An illustration of a woman flying a kite shaped like a face, with a small dog beside her.',
  },
  'the-crowd-is-not-us': {
    src: '/images/essays/market-crowd.jpg',
    alt: 'A dense crowd seated at a market in front of stone buildings.',
  },
  're-daseining-in-the-dazwischensein': {
    src: '/images/essays/citadel-gate.jpg',
    alt: 'People gathered before a striped stone gate and tower.',
  },
  'the-home-as-a-workshop-the-housemaid': {
    src: '/images/essays/laundry-lines.jpg',
    alt: 'Laundry hanging on lines above a street of tiled roofs, with the Eiffel Tower behind them.',
  },
  'the-work-hidden-inside-a-sentence': {
    src: '/images/essays/sandman-postcard.jpg',
    alt: 'A 1900 postcard of a man shaping sand sculptures on the beach at Atlantic City, titled The Sandman.',
  },
  'dr-fronterizo-or-how-i-learned-to-stop-worrying-and-love-the-border': {
    src: '/images/essays/barbed-wire-in-the-rings.jpg',
    alt: 'Barbed wire grown into the rings of a cut tree, in a black and white photograph.',
  },
  'fantasy-journalist': {
    src: '/images/essays/plaster-crescent.jpg',
    alt: 'A close view of rough white plaster, with a torn black crescent set into the surface.',
  },
};

export function essayFigure(slug: string) {
  const figure = essayFigures[slug];
  if (!figure) return undefined;
  try {
    const file = join(process.cwd(), 'public', figure.src.replace(/^\//, ''));
    if (statSync(file).size === 0) return undefined;
  } catch {
    return undefined;
  }
  return figure;
}
