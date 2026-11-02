/* ===========================================================================
   ONE RAID STUDIO — links.js

   >>> THIS IS THE ONLY FILE YOU EDIT TO SET EXTERNAL URLS. <<<

   The same links appear across four pages. Set a URL once here and every page
   picks it up. Anchors opt in with data-link="key".

   Entries marked PLACEHOLDER keep buttons clickable while their real
   destinations are pending. Replace each with the actual URL when ready.

   A key left as an empty string renders as a pending link: not clickable and
   announced as unavailable, rather than an href="#" that silently jumps to
   the top of the page.
   =========================================================================== */
(function () {
  'use strict';

  /* --------------------------------------------------- DISCORD PER PAGE
     Every page uses its own permanent invite. The URLs all land in the same
     server, but Discord counts uses per invite code — so Server Settings →
     Invites tells you exactly which page is sending you people. That is the
     only conversion tracking you get for free, so keep one code per page and
     don't reuse them anywhere else.

     Keys are the page filename without its extension; '' covers the site
     root being served as index. Anything not listed falls back to GENERIC. */
  var DISCORD = {
    '':          'https://discord.gg/TZjPy6kuQu',   // home
    'index':     'https://discord.gg/TZjPy6kuQu',   // home
    'releases':  'https://discord.gg/dZdge6QUZu',
    'services':  'https://discord.gg/B3fmDyeteG',
    'portfolio': 'https://discord.gg/8q4EM4PqbC'
  };
  var GENERIC = 'https://discord.gg/JSKgckkpwZ';    // 404 and anything new

  function pageKey() {
    var last = location.pathname.split('/').pop() || '';
    return last.replace(/\.html?$/i, '').toLowerCase();
  }

  var LINKS = {
    /* primary CTA — resolved per page from the table above */
    discord: DISCORD[pageKey()] || GENERIC,

    /* socials */
    x: 'https://x.com/GuyZ3RO',                          // PLACEHOLDER
    instagram: 'https://instagram.com/oneraidstudio',          // PLACEHOLDER
    mcmodels: 'https://mcmodels.net/',                         // PLACEHOLDER
    builtbybit: 'https://builtbybit.com/',                     // PLACEHOLDER
    sketchfab: 'https://sketchfab.com/oneraidstudio',                       // PLACEHOLDER

    /* the external "full portfolio" destination */
    'portfolio-external': 'https://sketchfab.com/oneraidstudio',            // PLACEHOLDER

    /* pack listings — "View on BuiltByBit" */
    'pack-iconz': 'https://builtbybit.com/resources/all-your-iconz-120-icons-3d-models.130441/',
    'pack-claim': 'https://builtbybit.com/resources/all-your-iconz-120-icons-3d-models.130441/' // PLACEHOLDER until Claim Iconz launches
  };

  var anchors = document.querySelectorAll('[data-link]');

  for (var i = 0; i < anchors.length; i++) {
    var a = anchors[i];
    var url = LINKS[a.getAttribute('data-link')];

    if (url) {
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
      a.removeAttribute('aria-disabled');
      a.removeAttribute('data-pending');
      a.removeAttribute('title');
      continue;
    }

    // No URL yet: make the state honest rather than broken.
    a.setAttribute('data-pending', '');
    a.setAttribute('aria-disabled', 'true');
    a.setAttribute('title', 'Coming soon');
    a.removeAttribute('target');
    a.removeAttribute('rel');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-pending]');
    if (a) e.preventDefault();
  });
})();
