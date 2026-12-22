const qr = document.querySelector('.qr');

document.querySelector('.show-qr').addEventListener('click', () => qr.showModal());
// The form's Close button and the Escape key are handled by the browser.
qr.addEventListener('click', event => {
  if (event.target === qr) qr.close();
});
