# Aasha Roots: reusable NGO website demo (SuPav Solutions)
## Run
Open `index.html`, or run `python3 -m http.server` and visit http://localhost:8000. To host, upload the folder to Netlify, GitHub Pages or any web server. No build step.
## Technologies
HTML5, CSS (variables, Grid, Flexbox, light/night switch, CSS animations), plain JavaScript (hash routing, form validation, localStorage), Google Fonts, Unsplash photos.
## Rebrand for a client
- Name and logo: `index.html`, footer text in `app.js`, `.logo i` in `styles.css`
- Colours: variables at the top of `styles.css` (footer and stats colours are set on their rules)
- Content and photos: `P`, `pages`, `events`, `news` in `app.js`
## Before real use
Forms store entries only in the visitor's browser. Donations are simulated. Add a backend, payment gateway, legal review, and the client's own licensed photos.
