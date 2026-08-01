const normalizedBase = (() => {
  const candidate = import.meta.env.BASE_URL || "/";
  return candidate === "/" ? "/" : `/${candidate.replace(/^\/+|\/+$/g, "")}/`;
})();

export const routes = [
  "/",
  "/roofing/",
  "/improvements/",
  "/work/",
  "/reviews/",
  "/contact/",
] as const;

export function withBasePath(path: string) {
  if (path === "/") return normalizedBase;
  return `${normalizedBase}${path.replace(/^\//, "")}`;
}

export function assetPath(path: string) {
  return withBasePath(`/${path.replace(/^\//, "")}`);
}

export function routeFromLocation(pathname: string) {
  const withoutBase =
    normalizedBase === "/" || !pathname.startsWith(normalizedBase)
      ? pathname
      : `/${pathname.slice(normalizedBase.length)}`;
  const withLeadingSlash = withoutBase.startsWith("/") ? withoutBase : `/${withoutBase}`;
  if (withLeadingSlash === "/") return "/";
  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

