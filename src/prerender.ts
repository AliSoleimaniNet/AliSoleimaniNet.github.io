// Build-time entry: renders the page markup to strings so the served HTML already holds every section
// (search engines and link previews read it without running the app). Used by scripts/prerender.mjs.
import { profile } from './data/profile';
import { renderParts } from './ui/render';

export const parts = renderParts(profile);
