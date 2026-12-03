# Local event tracking

The browser console prefixes records with `[UrbanCart local]`. With tracking accepted, a rolling 50-record history is held in session storage for the debug panel. Changing consent is recorded as a local diagnostic. Rejecting clears the optional history, visitor ID and recently viewed products. After rejection, the opt-out diagnostic remains in memory for the current page.

| Interaction | Attributes |
| --- | --- |
| Page View | path |
| Home Page View | Common fields only |
| Category View | categoryId, categoryName |
| Product Listing Page View | resultCount |
| Product Detail Page View | Product fields |
| Product Search | queryLength, resultCount, categoryId when filtered |
| Add to Cart | Product fields, quantity added, cartQuantity |
| Remove from Cart | Product fields, quantity removed |
| Update Cart Quantity | Product fields, previousQuantity, quantity |
| View Cart, Checkout Started | items, subtotal, discount, shipping, total, currency |
| Add to Wishlist, Remove from Wishlist | Product fields |
| Customer Login, Customer Registration, Customer Logout | customerId in the event envelope |
| Purchase | orderId, items with product fields and quantity, totals, currency, shippingMethod, paymentMethod |
| Promotional Banner Click | promoId |
| Newsletter Subscription | source |
| Consent Opt-In, Consent Opt-Out | previousStatus, status |

Common envelope fields and product fields are defined in the [data dictionary](DATA_DICTIONARY.md). Search logs only the query length. Newsletter and checkout contact details are omitted from event payloads.
