import Image from 'next/image';

// Hand-lettered headings traced from public/images/raw_headers_to_make_svg.jpg
// with potrace. Width/height are the traced viewBox, so the aspect ratio holds
// whatever height the className sets.
const words = {
  studio: { src: '/images/headers/studio.svg', alt: 'Studio', width: 1722, height: 310 },
  drawings: { src: '/images/headers/drawings.svg', alt: 'Drawings', width: 2398, height: 349 },
  paintings: { src: '/images/headers/paintings.svg', alt: 'Paintings', width: 2357, height: 391 },
  objects: { src: '/images/headers/objects.svg', alt: 'Objects', width: 2036, height: 300 },
  congressOfBeauty: {
    src: '/images/headers/congress-of-beauty.svg',
    alt: 'Congress of Beauty',
    width: 3154,
    height: 1070,
  },
} as const;

export type HandWord = keyof typeof words;

export function HandLettering({
  word,
  className = 'h-10 w-auto',
}: {
  word: HandWord;
  className?: string;
}) {
  const w = words[word];
  return (
    <Image
      src={w.src}
      alt={w.alt}
      width={w.width}
      height={w.height}
      unoptimized
      loading='eager'
      className={className}
    />
  );
}

// Category slug → lettered word; sculpture is lettered "Objects".
const categoryWords: Record<string, HandWord> = {
  paintings: 'paintings',
  drawings: 'drawings',
  sculpture: 'objects',
};

// A category's name as hand lettering wherever it's used as a heading or
// link. Falls back to the plain title for a category with no lettering.
export function CategoryLabel({
  slug,
  title,
  className = 'h-4 w-auto',
}: {
  slug: string;
  title: string;
  className?: string;
}) {
  const word = categoryWords[slug];
  return word ? <HandLettering word={word} className={className} /> : <>{title}</>;
}
