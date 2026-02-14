# Tech Insights Newsletter Landing Page

A modern, responsive landing page for a fictional tech newsletter called **Tech Insights**. Built with semantic HTML, custom CSS, and vanilla JavaScript. It features a clean design, interactive form submission via Formspree, and smooth scroll animations.

[Live Demo](https://tech-insights-newsletter.netlify.app/)

## Features

- **Fully Responsive** – Works on mobile, tablet, and desktop
- **Accessible** – Semantic HTML, ARIA labels, and keyboard navigation support
- **Interactive Form** – Submits to Formspree with success/error feedback
- **Newsletter Mockup** – Visual preview of content

## Technologies Used

- **HTML5** – Semantic markup
- **CSS3** – Custom properties (variables), Flexbox, Grid, animations
- **JavaScript** – DOM manipulation, Fetch API, Intersection Observer
- **Formspree** – Form submission handling (no backend required)

## Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Zahir-R/tech-insights.git
   ```
2. Navigate into the project folder:
   ```bash
   cd tech-insights
   ```
3. Open `index.html` in your browser.


## Project Structure

```
tech-insights/
├── index.html          # Main HTML file
├── styles.css          # All styles
├── script.js           # JavaScript functionality
├── newspaper-solid-full.svg  # Favicon
└── README.md
```

## Customization

- **Change the newsletter name** – Edit the `.logo` span and footer text.
- **Update Formspree endpoint** – Replace the `action` URL in the `<form>` tag with your own Formspree form ID.
- **Modify colors** – Adjust CSS custom properties in the `:root` block.
- **Add real content** – Replace placeholder text in the mockup and benefits sections.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [Formspree](https://formspree.io/) for simple form handling
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) for typography