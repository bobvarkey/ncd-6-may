import { useRef, type MouseEvent } from "react";
import { ExternalLink, Image } from "lucide-react";
import ZoomableImage from "@/components/ZoomableImage";
import { imageGalleryHref, resolveImage } from "@/data/clinical-image-catalog";

interface ImageLinkProps {
  imageId: string;
  label: string;
  className?: string;
  /** Same-page anchor when the full image already sits further down this page. */
  anchor?: string;
}

function isModifiedClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

/**
 * Compact hyperlink to a catalog image.
 *
 * The href is always a real gallery deep link (`/images?image=<id>`) so hover,
 * copy-link, and open-in-new-tab keep working. A normal click opens the
 * zoomable viewer in place so the reader stays on the clinical section.
 */
export default function ImageLink({ imageId, label, className = "", anchor }: ImageLinkProps) {
  const image = resolveImage(imageId);
  const viewerRef = useRef<{ openModal: (index?: number) => void }>(null);
  const href = anchor ? `#${anchor.replace(/^#/, "")}` : imageGalleryHref(image?.id ?? imageId);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(event) || event.defaultPrevented) return;
    if (anchor) return;
    if (!image) return;
    event.preventDefault();
    viewerRef.current?.openModal();
  };

  return (
    <>
      <a
        href={href}
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 underline decoration-dotted underline-offset-2 transition-colors ${className}`}
      >
        <Image className="h-3.5 w-3.5" />
        <span>{label}</span>
        <ExternalLink className="h-3 w-3 text-muted-foreground" />
      </a>
      {image && !anchor && (
        <ZoomableImage
          ref={viewerRef}
          src={image.src}
          alt={image.label}
          triggerType="none"
        />
      )}
    </>
  );
}
