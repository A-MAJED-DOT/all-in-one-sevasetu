# All-in-One SevaSetu

**One Platform. All Essential Services.**

A responsive, user-friendly online services directory that helps people discover useful Government, Education, Employment, Banking, Healthcare, Digital and Agriculture websites across India.

## About the Project

All-in-One SevaSetu is an independent platform designed to make it easier for users to find important online services in one place.

Users can browse service categories, search for specific services, filter providers by ownership type and visit the official provider websites directly.

SevaSetu is a directory and information platform. It does not process applications or provide government services itself.

## Features

- Responsive design for desktop, tablet and mobile.
- Search services by name, description and keywords.
- English, Hindi and Marathi keyword support.
- Browse services by category.
- Filter by Government, Public Sector and Private providers.
- Sort services alphabetically (A–Z and Z–A).
- Load More functionality for service listings.
- Popular search shortcuts.
- State government portal directory.
- Mobile-friendly navigation menu.
- Active filter indicators and Clear Filters option.
- Keyboard shortcut (`/`) to focus the directory search.
- Back-to-top button.
- Secure external links using HTTP/HTTPS validation and `noopener noreferrer`.

## Technology Stack

- **HTML5** – Website structure.
- **CSS3** – Styling, layout and responsive design.
- **Vanilla JavaScript** – Search, filters, sorting and interactive features.
- **Lucide Icons** – Interface and service icons.
- **Google Fonts** – DM Sans and Manrope typography.

### Project Architecture

This project uses only frontend technologies.

- No database.
- No JSON data files.
- No backend services.
- No admin panel.
- No React or Next.js.
- No separate data-management system.

Service information is maintained directly in the JavaScript `SERVICES` array.

## Project Structure

```text
all-in-one-sevasetu/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── assets/
    └── images/
```

## Run Locally

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the `all-in-one-sevasetu` project folder in VS Code.
3. Install the **Live Server** extension.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.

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

**Important:** Use the correct category and provider ownership type. For example, public sector banks should be labelled `Public Sector`, not `Private`.

Before adding a listing, check that its website is genuine, its URL is correct and its description is accurate.

The long-term project goal is to expand the directory to 1,000 useful listings. This is a future target, not a claim that 1,000 websites have already been verified.

## Publish with GitHub Pages

SevaSetu can be hosted free using GitHub Pages.

1. Create an account at [GitHub](https://github.com/).
2. Create a new repository named `all-in-one-sevasetu`.
3. Set the repository visibility to **Public**.
4. Upload the project files and folders directly into the repository root.
5. Make sure `index.html`, `css/`, `js/` and `assets/` are at the repository root.
6. Open the repository's **Settings**.
7. Select **Pages** from the sidebar.
8. Under **Build and deployment**, select **Deploy from a branch**.
9. Choose branch `main` and folder `/ (root)`.
10. Click **Save**.

After GitHub Pages finishes publishing, GitHub will provide your website URL in the Pages settings.

## Important Disclaimer

All-in-One SevaSetu is an independent information and website directory.

It is **not an official government website** and is **not affiliated with, endorsed by or operated by any government department or authority**.

All external websites belong to their respective organisations and providers.

Users should always verify application procedures, eligibility requirements, fees, deadlines, documents and other information on the official provider website before taking action.

SevaSetu does not guarantee the availability, accuracy or continued operation of external websites.

## Project Goal

The goal of All-in-One SevaSetu is to create a simple and accessible platform where users can discover important online services across India without having to search multiple websites individually.

**One Platform. All Essential Services.**

---

*Built with HTML5, CSS3 and Vanilla JavaScript.*