/**
 * Normalize local public-folder paths for next/image.
 * - Ensures leading "/"
 * - Percent-encoding per path segment (handles spaces in filenames)
 * - Leaves http(s) URLs unchanged
 */
export function publicImageSrc(src: string): string {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const withSlash = src.startsWith("/") ? src : `/${src}`;
  return withSlash
    .split("/")
    .map((segment) => (segment === "" ? "" : encodeURIComponent(segment)))
    .join("/");
}
