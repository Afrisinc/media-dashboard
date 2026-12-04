import { useCallback, useState } from "react";
import type { ImgHTMLAttributes, ReactNode } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "className" | "src"
> {
  src?: string | null;
  alt: string;
  /** Sizes and shapes the frame: width, height, aspect, radius, border. */
  className?: string;
  /** Styles the image itself: object-fit, hover transforms. */
  imgClassName?: string;
  /** Above-the-fold image: load immediately instead of lazily. */
  priority?: boolean;
  /** Replaces the default broken-image mark when the URL is missing or fails. */
  fallback?: ReactNode;
}

type LoadStatus = "loading" | "loaded" | "failed";

export function SmartImage({ src, ...props }: SmartImageProps) {
  // Keyed on src so a swapped URL starts again from the placeholder.
  return <SmartImageFrame key={src ?? ""} src={src} {...props} />;
}

function SmartImageFrame({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  fallback,
  onLoad,
  onError,
  ...imgProps
}: SmartImageProps) {
  const [status, setStatus] = useState<LoadStatus>(src ? "loading" : "failed");

  // A cached image is already complete on mount; skip the fade for it.
  const imgRef = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) setStatus("loaded");
  }, []);

  // Spans throughout: this renders inside buttons, where a div is invalid.
  return (
    <span
      className={cn("relative block overflow-hidden bg-muted", className)}
      aria-busy={status === "loading" || undefined}
    >
      {status === "failed" ? (
        <span
          role={alt ? "img" : undefined}
          aria-label={alt || undefined}
          aria-hidden={alt ? undefined : true}
          className="absolute inset-0 flex items-center justify-center bg-inset text-muted-foreground/60"
        >
          {fallback ?? (
            <ImageOff
              className="h-1/3 max-h-8 min-h-3 w-1/3 min-w-3 max-w-8"
              aria-hidden
            />
          )}
        </span>
      ) : (
        <>
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 animate-pulse bg-muted transition-opacity duration-300",
              status === "loaded" && "animate-none opacity-0",
            )}
          />
          <img
            ref={imgRef}
            src={src ?? undefined}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={cn(
              "relative h-full w-full object-cover transition-opacity duration-300",
              status !== "loaded" && "opacity-0",
              imgClassName,
            )}
            onLoad={(event) => {
              setStatus("loaded");
              onLoad?.(event);
            }}
            onError={(event) => {
              setStatus("failed");
              onError?.(event);
            }}
            {...imgProps}
          />
        </>
      )}
    </span>
  );
}
