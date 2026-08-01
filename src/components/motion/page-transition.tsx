"use client";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  // Keep one persistent content frame across App Router navigation. Unmounting
  // the previous page before a static route payload arrives can leave only the
  // global navigation and footer visible on a cold first visit.
  return <div className="page-transition-frame">{children}</div>;
}
