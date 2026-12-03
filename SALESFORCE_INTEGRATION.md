# Salesforce training setup

1. Find the two Salesforce beacon placeholder comments in the head of each HTML page in `dist`. Insert your tenant-generated beacon there when your consent and tenant setup are ready. Mark an injected script with `data-salesforce-beacon` so the debug panel can report its presence.
2. Connect the approved consent flow to `UrbanConsent.status()` and the document's `urbancart:consent` event. Apply the current choice on load and propagate changes, including revocation, through the documented SDK consent mechanism. Gate optional initialization and listeners until the necessary consent is in place.
3. Use `sitemap.js` as the integration entry point after the actual SDK is ready. Define page matching for the routes in [the selector reference](SITEMAP_SELECTORS.md). Use the catalog attributes for resolvers and scope listeners to the stable commerce and content-zone selectors.
4. Map the approved identifiers, product catalog, order and interaction fields to your tenant configuration. Use your tenant's data stream, DLO and DMO mappings. Validate representative records and identity behavior in the relevant Salesforce tools before enabling training traffic.

`events.js` is a local console logger. Its event names and payloads are UrbanCart application conventions. The supplied site sends no Salesforce events and includes no tenant configuration. The debug panel checks for the SDK global and beacon marker locally. Tenant delivery needs separate verification.
