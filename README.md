# LabelLens India

LabelLens India is a beginner-friendly packaged-food label decoder MVP.

Tagline: "Understand what is really inside your packaged food."

## Project Overview

LabelLens India helps users understand nutrition labels and ingredient lists in simple language. This first-phase MVP demonstrates image preview, manual nutrition entry, full-packet nutrition calculations, ingredient decoding, possible allergen alerts and demo product comparison.

The project is intentionally built with only HTML5, CSS3 and vanilla JavaScript. It does not use React, Node.js, npm, a backend, a database, paid APIs or external AI APIs.

## Problem Statement

Packaged-food labels can be difficult to understand because:

- Nutrition values are often shown per serving instead of for the full packet.
- Ingredient names can be technical or unfamiliar.
- Possible allergens may be hidden inside long ingredient lists.
- Consumers may need a quick way to compare two products.

## Current MVP Features

- Upload a JPG, JPEG or PNG nutrition-label image and preview it.
- Clear prototype message that OCR is not implemented yet.
- Manual entry for product name, brand, serving size, servings and nutrition values.
- Ingredient list textarea.
- Dietary preference checkboxes.
- Instant nutrition analysis dashboard.
- Per-serving nutrition cards.
- Full-packet calculations using: per serving value x number of servings.
- Prototype nutrition observations for sugar, sodium, saturated fat, protein and fibre.
- Transparent LabelLens Overview Score out of 100.
- Ingredient keyword decoder with plain-language explanations.
- Possible allergen detection using keyword matching.
- Preference conflict messages.
- Three ready-made demo products.
- Side-by-side comparison of two demo products. 
- Mobile navigation and responsive layout.
- Latest analysis saved and restored using browser localStorage.

## Technology Used

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome CDN for small interface icons
- Browser localStorage for device-local saved analysis

## Folder Structure

```text
LabelLens-India/
|
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Using VS Code Live Server

1. Open the `LabelLens-India` folder in VS Code.
2. Install the Live Server extension if it is not already installed.
3. Right-click `index.html`.
4. Select `Open with Live Server`.
5. The project will open in your browser.

You can also open `index.html` directly in a browser, but Live Server is recommended for a smoother development preview.

## Current Limitations

- OCR-based automatic label reading is not implemented in this MVP.
- Ingredient detection uses simple keyword matching, not AI.
- Allergen detection is based on prototype keywords only.
- Nutrition indicators are educational demo rules, not medical conclusions.
- Demo products are sample data created only to demonstrate the project.
- No backend, database, account system or cloud sync is included.

## Future Scope

Upcoming phases may include:

- OCR-based automatic label extraction
- Barcode scanning
- Indian packaged-food database
- Hindi and Punjabi explanations
- User accounts and scan history
- Personalized dietary preferences
- Packet-label and online-database verification
- Mobile application

These features are future plans and are not currently implemented.

## Educational Disclaimer

LabelLens India is an educational prototype designed to make packaged-food labels easier to understand.

It is not medical advice, not a legal food-safety certification tool and not a substitute for qualified professional guidance. Users should always verify information using the original package. People with allergies or health conditions should consult qualified professionals.
