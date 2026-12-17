
# HOME TIFFIN – Project Instructions

## 1. Project Overview

HOME TIFFIN is a frontend-only homemade food and tiffin marketplace prototype.

The application allows users to:
- Browse home kitchens.
- Search and filter kitchens.
- Explore food items and menus.
- View kitchen and food details.
- Use demo login and signup screens.
- Manage a demo profile and delivery addresses.
- Apply as a home chef.
- Explore a mock admin dashboard.

This is a static frontend demonstration, not a production marketplace.

## 2. Technology Stack

Use only:
- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage
- Google Fonts CDN

Do not introduce:
- React
- Next.js
- Vue
- Angular
- TypeScript
- Node.js backend
- Express
- MongoDB
- Firebase
- Build tools
- Package managers
- Unnecessary external dependencies

The application must remain runnable by opening index.html directly in a browser.

## 3. Project Structure

Important files:

- index.html: Homepage and landing page.
- kitchens.html: Kitchen listing and search.
- kitchen.html: Individual kitchen details.
- food.html: Individual food details.
- login.html: Demo login.
- signup.html: Demo registration.
- forgot-password.html: Password recovery UI.
- reset-password.html: Password reset UI.
- profile.html: Profile and address management.
- chef.html: Chef onboarding form.
- admin.html: Mock admin dashboard.
- style.css: Shared styling.
- script.js: Shared JavaScript logic.
- data.js: Sample application data.
- README.txt: Project documentation.

## 4. Architecture Rules

The application uses a multipage architecture.

Each HTML page declares its page identifier using:

<body data-page="page-name">

script.js reads this attribute and dispatches to the corresponding page handler.

Follow the existing architecture when implementing new features.

Do not convert the application into a single-page application.

Use the existing shared components and helpers wherever possible.

Important existing functions include:

- $(): DOM selection helper.
- escapeHtml(): HTML escaping.
- inr(): Indian Rupee formatting.
- toast(): Notification messages.
- onSubmit(): Form submission helper.
- km(): Approximate distance calculation.
- kitchenCard(): Kitchen card rendering.
- foodCard(): Food card rendering.

Inspect the existing implementation before changing these functions.

## 5. Design Guidelines

Maintain the existing HOME TIFFIN visual identity.

Design direction:
- Warm and welcoming.
- Modern Indian homemade food marketplace.
- Clean layouts.
- Rounded cards.
- Soft shadows.
- Consistent spacing.
- Attractive food imagery.
- Clear typography.
- Responsive layouts.

Use the existing CSS variables and reusable styles.

Avoid:
- Unnecessary redesigns.
- Inconsistent colors.
- Excessive gradients.
- Excessive animations.
- Oversized elements.
- Unnecessary UI complexity.

Before creating a new component, check whether a reusable component already exists.

## 6. Responsive Design

All pages must work on:

- Desktop
- Laptop
- Tablet
- Mobile

Use responsive CSS and flexible layouts.

Avoid horizontal overflow.

Check navigation, cards, forms, tables, and detail pages on smaller screens.

## 7. JavaScript Guidelines

Use vanilla JavaScript only.

Follow the existing coding style.

Requirements:
- Keep functions focused and reusable.
- Avoid unnecessary global variables.
- Use const and let appropriately.
- Validate user input.
- Escape user-provided content before inserting it into HTML.
- Avoid unsafe innerHTML usage with untrusted content.
- Handle missing DOM elements gracefully.
- Preserve existing query parameter behavior.

Do not break existing page handlers.

## 8. Data and Storage

data.js contains mock data:

- CATEGORIES
- KITCHENS
- FOODS
- REVIEWS
- CUSTOMERS
- ORDERS

Existing localStorage keys include:

- ht-area
- ht-profile
- ht-addresses

Do not rename existing storage keys without a clear reason.

The application currently uses mock data and browser storage.

Do not assume a real backend exists.

## 9. Demo Functionality

The following features are intentionally simulated:

- Authentication
- Cart operations
- Checkout
- Payments
- Order placement
- Chef applications
- Admin actions
- File uploads

Do not claim that these operations communicate with a server.

Preserve demo notifications where appropriate.

Only introduce real backend functionality if explicitly requested.

## 10. Admin Dashboard

The admin dashboard uses hash-based navigation:

- #overview
- #chefs
- #customers
- #food
- #orders

Preserve the existing navigation behavior.

Admin actions are currently session-only.

## 11. Development Workflow

Before modifying anything:

1. Inspect the relevant HTML page.
2. Inspect related CSS.
3. Inspect the relevant JavaScript handler.
4. Inspect data.js if data changes are required.
5. Understand existing reusable functions.
6. Make the smallest appropriate change.

After implementation:

1. Check for broken HTML.
2. Check for CSS conflicts.
3. Check JavaScript console errors.
4. Check mobile responsiveness.
5. Verify related navigation and links.
6. Verify that unrelated pages still work.

Do not modify unrelated files unnecessarily.

## 12. Important Restrictions

- Never introduce a framework without explicit approval.
- Never add a backend without explicit approval.
- Never remove existing features without permission.
- Never replace mock data with invented production integrations.
- Never break existing page URLs or query parameters.
- Never duplicate existing shared functionality unnecessarily.
- Never overwrite the entire stylesheet for a small UI change.

## 13. Implementation Philosophy

Prioritize:

1. Correct functionality.
2. Consistent user experience.
3. Maintainable code.
4. Responsive design.
5. Accessibility.
6. Performance.

Always preserve the existing HOME TIFFIN architecture unless the user explicitly requests an architectural change.
