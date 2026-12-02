# All-in-One SevaSetu

**One Platform. All Essential Services.**

A responsive, user-friendly online services directory that helps people across India discover useful Government, Education, Employment, Banking, Healthcare, Digital and Agriculture websites in one place.

**Live Website:** https://a-majed-dot.github.io/all-in-one-sevasetu/

**GitHub Repository:** https://github.com/A-MAJED-DOT/all-in-one-sevasetu

---

## About the Project

All-in-One SevaSetu is an independent online services directory designed to make it easier for people to discover important digital services across India.

The platform brings together useful service links from different categories and allows users to search, browse, filter and access external provider websites directly.

SevaSetu is an information and discovery platform. It does not process applications or provide government services itself.

## Project Highlights

- **180 service listings** across multiple categories.
- Responsive desktop, tablet and mobile interface.
- Fast search and filtering experience.
- Free static website hosting through GitHub Pages.
- No database or backend dependency.
- Optimized PageSpeed scores.

## Features

- Responsive design for desktop, tablet and mobile.
- Search services by name, description and keywords.
- English, Hindi and Marathi keyword support.
- Browse services by category.
- Filter providers by Government, Public Sector and Private.
- Sort services alphabetically (A–Z and Z–A).
- Load More functionality for service listings.
- Popular search shortcuts.
- State government portal directory.
- Mobile-friendly navigation menu.
- Active filter indicators and Clear Filters option.
- Keyboard shortcut (`/`) to focus directory search.
- Back-to-top button.
- Secure external links with HTTP/HTTPS validation and `noopener noreferrer`.
- Locally hosted Lucide icons.
- SEO-friendly page metadata, sitemap and robots.txt.

## Categories

The directory includes the following categories:

1. Government
2. Education
3. Jobs
4. Banking
5. Healthcare
6. Digital
7. Agriculture

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| Vanilla JavaScript | Search, filtering, sorting and interactions |
| Lucide Icons | Interface icons |
| Google Fonts | DM Sans and Manrope typography |
| GitHub Pages | Static website hosting |
| Git & GitHub | Version control and source code hosting |

## Project Architecture

SevaSetu is built using frontend technologies only.

- No database.
- No JSON data files.
- No backend services.
- No admin panel.
- No React or Next.js.
- No separate data-management system.

All service information is maintained directly inside the JavaScript `SERVICES` array in `js/script.js`.

This keeps the project lightweight, simple and easy to maintain.

## Project Structure

```text
all-in-one-sevasetu/
│
├── index.html
├── README.md
├── robots.txt
├── sitemap.xml
├── favicon.svg
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   └── lucide.min.js
│
└── assets/
    └── images/
```

## Run Locally

To run SevaSetu on your computer:

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the `all-in-one-sevasetu` project folder in VS Code.
3. Install the **Live Server** extension.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.

The website will open in your default browser.

You can also open `index.html` directly in a modern browser.

## Add or Update Services

All service listings are maintained in:

`js/script.js`

Find the `SERVICES` array and add a new service object using this structure:

```javascript
{
    name: "Service Name",
    description: "A short explanation of the service.",
    category: "Government",
    type: "Government",
    url: "https://official-provider.example/",
    keywords: "service name related search terms"
}
```

### Available Categories

- Government
- Education
- Jobs
- Banking
- Healthcare
- Digital
- Agriculture

### Available Provider Types

- Government
- Public Sector
- Private

**Important:** Always use the correct provider ownership type. For example, public sector banks should be labelled `Public Sector`, not `Private`.

Before adding a service:

- Verify that the website belongs to the correct organisation.
- Check that the URL works.
- Ensure the description is accurate.
- Use relevant search keywords.
- Assign the correct category and provider type.

The current directory contains 180 service listings. Any future expansion should maintain the same verification and quality standards.

## Publish with GitHub Pages

SevaSetu is hosted using GitHub Pages.

**Repository:**  
https://github.com/A-MAJED-DOT/all-in-one-sevasetu

**Live Website:**  
https://a-majed-dot.github.io/all-in-one-sevasetu/

To publish future changes:

1. Open the project folder in VS Code.
2. Make the required changes.
3. Open the VS Code terminal.
4. Run the following commands:

```bash
git add .
git commit -m "Update SevaSetu website"
git push origin main
```

GitHub Pages automatically publishes the updated website from the configured `main` branch and root directory.

## SEO and Search Engine Setup

The project includes basic search engine optimization:

- SEO-friendly page title and description.
- Canonical URL.
- Open Graph metadata.
- Google Search Console verification.
- `robots.txt` for crawler instructions.
- `sitemap.xml` for search engine discovery.
- Responsive mobile-friendly layout.

Google Search Console:

https://search.google.com/search-console

## Performance and Quality

The website has been tested for its main functionality, including:

- Search and keyword matching.
- Category and provider filters.
- Alphabetical sorting.
- Load More functionality.
- Active filter indicators.
- External service links.
- Mobile navigation.
- Responsive layouts.
- Footer and back-to-top functionality.

Latest Mobile PageSpeed Insights results:

| Metric | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

These scores are test results and may vary depending on testing conditions.

## Important Disclaimer

All-in-One SevaSetu is an independent information and website directory.

It is **not an official government website** and is **not affiliated with, endorsed by or operated by any government department or authority**.

All external websites belong to their respective organisations and providers.

Users should always verify application procedures, eligibility requirements, fees, deadlines, required documents and other information on the official provider website before taking action.

SevaSetu does not guarantee the availability, accuracy or continued operation of external websites.

## Project Goal

The goal of All-in-One SevaSetu is to provide a simple and accessible platform where people can discover important online services across India without having to search multiple websites individually.

The project focuses on accessibility, usability, reliability and easy navigation.

---

**All-in-One SevaSetu**  
*One Platform. All Essential Services.*

Built with HTML5, CSS3 and Vanilla JavaScript.