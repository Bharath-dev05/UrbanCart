(() => {
  const key = 'urbancart.devEvents';
  const visitorKey = 'urbancart.visitor';
  const makeId = () => 'VIS-' + crypto.randomUUID();
  const visitorId = () => localStorage.getItem(visitorKey);
  let context = () => ({ pageType: document.body.dataset.pageType });
  let events = read();
  function read() {
    if (!window.UrbanConsent.trackingAllowed()) return [];
    try { return JSON.parse(sessionStorage.getItem(key)) || []; } catch { return []; }
  }

  function log(eventName, attributes = {}, consentRecord = false) {
    const trackingAllowed = window.UrbanConsent.trackingAllowed();
    if (!trackingAllowed && !consentRecord) return;
    if (trackingAllowed && !visitorId()) localStorage.setItem(visitorKey, makeId());
    const event = {
      eventName, timestamp: new Date().toISOString(),
      ...(consentRecord ? { pageType: document.body.dataset.pageType } : {
        ...context(), visitorId: visitorId()
      }),
      consentStatus: window.UrbanConsent.status(), attributes
    };
    events = [...events.slice(-49), event];
    if (trackingAllowed) sessionStorage.setItem(key, JSON.stringify(events));
    console.info('[UrbanCart local]', event);
    document.dispatchEvent(new Event('urbancart:debug-update'));
  }

  function clear() {
    events = [];
    sessionStorage.removeItem(key);
    document.dispatchEvent(new Event('urbancart:debug-update'));
  }

  document.addEventListener('urbancart:consent', ({ detail }) => {
    if (detail.status === 'rejected') {
      clear();
      localStorage.removeItem(visitorKey);
      localStorage.removeItem('urbancart.recent');
    }
    log(detail.status === 'accepted' ? 'Consent Opt-In' : 'Consent Opt-Out', {
      previousStatus: detail.previous, status: detail.status
    }, true);
  });

  window.UrbanEvents = {
    track: (name, attributes) => log(name, attributes),
    setContext: getter => { context = getter; },
    latest: () => events.at(-1), clear, visitorId
  };
})();
