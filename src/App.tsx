import React from 'react';
import FormulationComparison from './components/FormulationComparison';
import styles from './styles/App.module.scss';

/**
 * Main application entry point.
 * Renders the FormulationComparison feature component.
 */
const App: React.FC = () => {
  return (
    <div className={styles.appContainer} role="main" aria-label="Formulation Comparison Tool">
      <header className={styles.header}>
        <h1 className={styles.title}>Formulation Comparison Tool</h1>
        <p className={styles.subtitle}>
          Compare up to five formulation options side-by-side. All data is session-only and cleared on refresh.
        </p>
      </header>
      <main className={styles.mainContent}>
        <FormulationComparison />
      </main>
      <footer className={styles.footer}>
        <small>
          &copy; {new Date().getFullYear()} Formulation Comparison Tool. No data is stored or persisted.
        </small>
      </footer>
    </div>
  );
};

export default App;