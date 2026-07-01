import React from 'react';
import styles from '../styles/App.module.scss';

/**
 * PlaceholderIndicator
 * Reusable component to visually indicate placeholder values in the UI.
 * Ensures accessible, consistent indication of missing/placeholder data.
 */
const PlaceholderIndicator: React.FC = () => (
  <span
    className={styles.placeholderIndicator}
    aria-label="No value entered"
    title="No value entered"
    tabIndex={-1}
    role="presentation"
  >
    <span className={styles.placeholderDash}>—</span>
    <span className={styles.srOnly}>No value entered</span>
  </span>
);

export default PlaceholderIndicator;