# Local data dictionary

These fields are defined by UrbanCart for local simulation. Use the tenant's Salesforce object model and schema when configuring an integration.

| Field | Type and meaning |
| --- | --- |
| eventName, pageType | String event and route labels |
| timestamp | ISO 8601 UTC string |
| visitorId, customerId | Optional pseudonymous demo ID strings |
| productId, sku, productName, categoryId, categoryName | Product and category strings |
| consentStatus, previousStatus, status | pending, accepted or rejected |
| attributes | Object with interaction-specific data |
| path, promoId, source | Route path, banner ID or source label strings |
| queryLength, resultCount, quantity, previousQuantity, cartQuantity | Nonnegative integer counts |
| price, originalPrice, subtotal, discount, shipping, total | Numeric amounts in rupees, with discount represented as a positive reduction |
| currency | INR |
| orderId | String, demo order identifier |
| shippingMethod, paymentMethod | String, chosen demo options |
| items | Array of productId and quantity records, enriched with product fields on Purchase |

`catalog.js` exposes `UrbanCatalog.products`. Each product includes string fields `id`, `sku`, `name`, `description`, `categoryId`, `categoryName`, `brand`, `currency`, `imageUrl`, `productUrl` and `stockStatus`. `price`, `originalPrice`, `rating` and `stock` are numbers. `gallery` holds photo records with URL, label and optional zoom flag.
