# UrbanCart

UrbanCart is an INR demo storefront for Salesforce Personalization and Data 360 training. It uses eight HTML pages, vanilla JavaScript, and browser storage. The catalog contains 20 demo products. Checkout simulates shipping and payment.

## Run locally

From this folder run `python -m http.server 8000 --directory dist`, then open `http://localhost:8000`. Use the same origin throughout a test so the cart, account and consent choices remain available. Catalog photos load from Unsplash.

## Deploy on Netlify

Connect this project directory to Netlify, or set it as the base directory if it is nested in your repository. The included `netlify.toml` sets the publish folder to `dist`. Leave the build command blank. For a manual deploy, upload the `dist` folder.

## Try a demo order

Open a product, add it to your cart and apply `URBAN10` for 10% off merchandise. Choose standard or express shipping and place a demo order using fictional details. Open any route with `?debug=true` (or append `&debug=true` to a product URL) to inspect consent and local events. Use Privacy preferences in the footer to change consent.

See [events](EVENT_TRACKING.md), [selectors](SITEMAP_SELECTORS.md), [data dictionary](DATA_DICTIONARY.md) and [Salesforce setup](SALESFORCE_INTEGRATION.md).
