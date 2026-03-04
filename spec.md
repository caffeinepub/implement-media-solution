# Implement Media Solution Pvt Ltd

## Current State
New project. No existing pages or backend logic.

## Requested Changes (Diff)

### Add
- Full multi-page corporate website with 5 pages: Home, About, Services, Portfolio, Contact
- Navigation bar with logo and links to all pages
- Home page: Hero section, Services preview, Why Choose Us, Client trust section, CTA banner
- About page: Company intro, Mission & Vision, Our Expertise, Why We're Different
- Services page: 6 service sections (Web Dev, Software, Media, Streaming, Surveillance, Digital Marketing), each with description, features, benefits, CTA
- Portfolio page: Placeholder project cards with category filter (Web / Software / Media / Surveillance)
- Contact page: Contact form (name, email, service type, message), phone numbers, email address
- Get a Quote form/modal accessible from CTA buttons
- AI-generated logo displayed in navbar and footer
- Smooth scroll, animated cards, glassmorphism UI elements
- Fully responsive (mobile, tablet, desktop)

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan

### Backend
- Store contact/quote form submissions (name, email, serviceType, message, timestamp)
- Query to retrieve all submissions (admin use)

### Frontend
- React Router for multi-page navigation (Home, About, Services, Portfolio, Contact)
- Dark navy + electric blue color scheme with glassmorphism cards
- Animated hero section with headline and CTA buttons
- Services grid with animated cards and icons
- Portfolio grid with category filter tabs
- Contact form with validation wired to backend
- Get a Quote modal triggered from CTA buttons across pages
- Navbar: logo + nav links + mobile hamburger menu
- Footer: logo, links, contact info
- Smooth scroll behavior throughout
- Responsive layout using Tailwind CSS

### Data / Content
- Contact details: inc.mohsin@gmail.com | +91 6301573320 / +91 7842315100
- 6 service categories with full feature lists
- ~12 placeholder portfolio cards across 4 categories
- Why Choose Us: 6 points with icons
