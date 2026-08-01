import type { AnchorHTMLAttributes } from "react";

type StaticLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  prefetch?: boolean;
};

// AUREN is deployed as a static export. Native navigation guarantees that the
// hosting layer returns route HTML rather than an RSC payload interpreted as
// HTML on a cold client-side transition.
export default function StaticLink({ href, prefetch: _prefetch, ...props }: StaticLinkProps) {
  return <a href={href} {...props} />;
}
