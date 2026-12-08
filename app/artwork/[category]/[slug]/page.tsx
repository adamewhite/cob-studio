import Link from "next/link";
import { notFound } from "next/navigation";
import { AccentStripe } from "../../../components/AccentStripe";
import { AddToCartButton } from "../../../components/AddToCartButton";
import { Carousel } from "../../../components/Carousel";
import { CategoryLabel } from "../../../components/HandLettering";
import { ShareButton } from "../../../components/ShareButton";
import {
  artworks,
  categories,
  formatPrice,
  getArtwork,
  seriesList,
} from "../../../lib/artwork";
import { withLiveSold } from "../../../lib/sold";

// Sold pieces come from Stripe; the sale webhook refreshes pages right away,
// and this catches anything it misses (refunds, a failed webhook).
export const revalidate = 3600;

export function generateStaticParams() {
  return artworks.map((a) => ({ category: a.category, slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { slug } = await params;
  const a = getArtwork(slug);
  if (!a) return {};
  const description = `${a.title} — ${a.medium}, ${a.dimensions}.`;
  const cover = a.images?.[0];
  const images = cover ? [{ url: cover.src, alt: cover.alt }] : undefined;
  return {
    title: a.title,
    description,
    ...(a.hidden && { robots: { index: false } }),
    openGraph: {
      title: a.title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description,
      images,
    },
  };
}

export default async function ArtworkDetail({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const found = getArtwork(slug);
  if (!found || found.category !== category) notFound();
  const [a] = await withLiveSold([found]);

  const c = categories.find((c) => c.slug === a.category)!;
  const s = a.series ? seriesList.find((s) => s.slug === a.series) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-16 pt-10 sm:pt-28">
      <nav className="mb-8 text-sm text-ink/50">
        <Link href="/artwork" className="hover:text-ink">
          Artwork
        </Link>
        <span className="mx-2">/</span>
        {s ? (
          <Link href={`/artwork/series/${s.slug}`} className="hover:text-ink">
            {s.title}
          </Link>
        ) : (
          <Link
            href={`/artwork/${c.slug}`}
            className="inline-flex align-middle opacity-60 hover:opacity-100"
          >
            <CategoryLabel slug={c.slug} title={c.title} className="h-3.5 w-auto" />
          </Link>
        )}
      </nav>

      <div className="grid gap-12 md:grid-cols-2">
        <div>
          {a.images && a.images.length > 0 ? (
            <Carousel images={a.images} />
          ) : (
            <div
              className={`aspect-[4/5] w-full bg-gradient-to-br ${a.gradient ?? ""}`}
            />
          )}
        </div>

        <div className="md:pt-4">
          <h1 className="text-3xl font-medium tracking-tight">{a.title}</h1>
          <div className="mt-2 text-base text-ink/60">
            {a.medium} · {a.dimensions} · {a.year}
          </div>

          <div className="mt-8 text-2xl tabular-nums">
            {a.sold ? (
              <span className="text-ink/40">Sold</span>
            ) : (
              formatPrice(a.price)
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
            {!a.sold && <AddToCartButton artwork={a} />}
            <ShareButton artwork={a} category={a.category} />
          </div>

          {a.description && (
            <p className="mt-10 max-w-md text-base leading-relaxed text-ink/70">
              {a.description}
            </p>
          )}

          <dl className="mt-10 space-y-3 border-t border-ink/10 pt-6 text-base">
            <div className="flex justify-between gap-6">
              <dt className="text-ink/50">Medium</dt>
              <dd>{a.medium}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-ink/50">Dimensions</dt>
              <dd>{a.dimensions}</dd>
            </div>
            {a.framedDimensions && (
              <div className="flex justify-between gap-6">
                <dt className="text-ink/50">Framed</dt>
                <dd>{a.framedDimensions}</dd>
              </div>
            )}
            <div className="flex justify-between gap-6">
              <dt className="text-ink/50">Year</dt>
              <dd>{a.year}</dd>
            </div>
            {s && (
              <div className="flex justify-between gap-6">
                <dt className="text-ink/50">Series</dt>
                <dd>
                  <Link
                    href={`/artwork/series/${s.slug}`}
                    className="hover:text-ink"
                  >
                    {s.title}
                  </Link>
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-6">
              <dt className="text-ink/50">Edition</dt>
              <dd>One of one</dd>
            </div>
          </dl>
          <p className="mt-6 text-base text-ink/70">
            Signed by the artist and stamped with the studio seal.
          </p>
        </div>
      </div>
      {/* Rotate through the stripes so neighboring pieces don't all match. */}
      <AccentStripe index={Math.max(0, artworks.indexOf(found))} />
    </div>
  );
}
