import ImageLink from "@/components/ImageLink";
import { resolveImage } from "@/data/clinical-image-catalog";
import { cn } from "@/lib/utils";

export interface SectionImageLinkItem {
  imageId: string;
  label?: string;
  /** Jump to an inline image already further down this page. */
  anchor?: string;
}

interface SectionImageLinksProps {
  images: Array<string | SectionImageLinkItem>;
  heading?: string;
  className?: string;
}

function normalize(item: string | SectionImageLinkItem): SectionImageLinkItem {
  return typeof item === "string" ? { imageId: item } : item;
}

/**
 * Compact, wrapping row of real image hyperlinks for a clinical section.
 * Unknown ids are omitted so a stale mapping cannot render a broken control.
 */
export default function SectionImageLinks({
  images,
  heading = "Reference images",
  className,
}: SectionImageLinksProps) {
  const items = images
    .map(normalize)
    .map((item) => {
      const image = resolveImage(item.imageId);
      if (!image) return null;
      return {
        ...item,
        imageId: image.id,
        label: item.label ?? image.label,
      };
    })
    .filter((item): item is SectionImageLinkItem & { label: string } => item !== null);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label={heading}
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg border border-border/70 bg-muted/20 px-3 py-2",
        className,
      )}
    >
      <p className="w-full text-[11px] font-semibold uppercase tracking-wide text-muted-foreground sm:w-auto sm:pr-1">
        {heading}
      </p>
      {items.map((item) => (
        <ImageLink
          key={`${item.imageId}-${item.anchor ?? "gallery"}`}
          imageId={item.imageId}
          label={item.label}
          anchor={item.anchor}
        />
      ))}
    </nav>
  );
}
