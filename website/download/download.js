'use strict';
for (const platform of document.querySelectorAll('[data-channel]')) {
  const { url, qr } = window.mootsStores[platform.dataset.channel];
  const state = platform.querySelector('.platform-state');
  if (url) {
    platform.href = url;
    platform.target = '_blank';
    platform.rel = 'noopener noreferrer';
    if (state) state.textContent = 'Download';
  }
  if (qr) {
    const image = new Image();
    image.alt = platform.dataset.channel === 'ios' ? 'iPhone download QR code' : 'Android download QR code';
    image.onload = () => {
      platform.querySelector('.scan-slot').replaceChildren(image);
      if (!url && state) state.textContent = 'Scan to download';
    };
    // Store image paths are relative to download/, even in nested page footers.
    image.src = new URL(qr, document.currentScript.src).href;
  }
}
const storeSummary = document.getElementById('store-summary');
if (storeSummary) {
  const {ios, android} = window.mootsStores;
  const iphone = ios.url || ios.qr;
  const google = android.url || android.qr;
  if (iphone && google) storeSummary.textContent = 'Get moots on the App Store or Google Play.';
  else if (iphone) storeSummary.textContent = 'Get moots on the App Store. Android is coming soon.';
  else if (google) storeSummary.textContent = 'Get moots on Google Play. iOS is coming soon.';
}
