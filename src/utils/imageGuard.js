/* A light deterrent against casual image saving.

   It stops the browser's "Save image as..." menu and dragging pictures out of the page. It is honest to say
   that this cannot stop someone who opens the developer tools or the network tab, because every image a page
   shows has to be sent to the visitor's browser. It only removes the one-click way to take a picture.

   Text, links and the rest of the page keep the normal right-click menu, and keyboard and screen-reader use are
   not affected. */

const PROTECTED = 'img, picture, video, canvas, svg image';

export const initImageGuard = () => {
  if (typeof window === 'undefined') return;

  // No right-click menu on pictures (and long-press save on phones is switched off in the CSS).
  document.addEventListener(
    'contextmenu',
    (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(PROTECTED)) event.preventDefault();
    },
    true
  );

  // No dragging a picture out of the page onto the desktop or into another tab.
  document.addEventListener(
    'dragstart',
    (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(PROTECTED)) event.preventDefault();
    },
    true
  );
};
