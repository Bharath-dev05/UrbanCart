# Sitemap selectors

| URL | body[data-page-type] |
| --- | --- |
| / or /index.html | home |
| /products.html?category=electronics&q=headphones | product-listing |
| /product.html?id=PROD001 | product-detail |
| /cart.html | cart |
| /wishlist.html | wishlist |
| /login.html | login |
| /checkout.html | checkout |
| /confirmation.html?order=… | confirmation |

| Element | Selector and fields |
| --- | --- |
| Catalog card | .product-card[data-product-id] |
| PDP root | #product-detail[data-product-id], data-sku, data-stock-status |
| Product name, price, category, image | .product-name, .product-price[data-price][data-currency], .product-category, .product-image[data-product-id] |
| Add to cart | .add-to-cart-button[data-product-id], #add-to-cart on PDP |
| Remove from cart | .remove-from-cart-button[data-product-id] |
| Wishlist | .wishlist-button[data-product-id], #add-to-wishlist on PDP |
| Quantity | .product-quantity[data-product-id] on PDP and cart, data-quantity in order rows |
| Search | #site-search and #search-input, #product-filters and #listing-search |
| Account | #login-form[data-mode] |
| Checkout navigation and purchase | #checkout-button, #checkout-form, #place-order |
| Order | #order-id[data-order-id], #order-total[data-order-total][data-currency] |

Commerce controls carry product ID, product name, price, currency, category ID and category name as data attributes. Scope repeated selectors to the card or detail container.

| Page | data-content-zone values |
| --- | --- |
| Global | global_header_banner |
| Home | home_hero_banner, home_featured_products, home_recommendations, home_recently_viewed |
| PLP | plp_top_banner, plp_recommendations |
| PDP | pdp_related_products, pdp_recommendations |
| Cart | cart_cross_sell, cart_promotional_banner |
| Checkout | checkout_offer |

Each zone has a matching unique kebab-case ID. Example `#home-recommendations[data-content-zone="home_recommendations"]`.
