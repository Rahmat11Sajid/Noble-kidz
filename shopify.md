********************************
Create a pixel-perfect, fully responsive Shopify homepage based on the provided Figma design. The implementation must strictly follow modern best practices for performance, scalability, SEO, and maintainability.

General Requirements
Match the Figma design exactly (spacing, typography, colors, layout, shadows, borders, and interactions).
Ensure full responsiveness across all breakpoints (desktop, tablet, mobile).
Use semantic HTML5 elements (header, section, nav, article, footer, etc.) to improve accessibility and SEO.
Follow BEM (Block Element Modifier) naming convention for all CSS classes.
Keep code modular, reusable, and scalable.
CSS Architecture
Create a separate CSS file for each section.

Create a global reusable stylesheet:

common.css

This file must include:

Typography system
Buttons
Grid/layout utilities
Colors & variables
Reusable spacing
Common components (cards, badges, ratings, etc.)

Rule:

If any style is reused in more than one section, it MUST be moved to common.css.

Ensure:
No duplication
No side effects between sections
Existing sections remain untouched when adding new ones
Section Structure Standard

Each section must follow this exact structure:

<section class="section-name">
  <div class="page-width">
    <div class="section-name__wrapper">
      <!-- Section Content -->
    </div>
  </div>
</section>
Keep structure consistent across all sections
Use meaningful section names based on purpose (e.g., hero, categories, bestsellers, testimonials, etc.)
Shopify Integration Requirements
Every section must be built as a Shopify section (.liquid).
All content must be dynamic and editable via Shopify Theme Editor:
Headings
Text
Images
Buttons
Links
Products
Videos
Use schema settings properly for customization.
Sections to Build
1. Header / Navigation
Logo
Menu links
Icons (search, wishlist, cart)
Sticky behavior (if present in design)
2. Hero Section
Large heading
Supporting text
CTA buttons
Hero image
Promotional badge (e.g., free shipping)
3. Category Section
Grid layout
Icons + labels
Hover effects
4. Bestsellers Section
Product cards
Ratings
Price
Add to Cart button
Wishlist icon
Age badge
Responsive grid
5. Promotional Banner
Gradient background
CTA button
Promotional messaging
6. Testimonials Section
Customer reviews
Video thumbnails
Names + roles
Ratings
Use Splide.js slider
7. Footer
Multi-column layout
Links (Shop, Customer Service, About)
Social icons
Copyright
Slider Requirement
Use Splide.js for any sliders/carousels
Ensure:
Fully responsive
Touch support
Pagination and arrows styled according to design
Performance Optimization
Use optimized images (WebP if possible)
Lazy load images where appropriate
Minimize CSS duplication
Avoid unnecessary JavaScript
SEO & Accessibility
Proper heading hierarchy (h1 → h2 → h3)
Alt text for all images
ARIA labels where needed
Use descriptive link text
Ensure good color contrast
Code Quality Expectations
Clean and readable code
Consistent indentation and naming
No inline styles (unless necessary)
No hardcoded content (everything dynamic via schema)
Final Goal

Deliver a production-ready Shopify homepage that is:

Visually identical to the Figma design
Fully responsive
Highly reusable and maintainable
Optimized for performance and SEO
Easy to customize through Shopify Theme Editor

*****************