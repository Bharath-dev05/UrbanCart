(() => {
  const key = 'urbancart.consent';
  const root = document.querySelector('#consent-root');
  let status = localStorage.getItem(key);
  if (!['accepted', 'rejected'].includes(status)) status = 'pending';
  const emitChange = choice => {
    const previous = status;
    localStorage.setItem(key, choice);
    status = choice;
    render();
    if (previous !== choice) {
      document.dispatchEvent(new CustomEvent('urbancart:consent', { detail: { status, previous } }));
    }
    document.querySelector('#privacy-preferences')?.focus();
  };

  function render(managing = false) {
    root.innerHTML = status === 'pending' || managing ? `
      <section id="cookie-consent" class="cookie-consent" aria-labelledby="consent-title">
        <h2 id="consent-title">${managing ? 'Privacy preferences' : 'Your privacy choices'}</h2>
        <p>UrbanCart stores your cart and account locally. Optional tracking enables the local training event log.</p>
        ${managing ? '<p>Current tracking preference: <strong>' + status + '</strong></p>' : ''}
        <div class="actions">
          <button class="button primary" data-consent-choice="accepted">Accept Tracking</button>
          <button class="button secondary" data-consent-choice="rejected">Reject Tracking</button>
          <button class="button plain" data-consent-manage>${managing ? 'Back' : 'Manage Preferences'}</button>
        </div>
      </section>` : '';
  }

  function manage() {
    render(true);
    root.querySelector('[data-consent-choice]').focus();
  }

  root.addEventListener('click', event => {
    const choice = event.target.closest('[data-consent-choice]');
    if (choice) emitChange(choice.dataset.consentChoice);
    if (event.target.closest('[data-consent-manage]')) {
      if (event.target.textContent === 'Back') {
        render();
        (root.querySelector('[data-consent-manage]') || document.querySelector('#privacy-preferences'))?.focus();
      } else manage();
    }
  });
  window.UrbanConsent = { status: () => status, trackingAllowed: () => status === 'accepted', manage };
  render();
})();
