# Zissou’s WordPress Starter Asset Pack

This pack includes extracted image crops from the homepage mock, simple SVG wordmarks, page copy, and starter CSS/HTML for WordPress.

## Recommended WordPress setup
1. Install a lightweight block theme such as Twenty Twenty-Four, GeneratePress, Kadence, or Blocksy.
2. Upload everything in `assets/images` and `assets/logos` to the WordPress Media Library.
3. Add `wordpress/zissous-starter.css` in Appearance → Customize → Additional CSS, or enqueue it in a child theme.
4. Create these pages: Home, Our World, Suppers, Experiences, Journal, Shop, Reservations.
5. Paste `wordpress/homepage-custom-html.html` into a Custom HTML block on the Home page, then replace image paths with your Media Library URLs.
6. Use `content/zissous-homepage-content.json` as the canonical page copy/content map.

## Important
The image crops are taken from the uploaded mockup and are best for prototyping. For production, replace them with final licensed photography or generated/exported originals at 2x resolution.

## Suggested image sizes
- Hero images: 1800 × 1200 px
- Supper cards: 900 × 1100 px
- Panel images: 1200 × 650 px
- Logos: SVG preferred
