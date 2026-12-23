const qr = document.querySelector('.qr');

document.querySelector('.show-qr').addEventListener('click', () => qr.showModal());
// The form's Close button and the Escape key are handled by the browser.
qr.addEventListener('click', event => {
  if (event.target === qr) qr.close();
});

const copyStatus = document.querySelector('.copy-status');

document.querySelectorAll('.copy').forEach(button => {
  const label = button.textContent;
  let timer;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      // Without clipboard access, select the address so it can be copied by hand.
      getSelection().selectAllChildren(button.closest('li').querySelector('span'));
      return;
    }
    button.textContent = button.dataset.done;
    button.classList.add('done');
    copyStatus.textContent = `${button.dataset.done}: ${button.dataset.copy}`;
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = label;
      button.classList.remove('done');
      copyStatus.textContent = '';
    }, 2000);
  });
});
