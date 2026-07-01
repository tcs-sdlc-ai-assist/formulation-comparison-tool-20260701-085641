# Formulation Comparison Tool

A web-based tool enabling formulation scientists to select, enter, and compare up to five formulation options side-by-side, supporting immediate editing, accessibility, and secure, non-persistent data entry.

---

## Features

- **Side-by-side Comparison:** Add and compare up to 5 formulation options at once.
- **Immediate Editing:** Edit any option and see updates reflected in real time.
- **Accessible UI:** Full keyboard navigation, readable contrast, ARIA attributes, and semantic HTML.
- **Secure Input:** All user input is sanitized to prevent XSS/injection attacks.
- **No Data Persistence:** All data is session-only and cleared on page refresh or session end.
- **Clear Placeholders:** Placeholder values are visually indicated in the UI.
- **Validation:** Required fields must be completed before saving.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/)
- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) (for containerized development)

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/your-org/formulation-comparison-tool.git
   cd formulation-comparison-tool
   ```

2. **Install dependencies:**
   ```sh
   yarn install
   # or
   npm install
   ```

3. **Start the development server:**
   ```sh
   yarn dev
   # or
   npm run dev
   ```

4. **Open in your browser:**
   ```
   http://localhost:5173
   ```
   (Port may vary depending on your setup.)

---

## Usage

- Click **"Add Formulation Option"** to enter a new formulation.
- Fill in the required fields (marked with *) and any optional fields.
- Compare up to 5 options side-by-side.
- Edit or remove options using the action buttons in the comparison table.
- All changes are reflected immediately.
- Data is **not persisted** and will be cleared on page refresh or session end.

---

## Accessibility & Security

- **Keyboard Navigation:** All actions are accessible via keyboard (Tab, Enter, Space, Esc).
- **Readable Contrast:** Colors and fonts are chosen for high readability.
- **Screen Readers:** ARIA attributes and semantic HTML ensure compatibility.
- **Input Sanitization:** All user input is sanitized at entry to prevent XSS and injection attacks.

---

## Development

### Scripts

- `yarn dev` / `npm run dev` — Start development server
- `yarn build` / `npm run build` — Build for production
- `yarn test` / `npm run test` — Run tests
- `yarn lint` / `npm run lint` — Lint code
- `yarn storybook` / `npm run storybook` — Run Storybook for UI components

### Docker

- **Build and run with Docker Compose:**
  ```sh
  make up
  ```
- **Stop containers:**
  ```sh
  make down
  ```
- **Clean environment:**
  ```sh
  make clean
  ```

---

## Project Structure

```
src/
  components/
    FormulationComparison.tsx
    FormulationOptionForm.tsx
    ComparisonTable.tsx
    PlaceholderIndicator.tsx
    __tests__/
      FormulationComparison.test.tsx
  hooks/
    useFormulationOptions.ts
  types/
    formulationTypes.ts
  utils/
    sanitizeInput.ts
  styles/
    App.module.scss
  App.tsx
```

---

## Known Limitations

- **No Persistent Storage:** All data is kept in memory and cleared on refresh or session end.
- **No Backend:** This is a frontend-only tool; integration with backend services is not included.
- **Criteria Fields:** The criteria for comparison are hardcoded; to add or change criteria, edit the `formulationTypes.ts` and related components.
- **Browser Support:** Modern browsers only (Edge, Chrome, Firefox, Safari).

---

## License

MIT License

---

## Contact

For issues, suggestions, or contributions, please open an issue or pull request on the repository.

---