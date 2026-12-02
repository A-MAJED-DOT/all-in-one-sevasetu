# All-in-One SevaSetu

**One Platform. All Essential Services.**

A responsive, user-friendly online services directory that helps people across India discover useful Government, Education, Employment, Banking, Healthcare, Digital and Agriculture websites in one place.

**Live Website:** https://a-majed-dot.github.io/all-in-one-sevasetu/

**GitHub Repository:** https://github.com/A-MAJED-DOT/all-in-one-sevasetu

---

## About the Project

All-in-One SevaSetu is an independent online services discovery platform designed to make it easier for people across India to find important digital services.

The platform brings together **230 service listings** from different categories and allows users to search, browse, filter, sort and access external provider websites directly.

SevaSetu is an information and discovery platform. It does not process applications or provide government services itself.

## Project Objectives

- Bring useful Indian online services together in one directory.
- Make important digital services easier to discover.
- Provide a simple and accessible browsing experience.
- Help users find relevant official and trusted provider websites.
- Support convenient access across desktop, tablet and mobile devices.

## Project Highlights

- **230 service listings** across seven categories.
- Responsive desktop, tablet and mobile interface.
- Fast search, filtering and sorting.
- Government, Public Sector and Private provider filters.
- State government portal directory.
- Free static website hosting through GitHub Pages.
- No database or backend dependency.
- SEO-friendly website structure.
- Optimized PageSpeed scores in the latest recorded test.

## Features

- Responsive design for desktop, tablet and mobile.
- Search services by name, description and keywords.
- English, Hindi and Marathi keyword support.
- Browse services through seven categories.
- Filter providers by Government, Public Sector and Private.
- Sort services using Recommended / Popular, A–Z and Z–A.
- Load More functionality for service listings.
- Popular search shortcuts.
- State government portal directory with search.
- Mobile-friendly navigation menu.
- Active filter indicators and Clear Filters option.
- Keyboard shortcut (`/`) to focus directory search.
- Back-to-top button.
- External link validation for HTTP and HTTPS URLs.
- Secure external links using `noopener noreferrer`.
- Locally hosted Lucide icons.
- SEO-friendly metadata, sitemap and robots.txt.

## Service Categories

The directory includes seven categories:

1. Government
2. Education
3. Jobs
4. Banking
5. Healthcare
6. Digital
7. Agriculture

## Provider Types

Services are classified into three provider types:

- **Government:** Services operated by government departments and authorities.
- **Public Sector:** Services provided by public sector organisations and institutions.
- **Private:** Services provided by private organisations.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| Vanilla JavaScript | Search, filtering, sorting and interactions |
| Lucide Icons | Interface icons |
| Google Fonts | DM Sans and Manrope typography |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Pages | Static website hosting |

## Project Architecture

SevaSetu is built using frontend technologies only.

The project does not require:

- A database.
- JSON data files.
- Backend services.
- An admin panel.
- React or Next.js.
- A separate data-management system.

All service information is maintained directly inside the JavaScript `SERVICES` array in `js/script.js`.

This architecture keeps the project lightweight, straightforward and easy to maintain.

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

## Run the Project Locally

To run SevaSetu on your computer:

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the `all-in-one-sevasetu` project folder in VS Code.
3. Install the **Live Server** extension.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.

The website will open in your default browser.

You can also open `index.html` directly in a modern web browser.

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
- Add relevant search keywords.
- Assign the correct category and provider type.
- Check for duplicate listings.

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
4. Stage the intended website files.
5. Commit and push the changes.

Example commands:

```bash
git add index.html README.md robots.txt sitemap.xml favicon.svg css/style.css js/script.js js/lucide.min.js

git commit -m "Update SevaSetu website"

git push origin main
```

Add any other intentionally modified website assets to the staging command when needed. Avoid committing downloaded packages, archives or unnecessary files.

GitHub Pages automatically publishes updates from the configured `main` branch and root directory.

## SEO and Search Engine Setup

The project includes basic search engine optimization:

- SEO-friendly page title and description.
- Canonical URL.
- Open Graph metadata.
- Google Search Console verification.
- `robots.txt` for crawler instructions.
- `sitemap.xml` for search engine discovery.
- Responsive, mobile-friendly layout.

**Google Search Console:**  
https://search.google.com/search-console

## Testing and Quality Assurance

The website has successfully passed local functional testing and live deployment verification.

The following areas were tested:

1. Homepage design and service directory.
2. Search functionality.
3. Seven category filters.
4. Four provider filter options.
5. Three sorting options.
6. Load More functionality.
7. Active Filter Chips and Clear Filters.
8. State Portals search and links.
9. Mobile navigation.
10. Back-to-top functionality.
11. External service links.
12. Mobile responsiveness.

**Additional checks:**

- Browser Console: No errors observed during the final test.
- Live deployment: Verified successfully.
- Live service count: 230.

## Performance Results

Latest recorded Mobile PageSpeed Insights results:

| Metric | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

These are recorded test results. Scores may vary depending on testing conditions, network and browser environment.

## Important Disclaimer

All-in-One SevaSetu is an independent information and website directory.

It is **not an official government website** and is **not affiliated with, endorsed by or operated by any government department or authority**.

All external websites belong to their respective organisations and providers.

Users should always verify application procedures, eligibility requirements, fees, deadlines, required documents and other information on the official provider website before taking action.

SevaSetu does not guarantee the availability, accuracy or continued operation of external websites.

## Future Scope

Potential future improvements include:

- Adding more verified and useful services.
- Improving service descriptions and search keywords.
- Expanding state-wise portal information.
- Improving accessibility and user experience.
- Keeping external service links updated.
- Adding more helpful guides and informational resources.

These improvements will be considered in future development phases.

## Project Goal

The goal of All-in-One SevaSetu is to provide a simple and accessible platform where people can discover important online services across India without having to search multiple websites individually.

The project focuses on accessibility, usability, reliability and easy navigation.

---

**All-in-One SevaSetu**  
*One Platform. All Essential Services.*

Built with HTML5, CSS3 and Vanilla JavaScript.