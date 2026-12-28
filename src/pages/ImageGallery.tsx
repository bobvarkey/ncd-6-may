import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Image, Home, ChevronDown, ChevronUp, ExternalLink, Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Seo from "@/components/Seo";
import ZoomableImage from "@/components/ZoomableImage";
import {
  IMAGE_CATALOG,
  IMAGE_CATEGORIES,
  resolveImage,
} from "@/data/clinical-image-catalog";

const CATEGORIES = IMAGE_CATEGORIES;

export default function ImageGallery() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const hashId = location.hash.replace(/^#/, "");
  const imageParam = searchParams.get("image") || hashId || "";
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(
    Object.fromEntries(CATEGORIES.map((c) => [c, true]))
  );
  const viewerRef = useRef<{ openModal: (index?: number) => void }>(null);

  // A "View ..." link from a clinical page focuses one image by id.
  const focused = resolveImage(imageParam);
  // An id that resolves to nothing must say so, rather than silently show everything.
  const unresolvedImage = imageParam.trim() !== "" && focused === null;

  useEffect(() => {
    if (!focused) return;
    const timer = window.setTimeout(() => viewerRef.current?.openModal(), 0);
    return () => window.clearTimeout(timer);
  }, [focused]);

  const filtered = focused
    ? [focused]
    : IMAGE_CATALOG.filter(
        (img) =>
          img.label.toLowerCase().includes(search.toLowerCase()) ||
          img.category.toLowerCase().includes(search.toLowerCase()) ||
          img.description.toLowerCase().includes(search.toLowerCase())
      );

  const grouped = CATEGORIES.map((cat) => ({
    category: cat,
    images: filtered.filter((img) => img.category === cat),
  })).filter((g) => g.images.length > 0);

  const showAll = () => {
    setSearch("");
    navigate("/images", { replace: true });
  };

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    const fallback = focused?.sourcePages[0]?.path;
    navigate(fallback || "/images");
  };

  const toggleCategory = (cat: string) => {
    // While focused on a single image the category is pinned open, so the first
    // click on the header should return to the full gallery instead.
    if (focused) {
      showAll();
      return;
    }
    setExpandedCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const focusedViewer = useMemo(() => {
    if (!focused) return null;
    return (
      <ZoomableImage
        ref={viewerRef}
        src={focused.src}
        alt={focused.label}
        triggerType="none"
      />
    );
  }, [focused]);

  return (
    <div className="min-h-screen bg-background" role="none">
      <Seo
        title="Image Gallery — Clinical Algorithms & Pocket Cards"
        description="Zoomable clinical algorithms, mnemonics and pocket cards across diabetes, hypertension, lipids, renal, infections and geriatrics."
        path="/images"
      />
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 py-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 shadow-md">
              <Image className="h-5 w-5 text-foreground" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-xl font-extrabold tracking-tight bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-600 bg-clip-text text-transparent truncate">
                Image Gallery
              </h1>
              <p className="text-xs font-medium text-muted-foreground truncate">
                All reference images in one place
              </p>
            </div>
            <div className="flex items-center gap-2 no-print shrink-0">
              <Button variant="ghost" size="sm" onClick={() => navigate("/")} title="Back to Home">
                <Home className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main id="main-content" className="mx-auto w-full max-w-4xl px-4 py-6 space-y-6">
        {focusedViewer}

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search images..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              // Typing takes over from a deep link.
              if (imageParam) navigate("/images", { replace: true });
            }}
            className="pl-10 bg-card border-border"
          />
        </div>

        {focused && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2">
            <p className="text-sm">
              Showing: <span className="font-semibold">{focused.label}</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => viewerRef.current?.openModal()}
                className="text-xs font-medium text-primary hover:underline"
              >
                Open enlarged viewer
              </button>
              <button type="button" onClick={goBack} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                <ArrowLeft className="h-3 w-3" />
                Back to section
              </button>
              <button onClick={showAll} className="text-xs font-medium text-primary hover:underline">
                Show all images
              </button>
            </div>
          </div>
        )}

        {!unresolvedImage && filtered.length > 0 && (
          <p className="text-xs text-muted-foreground">
            {filtered.length} image{filtered.length !== 1 ? "s" : ""} found
          </p>
        )}

        {unresolvedImage && (
          <Card className="clinical-card">
            <CardContent className="space-y-3 py-10 text-center">
              <Image className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="text-sm font-medium">No image matches “{imageParam}”.</p>
              <p className="text-xs text-muted-foreground">
                The linked image may have been renamed or removed from the catalog.
              </p>
              <Button variant="outline" size="sm" onClick={showAll}>
                Show all images
              </Button>
            </CardContent>
          </Card>
        )}

        {!unresolvedImage && filtered.length === 0 && (
          <Card className="clinical-card">
            <CardContent className="space-y-3 py-10 text-center">
              <Image className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="text-sm font-medium">No images match “{search}”.</p>
              <Button variant="outline" size="sm" onClick={() => setSearch("")}>
                Clear search
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Image Grid by Category.
            Suppressed when a deep link names an id the catalog doesn't have: the
            empty state above already offers the way back, and rendering the whole
            gallery underneath would leave that button with nothing to reveal. */}
        {!unresolvedImage && grouped.map((group) => (
          <Card key={group.category} className="clinical-card overflow-hidden">
            <button
              onClick={() => toggleCategory(group.category)}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
            >
              <CardTitle className="text-base flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {group.images.length}
                </Badge>
                {group.category}
              </CardTitle>
              {expandedCategories[group.category] ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </button>

            {(focused || expandedCategories[group.category]) && (
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.images.map((img) => (
                    <div
                      key={img.id}
                      id={img.id}
                      className="rounded-lg border border-border bg-card/50 overflow-hidden group"
                    >
                      <button
                        type="button"
                        className="block w-full"
                        onClick={() => {
                          if (focused?.id === img.id) {
                            viewerRef.current?.openModal();
                            return;
                          }
                          navigate(`/images?image=${encodeURIComponent(img.id)}`);
                        }}
                      >
                        <div className="aspect-video bg-muted/30 flex items-center justify-center overflow-hidden">
                          <img
                            src={img.src}
                            alt={img.label}
                            className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform"
                            loading="lazy"
                          />
                        </div>
                      </button>
                      <div className="p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-sm">{img.label}</p>
                          <a
                            href={img.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                            title="Open full size"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                        <p className="text-xs text-muted-foreground">{img.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {img.sourcePages.map((page, i) => (
                            <button
                              key={i}
                              onClick={() => navigate(page.path)}
                              className="text-xs text-primary hover:underline"
                            >
                              {page.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </main>    </div>
  );
}
