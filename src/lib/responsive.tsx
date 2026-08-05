import { useWindowDimensions } from 'react-native';

// The app is phone-first. On tablet/web the phone layout is preserved inside a
// centered column capped at this width; the area outside is a neutral backdrop.
// Phones (window width ≤ this) are unaffected.
export const MAX_CONTENT_WIDTH = 480;

// The reference version of this helper exports a hardcoded backdrop hex. ChotDon
// keeps colour single-sourced in src/global.css instead, so the backdrop beside
// the centered column is the `bg-chotdon-bg` class (or
// useCSSVariable('--color-chotdon-bg') from JS).

/**
 * The effective width of the app content column — the window width on phones,
 * capped at `MAX_CONTENT_WIDTH` on tablet/web. Use this (not
 * `useWindowDimensions().width`) anywhere layout math needs the **on-screen**
 * content width, since inside the centered frame the window is wider than the
 * column.
 */
export function useContentWidth() {
  const { width } = useWindowDimensions();
  return Math.min(width, MAX_CONTENT_WIDTH);
}

/**
 * Whether the current window is wider than the content column (i.e. tablet/web).
 */
export function useIsWideScreen() {
  const { width } = useWindowDimensions();
  return width > MAX_CONTENT_WIDTH;
}
