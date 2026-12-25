export const THEME_KEY = "theme";
export const INTRO_KEY = "intro-seen";

/**
 * Runs in <head> before the first paint, so there is no flash of the wrong
 * theme and no flash of the page before the intro covers it.
 * The intro plays once per visit, and never for reduced motion, /page or #links.
 */
export const bootScript = `(function(){
  var root = document.documentElement;
  try { if (localStorage.getItem("${THEME_KEY}") === "light") root.dataset.theme = "light"; } catch (e) {}
  var seen = false;
  try { seen = sessionStorage.getItem("${INTRO_KEY}") === "1"; } catch (e) {}
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (location.pathname === "/" && !location.hash && !seen && !calm) root.dataset.intro = "play";
})();`;
