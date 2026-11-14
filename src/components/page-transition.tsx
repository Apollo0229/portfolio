import type { CSSProperties, ReactNode } from "react";
import { ViewTransition } from "react";

/**
 * Navigation types. Links into a case study carry "nav-forward"; links back to the list carry
 * "nav-back". Pages slide left or right to match, and anything untyped (the browser's back button,
 * a refresh) swaps instantly.
 */
export const FORWARD = ["nav-forward"];
export const BACK = ["nav-back"];

const DIRECTIONAL = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

/** Slides a whole page with the direction of the navigation. Goes in each page, not the layout. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={DIRECTIONAL} exit={DIRECTIONAL} default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * Style for an element that persists between a case-study card and its page, such as the title.
 * Both ends carry the same view-transition-name, so the browser pairs them and morphs one into the
 * other. This is plain CSS rather than a named <ViewTransition>: with this static export, React only
 * named the outgoing side, so the pair never formed. A list page names only the card being opened or
 * returned to (see case-memory.tsx); a case-study page always names its header.
 */
export const shared = (kind: "title" | "meta", slug: string) =>
  ({ viewTransitionName: `case-${kind}-${slug}`, viewTransitionClass: "morph" }) as CSSProperties;
