"use client";

/* The top nav is meant to stay put — no morph/float on scroll. This
   component used to toggle `nav-detached` on <html> once the page scrolled,
   which animated the bar from a flush strip into a floating box (see .navDock
   / .nav in page.module.css). That toggling is intentionally disabled so the
   nav remains in its default flush state at all scroll positions.
   Renders nothing. */
export default function NavDetach() {
  return null;
}
