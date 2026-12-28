import { statSync } from 'node:fs';
import { join } from 'node:path';

const poetryFigures: Record<string, { src: string; alt: string }> = {
  'juana-i': {
    src: '/images/poetry/figure-among-the-stone-ruins.jpg',
    alt: 'A translucent figure in a headscarf stands among stone ruins and carved walls, warm light passing through the body.',
  },
  'kaukasos-fragment': {
    src: '/images/poetry/figure-among-the-stone-ruins.jpg',
    alt: 'A translucent figure in a headscarf stands among stone ruins and carved walls, warm light passing through the body.',
  },
  wormholes: {
    src: '/images/poetry/two-faces-over-the-red-hall.jpg',
    alt: 'Two faces of printed text loom over a red auditorium, a lone figure seated in a white glare at the front, and rows of people in the seats.',
  },
  'i-wait-and-other-poems': {
    src: '/images/poetry/hand-against-the-glass.jpg',
    alt: 'A hand reaches toward sunlit glass, another hand farther out, as a person walks away between an apartment block and tall trees.',
  },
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
  'small-glass-box-and-other-poems': {
    src: '/images/poetry/underwater-branches.jpg',
    alt: 'Bare branches underwater, crossed by gold light rays in green water, with bubbles near the surface.',
  },
  'underneath-a-blueberry-skin': {
    src: '/images/poetry/white-dress-avenue.jpg',
    alt: 'A woman in a white dress walks away through a wet city canyon, the avenue reflected beneath her between dark buildings.',
  },
  'chimera-and-other-poems': {
    src: '/images/poetry/pigeons-around-a-feathered-figure.jpg',
    alt: 'A seated figure in a floral shirt and red apron, their head a cloud of feathers, among white pigeons, flowers, and a blue wooden wall.',
  },
  'counting-and-other-poems': {
    src: '/images/poetry/child-and-leaf-bouquet.jpg',
    alt: 'A child in a pale coat stands on a dirt path, their head hidden by a wide bouquet of leaves and flowers.',
  },
  'chronicles-of-the-plastic-bag-and-other-poems': {
    src: '/images/poetry/red-cart-in-the-landfill.jpg',
    alt: 'A person in a dark coat pushes a red shopping cart across a landfill, while loose papers and birds drift through the fog.',
  },
  'seven-poems': {
    src: '/images/poetry/bark-blossom-collage.jpg',
    alt: 'A collage of tree bark and ivy, strips of black-and-white forest, and a branch of pale blossoms across torn paper, with orange flowers along the lower edge.',
  },
  'four-poems-subramania-bharati': {
    src: '/images/poetry/woman-in-the-ruined-window.jpg',
    alt: 'A woman sits on rubble inside a broken wall, looking out over a city buried in dust and towering cloud.',
  },
  'your-pain-and-other-poems': {
    src: '/images/poetry/swallows-in-a-blue-sky.jpg',
    alt: 'Swallows cross a pale blue sky, one sharp in the center and the others blurred toward the edges.',
  },
  'america': {
    src: '/images/poetry/eye-under-the-flag.jpg',
    alt: 'A close view of a blue eye under grains of sand, with the stripes and stars of an American flag laid across the skin.',
  },
  'tasting-the-earth': {
    src: '/images/poetry/red-vines-on-the-arch.jpg',
    alt: 'A figure in white stands on steps beneath a stone arch wrapped in red vines, with storm clouds beyond and molten ground in the foreground.',
  },
  'sons-of-belial': {
    src: '/images/poetry/portrait-over-the-crowd.jpg',
    alt: 'A woman\'s portrait is laid over crowds in caps and long coats, a burning street, and the facade of a columned building.',
  },
  'astronomical-winter-and-other-poems': {
    src: '/images/poetry/astronaut-in-the-arcade.jpg',
    alt: 'An astronaut in a worn white suit carries a small suitcase down a sunlit arcade, among people in mid-century clothes on a checkered floor.',
  },
  'i-sinner-and-other-poems': {
    src: '/images/poetry/figure-in-the-bright-doorway.jpg',
    alt: 'A blurred figure in a dark coat walks through a bright doorway, the wall and floor streaked with motion.',
  },
  'lightbulb-and-true-existence': {
    src: '/images/poetry/hanging-pink-camellia.jpg',
    alt: 'A pink camellia hangs against a scratched green surface, with dark leaves and a faint red reflection.',
  },
  'panoramas-and-other-poems': {
    src: '/images/poetry/televisions-against-the-wall.jpg',
    alt: 'Old televisions, an organ, a typewriter, and a red armchair stand against a weathered concrete wall.',
  },
  'to-cid-corman-and-other-poems': {
    src: '/images/poetry/seated-figure-in-the-stone-arch.jpg',
    alt: 'A seated figure looks out through a stone arch over still water and distant hills.',
  },
  'from-plain-language': {
    src: '/images/poetry/corridor-of-handwritten-walls.jpg',
    alt: 'A sunlit corridor whose walls, doors, and floor are covered in dense black handwriting.',
  },
  'confusio-linguarum-and-the-audacity-of-my-arrogance': {
    src: '/images/poetry/people-behind-the-fence.jpg',
    alt: 'A crowd of adults and children stands behind a chain-link fence topped with barbed wire.',
  },
  'the-call-and-body-meta': {
    src: '/images/poetry/gold-temple-under-a-radiant-figure.jpg',
    alt: 'A gold architectural vision of a temple, a radiant figure above it, and figures gathered on a gridded plain.',
  },
  'love-death-dealing-chameleon-and-other-poems': {
    src: '/images/poetry/marble-bust-of-sappho.jpg',
    alt: 'A marble bust of Sappho, lit from the side, with Greek letters carved on the base.',
  },
  'the-moon-rose-and-other-poems': {
    src: '/images/poetry/marble-bust-of-sappho.jpg',
    alt: 'A marble bust of Sappho, lit from the side, with Greek letters carved on the base.',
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
