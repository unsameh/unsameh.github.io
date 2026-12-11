// Fills in the contact links from the site's own address (yourname.github.io),
// so the pages work for whoever hosts them, with no personal details hard-coded.
(() => {
  const host = location.hostname;
  const user = host.endsWith('.github.io') ? host.split('.')[0] : '';
  const profile = user ? `https://github.com/${user}` : '';
  for (const el of document.querySelectorAll('[data-contact]')) {
    if (!profile) continue;
    el.href = profile;
    if (el.dataset.contact === 'text') el.textContent = `github.com/${user}`;
  }
})();
