# Peptide Brand Website Specification

## Project Overview
- **Project Name**: PurePeptides - Premium Research Peptides
- **Type**: E-commerce Website (WordPress/WooCommerce ready)
- **Core Functionality**: Conversion-focused storefront showcasing premium research peptides with seamless shopping experience
- **Target Users**: Researchers, healthcare professionals, clinics, and individuals seeking high-quality peptide products

---

## UI/UX Specification

### Layout Structure

**Header (Fixed)**
- Logo (left): "PurePeptides" wordmark
- Navigation (center): Home | Products | About | Contact
- Cart icon with item count (right)
- Height: 70px desktop, 60px mobile

**Hero Section**
- Full-width split layout
- Left: Value proposition + CTA buttons
- Right: Featured product carousel
- Height: 90vh desktop, auto mobile

**Featured Products Section**
- 4-column grid (desktop), 2-column (tablet), 1-column (mobile)
- Product cards with hover effects
- "View All Products" CTA

**Testimonials Section**
- 3-column carousel
- Customer photos, quotes, ratings

**Newsletter Section**
- Centered opt-in with email field
- Trust badges below

**Footer**
- 4-column layout: Company | Products | Support | Legal
- Social links, copyright

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

### Visual Design

**Color Palette**
- Primary: `#0D1B2A` (Deep Navy - trust, professionalism)
- Secondary: `#1B3A4B` (Steel Blue)
- Accent: `#00D4AA` (Vibrant Teal - energy, health)
- Background: `#FAFBFC` (Off-white)
- Card Background: `#FFFFFF`
- Text Primary: `#1A1A2E`
- Text Secondary: `#6B7280`
- Success: `#10B981`
- Error: `#EF4444`

**Typography**
- Headings: "Outfit" (Google Fonts) - Modern, geometric, distinctive
- Body: "DM Sans" (Google Fonts) - Clean, readable
- H1: 56px/64px desktop, 36px/44px mobile
- H2: 40px/48px desktop, 28px/36px mobile
- H3: 24px/32px
- Body: 16px/24px
- Small: 14px/20px

**Spacing System**
- Base unit: 8px
- Section padding: 80px vertical desktop, 48px mobile
- Card padding: 24px
- Gap between cards: 24px

**Visual Effects**
- Card shadows: `0 4px 24px rgba(13, 27, 42, 0.08)`
- Hover shadow: `0 12px 40px rgba(13, 27, 42, 0.15)`
- Border radius: 16px (cards), 8px (buttons), 50% (avatars)
- Transitions: 0.3s cubic-bezier(0.4, 0, 0.2, 1)

### Components

**Product Card**
- Product image (aspect ratio 1:1)
- Category tag (small, accent color)
- Product name (H3)
- Price
- "Add to Cart" button
- Hover: slight lift, shadow increase, image scale

**Buttons**
- Primary: Accent background, white text, full rounded
- Secondary: Transparent, accent border, accent text
- States: hover (brightness 110%), active (scale 0.98), disabled (opacity 0.5)

**Testimonial Card**
- Quote icon
- Customer photo (64px circle)
- Quote text
- Customer name, title
- Star rating

**Form Inputs**
- Height: 52px
- Border: 1px solid #E5E7EB
- Focus: accent border, subtle shadow
- Placeholder: secondary text color

---

## Functionality Specification

### Core Features

1. **Product Carousel (Hero)**
   - Auto-advances every 5 seconds
   - Manual navigation dots
   - Smooth fade transitions
   - Pause on hover

2. **Product Grid**
   - Filter by category (future)
   - Quick view on hover
   - Add to cart without leaving page

3. **Shopping Cart**
   - Slide-out drawer
   - Item quantity adjustment
   - Remove items
   - Subtotal calculation
   - Checkout button

4. **Testimonial Carousel**
   - Auto-rotate every 6 seconds
   - Manual navigation arrows
   - Pause on hover

5. **Newsletter Opt-in**
   - Email validation
   - Success/error states
   - Thank you message

### User Interactions
- Smooth scroll to sections
- Staggered fade-in animations on scroll
- Button hover effects
- Card hover lift effects
- Mobile menu hamburger toggle

---

## Page Structure

### Homepage (index.html)
- Header
- Hero with product carousel
- Featured Products grid
- Why Choose Us section
- Testimonials carousel
- Newsletter signup
- Footer

### Products Page (products.html)
- Header
- Page title
- Product grid (all 8 products)
- Footer

### Product Detail Template
- Large product image
- Product info, price, quantity, add to cart
- Description tabs
- Related products

---

## Acceptance Criteria

### Visual Checkpoints
- [ ] Header is fixed and visible on scroll
- [ ] Hero section displays product carousel correctly
- [ ] Product cards show images, names, prices clearly
- [ ] Hover effects work on all interactive elements
- [ ] Testimonial carousel auto-rotates
- [ ] Newsletter form validates email
- [ ] All sections have proper spacing
- [ ] Mobile menu works on small screens

### Functional Checkpoints
- [ ] Product carousel navigation works
- [ ] Add to cart updates cart count
- [ ] Cart drawer opens/closes
- [ ] Testimonial carousel navigation works
- [ ] Newsletter form shows success message
- [ ] All links navigate correctly
- [ ] Page is responsive at all breakpoints

### Technical Checkpoints
- [ ] Clean, semantic HTML
- [ ] CSS uses variables for colors
- [ ] No console errors
- [ ] Images are optimized
- [ ] Fonts load correctly

---

## Platform Recommendation

**Recommended Platform**: WordPress + WooCommerce

**Reasons**:
1. Full ownership and control
2. No transaction fees (only payment processor fees)
3. Extensive plugin ecosystem for SEO, security, caching
4. Easy product management dashboard
5. Great for supplements/health products
6. Professional themes available
7. Can be self-hosted

**Alternative**: Shopify (simpler but transaction fees apply)

---

## Asset Requirements

**Product Images** (provided):
- 5-amino-1 Medium.png
- HCG 5000iu Medium.png
- mots-c.png
- Oxytocin 2mg Medium.png
- semax.png
- ss-31.png
- TB-500.jpg
- tirzepatide.jpg

**Placeholder Assets Needed**:
- Logo (will be created as SVG)
- Hero background (gradient)
- Testimonial photos (will use placeholder)
