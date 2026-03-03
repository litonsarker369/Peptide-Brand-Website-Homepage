# PurePeptides Website - Admin Documentation

## Overview
This documentation covers the management of your PurePeptides e-commerce website. The current build is a static HTML/CSS/JS site that can be deployed as-is or migrated to a CMS platform.

---

## Table of Contents
1. [Platform Options](#platform-options)
2. [Static Site Management](#static-site-management)
3. [Product Management](#product-management)
4. [Content Updates](#content-updates)
5. [Image Guidelines](#image-guidelines)
6. [SEO Guidelines](#seo-guidelines)
7. [Deployment](#deployment)

---

## Platform Options

### Option A: Keep as Static Site (Current)
**Pros:**
- Fastest performance
- No hosting costs (can use free services)
- Full control over code
- No transaction fees

**Cons:**
- Requires developer for major changes
- Manual product updates

**Recommended Hosting:** Netlify, Vercel, or GitHub Pages

### Option B: WordPress + WooCommerce
**Pros:**
- Full admin panel
- Easy product management
- Extensive plugins
- No transaction fees

**Cons:**
- Requires maintenance
- Security updates needed

### Option C: Shopify
**Pros:**
- Easiest to use
- Great support
- Built-in marketing tools

**Cons:**
- Transaction fees apply
- Less customization

---

## Static Site Management

### File Structure
```
Contest entry/
├── index.html          # Homepage
├── products.html       # Products catalog
├── css/
│   ├── styles.css      # Main styles
│   └── products.css    # Products page styles
├── js/
│   ├── main.js         # Main functionality
│   └── products.js    # Products page functionality
├── assets/             # Product images
└── SPEC.md            # Design specification
```

### Updating Products
To add/edit products, edit `products.html`:

1. Find the product card section
2. Update the following fields:
```html
<div class="product-card" data-category="metabolic">
    <div class="product-image">
        <img src="assets/YOUR-IMAGE.jpg" alt="Product Name">
    </div>
    <div class="product-info">
        <span class="product-category">Category</span>
        <h3 class="product-name">Product Name</h3>
        <p class="product-desc">Description</p>
        <div class="product-footer">
            <span class="product-price">$XXX.XX</span>
            <button class="add-cart-btn" onclick="addToCart('Product Name', XXX)">
                Add to Cart
            </button>
        </div>
    </div>
</div>
```

### Updating Prices
1. In `products.html`, change the price in two places:
   - The `product-price` span
   - The `onclick` function parameter

### Updating Testimonials
Edit the testimonial section in `index.html`:
```html
<div class="testimonial-card">
    <div class="testimonial-stars">★★★★★</div>
    <p class="testimonial-text">"Your testimonial here"</p>
    <div class="testimonial-author">
        <div class="author-avatar">JD</div>
        <div class="author-info">
            <span class="author-name">John Doe</span>
            <span class="author-title">Title, Company</span>
        </div>
    </div>
</div>
```

---

## Product Management

### Adding New Products
1. Add product image to `assets/` folder
2. Add product card to `products.html`
3. Add to carousel in `index.html` (if featured)

### Product Card Template
```html
<div class="product-card" data-category="CATEGORY">
    <div class="product-image">
        <img src="assets/PRODUCT-IMAGE.jpg" alt="Product Name">
        <button class="quick-add-btn" onclick="addToCart('Product Name', PRICE)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 5v14M5 12h14"/>
            </svg>
            Quick Add
        </button>
    </div>
    <div class="product-info">
        <span class="product-category">Category</span>
        <h3 class="product-name">Product Name</h3>
        <p class="product-desc">Description</p>
        <div class="product-footer">
            <span class="product-price">$XX.XX</span>
            <button class="add-cart-btn" onclick="addToCart('Product Name', XX)">
                Add to Cart
            </button>
        </div>
    </div>
</div>
```

---

## Content Updates

### Header Updates
Edit the header section in both `index.html` and `products.html`:
```html
<header class="header">
    <a href="index.html" class="logo">
        <span class="logo-icon">⚗</span>
        <span class="logo-text">PurePeptides</span>
    </a>
    <nav class="nav">
        <a href="index.html" class="nav-link">Home</a>
        <a href="products.html" class="nav-link">Products</a>
        <a href="#about" class="nav-link">About</a>
        <a href="#contact" class="nav-link">Contact</a>
    </nav>
</header>
```

### Footer Updates
Edit the footer in both HTML files. Update company info, links, and legal pages.

### Hero Section
Edit the hero content in `index.html`:
```html
<section class="hero">
    <div class="hero-content">
        <span class="hero-badge">🔬 Research Grade Quality</span>
        <h1 class="hero-title">Your Headline Here</h1>
        <p class="hero-subtitle">Your description here</p>
        <div class="hero-ctas">
            <a href="#products" class="btn btn-primary">Button Text</a>
            <a href="#about" class="btn btn-secondary">Button Text</a>
        </div>
    </div>
</section>
```

---

## Image Guidelines

### Product Images
- **Format:** JPG or PNG
- **Recommended Size:** 800x800px minimum
- **File Size:** Under 500KB
- **Naming:** Use descriptive names (e.g., `tirzepatide.jpg`)

### Image Optimization
1. Compress images before uploading
2. Use WebP format when possible
3. Lazy loading is implemented (add `loading="lazy"`)

### Adding New Images
1. Place in `assets/` folder
2. Update `src` in HTML
3. Update `alt` text for accessibility

---

## SEO Guidelines

### Meta Tags
Each page should have unique meta tags:
```html
<meta name="description" content="Your unique description">
<title>Page Title | PurePeptides</title>
```

### Image Alt Text
Always include descriptive alt text:
```html
<img src="product.jpg" alt="Tirzepatide 5mg vial for research">
```

### Heading Structure
Use proper heading hierarchy:
- H1: Page title (only one per page)
- H2: Section titles
- H3: Card/subsection titles

### Internal Linking
- Link to products from multiple pages
- Use descriptive anchor text
- Keep navigation consistent

---

## Deployment

### Option 1: Netlify (Recommended - Free)
1. Create Netlify account
2. Drag and drop the project folder
3. Your site is live!

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project folder
3. Follow prompts

### Option 3: GitHub Pages
1. Create GitHub repository
2. Push code
3. Go to Settings > Pages
4. Select main branch

### Custom Domain
1. Purchase domain (Namecheap, GoDaddy)
2. Add CNAME record pointing to your host
3. Update DNS settings

---

## WordPress Migration (If Chosen)

### Installation
1. Download WordPress from wordpress.org
2. Install on your hosting (cPanel or managed)
3. Install WooCommerce plugin

### Theme Setup
1. Install a compatible e-commerce theme
2. Import demo content
3. Customize colors/logo

### Product Import
1. Use WooCommerce CSV import
2. Map fields: name, price, description, image
3. Bulk upload all products

### Recommended Plugins
- Yoast SEO - SEO optimization
- WooCommerce - E-commerce
- WP Super Cache - Performance
- Sucuri - Security

---

## Support Contacts

### For Technical Issues
- Web Developer: [Your contact info]

### For Platform Issues
- WordPress: wordpress.org/support
- Shopify: shopify.com/help
- Netlify: netlify.com/support

---

## Checklist for Updates

Before publishing changes:
- [ ] Tested on mobile devices
- [ ] All images have alt text
- [ ] Prices are correct
- [ ] Links work properly
- [ ] No console errors
- [ ] Page loads under 3 seconds

---

*Last Updated: March 2026*
*Version: 1.0*
