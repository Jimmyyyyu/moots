'use strict';

// Home and About share the same store options, including pre-launch states.
(() => {
  const root = new URL('.', document.currentScript.src);
  document.body.insertAdjacentHTML('beforeend', `
    <dialog id="download" aria-labelledby="download-heading" aria-describedby="availability">
      <button class="dismiss" aria-label="Close" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5"/></svg>
      </button>
      <div class="download-art" aria-hidden="true">
        <img class="download-logo" src="${root}assets/mascot.svg" alt="">
      </div>
      <h2 id="download-heading">Get moots</h2>
      <p id="availability"></p>
      <div class="store-options">
        <a class="store-row" data-store="ios" aria-disabled="true"><img src="${root}assets/ios.svg" alt="">App Store<span>Coming soon</span></a>
        <a class="store-row" data-store="android" aria-disabled="true"><img src="${root}assets/android.svg" alt="">Google Play<span>Coming soon</span></a>
      </div>
      <a class="options-link" href="${root}download/index.html">Download options
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M12 4l8 8-8 8"/></svg>
      </a>
    </dialog>`);

  const dialog = document.getElementById('download');
  const rows = dialog.querySelectorAll('[data-store]');
  for (const row of rows) {
    const {url} = window.mootsStores[row.dataset.store];
    if (!url) continue;
    row.href = url;
    row.target = '_blank';
    row.rel = 'noopener noreferrer';
    row.removeAttribute('aria-disabled');
    row.querySelector('span').innerHTML = 'Download <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
  }
  const availability = dialog.querySelector('[data-store][href]')
    ? 'Choose your platform to download the app.'
    : 'Our stories are coming to iOS and Android.';

  dialog.querySelector('#availability').textContent = availability;

  function showDownload({platform} = {}) {
    if (dialog.open) return;
    for (const row of rows) row.classList.toggle('selected', row.dataset.store === platform);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-download]');
    if (trigger) showDownload(trigger.dataset);
  });
  function checkDownloadHash() {
    if (location.hash !== '#download') return;
    showDownload();
    history.replaceState(history.state, '', location.pathname + location.search);
  }
  window.addEventListener('hashchange', checkDownloadHash);
  checkDownloadHash();
})();
