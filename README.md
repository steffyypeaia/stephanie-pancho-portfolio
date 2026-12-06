# Stephanie P. Pancho | JSON-Driven Portfolio

**Author:** Stephanie P. Pancho  
**Course:** IT 110 – Final Project

## Description

A personal portfolio website built using HTML5, CSS3, JavaScript, and JSON. All portfolio content is stored in a static file named `data/portfolio.json`.

The website uses JavaScript's `fetch()` method to retrieve the JSON data and dynamically generate the page content. The `index.html` file provides the semantic structure, while `js/script.js` handles data loading and DOM rendering. This approach allows portfolio content to be updated directly through the JSON file without modifying the HTML structure or rendering functions.

## Links

- **GitHub Repository:** https://github.com/YOUR-GITHUB-USERNAME/pancho-stephanie-portfolio
- **Live Website:** https://YOUR-GITHUB-USERNAME.github.io/pancho-stephanie-portfolio/

## Technologies Used

- **HTML5** – Semantic website structure
- **CSS3** – Styling, Flexbox, Grid, media queries, and custom properties
- **JavaScript** – JSON fetching, asynchronous operations, DOM manipulation, and interactive features
- **JSON** – Static data source for portfolio content
- **Git and GitHub** – Version control and repository hosting
- **GitHub Pages** – Website deployment

**Fonts:** Figtree, Instrument Serif, and JetBrains Mono from Google Fonts, with system font fallbacks.

No JavaScript frameworks or CSS frameworks are used.

## Features

### Dynamic Content
- Fetches portfolio data using `fetch()`.
- Checks the response using `response.ok`.
- Parses JSON using `response.json()`.
- Uses `try/catch` for error handling.
- Displays a loading indicator while retrieving data.
- Shows a visible error message with a "Try Again" button if loading fails.
- Dynamically renders skills, education, projects, social links, hero content, about information, and contact details from JSON.

### Interactive Features
- Dark/light theme toggle with saved preference.
- Responsive mobile hamburger navigation menu.
- Dynamically generated project category filters.
- Live project search.
- Active navigation highlighting while scrolling.
- Back-to-top button.
- Copy-email button.
- Interactive "How a CNN Sees" convolution demonstration using Canvas.

### Accessibility and Responsive Design
- Skip navigation link.
- Visible keyboard focus styles.
- Descriptive alternative text for images.
- Reduced-motion support.
- Responsive layouts for desktop, tablet, and mobile devices.

## Folder Structure

```text
pancho-stephanie-portfolio/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.jpg
│   └── project images
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Data-Driven Test

The website supports adding new projects directly through `data/portfolio.json`.

To test this feature:

1. Open `data/portfolio.json`.
2. Add a new object to the `projects` array.
3. Include the required properties: `title`, `category`, `description`, `image`, `imageAlt`, `technologies`, and `link`.
4. Save the JSON file.
5. Refresh the website.

The new project should automatically appear on the Projects section. Its category and search functionality should also work without modifying the HTML or JavaScript rendering code. New project categories automatically receive their own filter buttons.

## Running Locally

Because browsers restrict fetching local JSON files through the `file://` protocol, run the project using a local development server.

Using Python:

```bash
python -m http.server
```

Then open the following address in your browser:

```text
http://localhost:8000
```

Make sure to run the command from the project's root folder.

## Screenshots

The following screenshots show the portfolio website on desktop and mobile devices.

| Desktop View | Mobile View |
|---|---|
| ![Desktop View](screenshots/desktop.png) | ![Mobile View](screenshots/mobile.png) |

## Credits

The portfolio's design, code, and illustrations were created for this project. Project images are original illustrations made for the website.