/*
 * Language helpers.
 * The language is derived from the language folder in the URL (e.g. /demo/ja/about),
 * not from page metadata, so that it stays correct after a language copy.
 */

const DEFAULT_LANGUAGE = 'ja';

// used on pages outside of a language folder, e.g. the 404 page
const DEFAULT_LANGUAGE_ROOT = '/demo/ja';

const LABELS = {
  ja: {
    openNavigation: 'メニューを開く',
    closeNavigation: 'メニューを閉じる',
    close: '閉じる',
    play: '再生',
    carousel: 'カルーセル',
    carouselSlideControls: 'スライドの切り替え',
    previousSlide: '前のスライド',
    nextSlide: '次のスライド',
    showSlide: 'スライド {index} / {total} を表示',
    searchPlaceholder: '検索',
    searchNoResults: '該当する結果はありません。',
  },
  en: {
    openNavigation: 'Open navigation',
    closeNavigation: 'Close navigation',
    close: 'Close',
    play: 'Play',
    carousel: 'Carousel',
    carouselSlideControls: 'Carousel slide controls',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    showSlide: 'Show slide {index} of {total}',
    searchPlaceholder: 'Search',
    searchNoResults: 'No results found.',
  },
};

/**
 * Splits a path at its language folder. The folder can be at any depth because
 * Universal Editor uses the content path (/content/eds-test-ue/demo/ja/about.html).
 * @param {string} pathname The path to inspect
 * @returns {{language: string, root: string}} The language and the path of its root page
 */
function resolveLanguage(pathname) {
  const segments = pathname.replace(/\.html$/, '').split('/');
  const index = segments.findIndex((segment) => Object.hasOwn(LABELS, segment));
  if (index < 0) return { language: DEFAULT_LANGUAGE, root: DEFAULT_LANGUAGE_ROOT };
  return { language: segments[index], root: segments.slice(0, index + 1).join('/') };
}

/**
 * Gets the language of a page.
 * @param {string} [pathname] The path of the page, defaults to the current page
 * @returns {string} The language code
 */
export function getLanguage(pathname = window.location.pathname) {
  return resolveLanguage(pathname).language;
}

/**
 * Gets the path of the language root page, without trailing slash (e.g. /demo/ja).
 * @param {string} [pathname] The path of the page, defaults to the current page
 * @returns {string} The path of the language root
 */
export function getLanguageRoot(pathname = window.location.pathname) {
  return resolveLanguage(pathname).root;
}

/**
 * Gets a UI label in the language of the current page.
 * @param {string} key The label key
 * @param {object} [values] Values for the {name} tokens in the label
 * @returns {string} The label
 */
export function getLabel(key, values = {}) {
  return LABELS[getLanguage()][key].replace(/\{(\w+)\}/g, (token, name) => values[name] ?? token);
}
