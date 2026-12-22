# Passport Panda --- Responsive Travel Website

A modern, responsive, multi-page travel agency website developed as
**WeIntern Full Stack Development --- Week 2, Task 1**.

> **Live Demo:**
> https://ajitesh16.github.io/weintern_responsive_company_website/

> **GitHub Repository:**
> https://github.com/ajitesh16/weintern_responsive_company_website

## Project Overview

Passport Panda is a fictional travel brand designed to help visitors
discover destinations and explore travel-planning services. The website
uses a clean visual identity, destination-focused imagery and responsive
layouts to provide a consistent experience across desktop, tablet and
mobile screens.

## Website Pages

  -----------------------------------------------------------------------
  Page                    File                    Description
  ----------------------- ----------------------- -----------------------
  Home                    `index.html`            Hero section,
                                                  destination highlights,
                                                  travel benefits and
                                                  calls to action

  About                   `about.html`            Brand story, values,
                                                  mission and team
                                                  introduction

  Services                `services.html`         Travel-related services
                                                  presented in a
                                                  responsive card layout

  Contact                 `contact.html`          Contact information and
                                                  a client-side validated
                                                  enquiry form
  -----------------------------------------------------------------------

## Features

-   Four linked pages with consistent navigation and branding.
-   Responsive navigation with a mobile hamburger menu.
-   Responsive layouts using CSS Flexbox, Grid and media queries.
-   Consistent footer and social links across the website.
-   Travel imagery and service icons.
-   Contact form with client-side validation for required fields and
    email format.
-   Semantic HTML structure and accessible form labels.
-   Responsive design for desktop, tablet and mobile viewports.

## Technology Stack

-   **HTML5** --- semantic structure and page content.
-   **CSS3** --- styling, Flexbox, Grid, transitions and responsive
    media queries.
-   **Vanilla JavaScript (ES6+)** --- mobile navigation and form
    interactions/validation.
-   **Font Awesome** --- interface and social icons.
-   **Google Fonts** --- typography.

No frontend framework, build tool or package installation is required.

## Project Structure

``` text
weintern_responsive_company_website/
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

## Run Locally

1.  Clone the repository:

    ``` bash
    git clone https://github.com/ajitesh16/weintern_responsive_company_website.git
    ```

2.  Open the project folder in Visual Studio Code.

3.  Open `index.html` in a browser, or use the **Live Server**
    extension.

4.  Navigate through Home, About, Services and Contact to test the
    pages.

There are no dependencies to install.

## Deployment

The website is hosted using **GitHub Pages**.

**Live URL:**\
https://ajitesh16.github.io/weintern_responsive_company_website/

To publish updates, push the latest changes to the repository's `main`
branch and confirm that GitHub Pages is configured to deploy from `main`
/ root.

## Design Decisions

-   **Colour palette:** Teal represents trust and exploration; warm
    ivory creates a calm, spacious background; sunset orange adds energy
    and travel-inspired emphasis.
-   **Typography:** Manrope is used for prominent headings and DM Sans
    for readable supporting text.
-   **Layout:** CSS Grid and Flexbox provide adaptable page sections,
    destination/service cards and content alignment.
-   **Consistency:** Shared navigation, footer, buttons, spacing and
    colour tokens create a unified experience across all four pages.
-   **Visual direction:** Destination photography supports the travel
    theme and gives the site an aspirational, editorial feel.
-   **Usability:** Clear navigation, visible calls to action, labelled
    form fields and mobile-friendly controls make the website easier to
    use.

## Contact Form --- Scope and Limitation

The contact form performs **client-side validation** in the browser. It
is a frontend demonstration and does not send, email or store enquiries.
A backend API or third-party form service would be needed to process
real submissions.

The website also uses external assets (such as remote photography,
Google Fonts and Font Awesome CDN). An internet connection is required
for those assets to load. Replace any sample contact information and
social destinations before using the site for a real business.

------------------------------------------------------------------------

*Developed as an internship assignment demonstrating multi-page website
development, responsive design, navigation and basic frontend form
validation.*
