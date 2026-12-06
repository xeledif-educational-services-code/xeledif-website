// main.js: mobile menu behaviour for the Xeledif shopfront.
// Everything is wrapped in an IIFE (immediately-invoked function expression)
// so our variables stay private and cannot clash with other scripts.
(function () {
  'use strict'; // strict mode turns silent mistakes (like typos in variable names) into errors

  // Find the two elements we need. If either is missing (e.g. a page without
  // the header), exit quietly instead of throwing an error on every page.
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  // Single place that opens or closes the menu, so the visual state and the
  // aria-expanded state can never drift apart. Screen readers announce
  // aria-expanded as "expanded" or "collapsed" on the button.
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close menu' : 'Menu';
  }

  // Button click: flip the current state.
  toggle.addEventListener('click', function () {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenu(!isOpen);
  });

  // Close after a link is chosen. Necessary because same-page links (like
  // #main) would otherwise leave the menu covering the content.
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });

  // Escape closes the menu and returns focus to the button, so keyboard
  // users are not stranded somewhere inside a hidden menu.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  // Reset state when the window becomes desktop-wide. CSS shows the nav at
  // 70em regardless; this keeps the button label and aria state tidy too.
  window.matchMedia('(min-width: 70em)').addEventListener('change', function (event) {
    if (event.matches) setMenu(false);
  });
})();


// Open the <details> section that a link points to (for example "How it works" on a feature card).
// Without this, the link would scroll to a closed section and the visitor would have to open it by hand.
(function () {
  'use strict';
  function openTarget() {
    var el = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  window.addEventListener('hashchange', openTarget);   // fires when a link changes the #part of the address
  openTarget();                                        // also handle a page opened directly at an address with a #part
})();
