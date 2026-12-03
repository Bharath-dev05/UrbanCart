(() => {
  // Local selector contract. Tenant-specific SDK initialization belongs here
  // after the beacon, consent handling and event schema are configured.
  const zoneNames = {
    home: ['home_hero_banner', 'home_featured_products', 'home_recommendations', 'home_recently_viewed'],
    'product-listing': ['plp_top_banner', 'plp_recommendations'],
    'product-detail': ['pdp_related_products', 'pdp_recommendations'],
    cart: ['cart_cross_sell', 'cart_promotional_banner'],
    checkout: ['checkout_offer'],
    global: ['global_header_banner']
  };
  window.UrbanSitemap = {
    zoneNames,
    pageType: () => document.body.dataset.pageType,
    zonesFor: page => [...zoneNames.global, ...(zoneNames[page] || [])].map(name => ({
      name, selector: '[data-content-zone="' + name + '"]'
    })),
    sdkAvailable: () => typeof window.SalesforceInteractions?.init === 'function',
    beaconStatus: () => {
      const script = document.querySelector('script[data-salesforce-beacon]');
      if (!script) return 'Not configured';
      if (script.dataset.beaconState) return script.dataset.beaconState;
      return window.UrbanSitemap.sdkAvailable() ? 'SDK detected' : 'Configured, awaiting SDK';
    }
  };
})();
