# Passport Panda — Responsive Travel Website

A responsive four-page travel agency website created for the WeIntern Full Stack Development Week 2 Task 1.

## Pages
- `index.html` — Home page with travel hero, featured destinations, benefits and call to action.
- `about.html` — Company story, values and team introduction.
- `services.html` — Travel planning and assistance service cards.
- `contact.html` — Contact details and client-side validated enquiry form.

## Tech stack
- HTML5 semantic page structure
- CSS3 (Flexbox, Grid, responsive media queries)
- Vanilla JavaScript ES6+
- Font Awesome icons
- Google Fonts (Manrope and DM Sans)

## Run locally
1. Extract the project folder.
2. Open `index.html` in a browser, or open the folder in VS Code and use the Live Server extension.
3. Use the navigation to visit all four pages.

No build tools or package installation are required.

## Contact form note
The form validates name, email and message fields in the browser. It is a front-end demonstration and does not transmit or store submissions. A backend or form service would be required for real enquiries.

## External assets
The website loads destination photography from Unsplash, fonts from Google Fonts and icons from Font Awesome's CDN. An internet connection is needed for these external assets. Replace the demo contact details and social links before presenting this as a real business website.

## Responsive testing
Suggested Chrome DevTools viewport checks:
- Mobile: 375 × 812 and 430 × 932
- Tablet: 768 × 1024
- Desktop: 1366 × 768 and 1440 × 900

## Design decisions
- Teal communicates exploration and trust; warm ivory keeps the layouts calm; sunset orange adds travel-inspired energy.
- Manrope is used for display headings and DM Sans for readable body copy.
- Reusable header, navigation, footer, buttons and spacing patterns maintain consistency across pages.
- CSS Grid and Flexbox adapt the layouts at tablet and mobile breakpoints.
- Semantic landmarks, form labels, visible validation feedback, accessible menu state and reduced-motion support improve usability.

## Project structure
```text
passport-panda/
├── index.html
├── about.html
├── services.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```
