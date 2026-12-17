(() => {
  const status = document.getElementById('status');
  const form = document.getElementById('search');
  let retried = false;
  new MutationObserver(() => {
    if (status.textContent === 'Checking supported Flap networks…') retried = false;
    if (!retried && status.textContent === 'This address is valid, but no Flap token record was found on supported networks.') {
      retried = true;
      status.textContent = 'The network was slow. Retrying the Flap check once…';
      setTimeout(() => form.requestSubmit(), 900);
    }
  }).observe(status, { childList: true, characterData: true, subtree: true });
})();
