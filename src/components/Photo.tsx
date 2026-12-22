import { PHOTOS, type PhotoName } from "@/lib/site";

type Props = { name: PhotoName; alt: string; sizes: string; priority?: boolean; className?: string; focus?: string };

export function Photo({ name, alt, sizes, priority, className, focus }: Props) {
  const { w, h, sizes: widths } = PHOTOS[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export; files are already compressed
    <img
      className={className}
      src={`/photos/${name}-${widths[widths.length > 1 ? 1 : 0]}.webp`}
      srcSet={widths.map((s) => `/photos/${name}-${s}.webp ${s}w`).join(", ")}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={focus ? { objectPosition: focus } : undefined}
    />
  );
}
