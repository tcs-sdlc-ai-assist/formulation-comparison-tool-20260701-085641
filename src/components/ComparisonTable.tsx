import React from 'react';
import { FormulationOption, FormulationCriteria } from '../types/formulationTypes';
import PlaceholderIndicator from './PlaceholderIndicator';
import styles from '../styles/App.module.scss';

interface ComparisonTableProps {
  options: FormulationOption[];
  onEdit: (index: number) => void;
  onRemove: (index: number) => void;
}

/**
 * List of criteria for comparison (must match FormulationCriteria keys).
 * Extend as needed for your domain.
 */
const CRITERIA: Array<keyof FormulationCriteria> = [
  'name',
  'description',
  'ingredientA',
  'ingredientB',
  'ingredientC',
];

/**
 * Human-readable labels for criteria.
 */
const CRITERIA_LABELS: Record<keyof FormulationCriteria, string> = {
  name: 'Formulation Name',
  description: 'Description',
  ingredientA: 'Ingredient A (%)',
  ingredientB: 'Ingredient B (%)',
  ingredientC: 'Ingredient C (%)',
};

/**
 * Checks if a value is considered a placeholder (empty or undefined).
 */
const isPlaceholder = (value: unknown): boolean =>
  value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

/**
 * Renders the side-by-side comparison table for all formulation options.
 * Highlights placeholder values and supports keyboard navigation.
 */
const ComparisonTable: React.FC<ComparisonTableProps> = ({
  options,
  onEdit,
  onRemove,
}) => {
  // Keyboard accessibility: handle edit/remove via keyboard
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    action: () => void
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className={styles.comparisonTableWrapper} tabIndex={0} aria-label="Formulation Comparison Table">
      <table className={styles.comparisonTable}>
        <thead>
          <tr>
            <th scope="col" className={styles.criteriaHeader}>
              Criteria
            </th>
            {options.map((option, idx) => (
              <th
                key={option.id}
                scope="col"
                className={styles.optionHeader}
                tabIndex={0}
                aria-label={`Formulation option ${idx + 1}: ${option.name || 'Unnamed'}`}
              >
                <div className={styles.optionHeaderContent}>
                  <span className={styles.optionTitle}>
                    {option.name || <PlaceholderIndicator />}
                  </span>
                  <div className={styles.optionActions}>
                    <button
                      type="button"
                      className={styles.editBtn}
                      aria-label={`Edit formulation option ${idx + 1}`}
                      tabIndex={0}
                      onClick={() => onEdit(idx)}
                      onKeyDown={(e) => handleKeyDown(e, () => onEdit(idx))}
                    >
                      ✎
                    </button>
                    <button
                      type="button"
                      className={styles.removeBtn}
                      aria-label={`Remove formulation option ${idx + 1}`}
                      tabIndex={0}
                      onClick={() => onRemove(idx)}
                      onKeyDown={(e) => handleKeyDown(e, () => onRemove(idx))}
                    >
                      ×
                    </button>
                  </div>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CRITERIA.map((criterion) => (
            <tr key={criterion}>
              <th scope="row" className={styles.criteriaCell}>
                {CRITERIA_LABELS[criterion]}
              </th>
              {options.map((option, idx) => {
                const value = option[criterion];
                return (
                  <td
                    key={option.id}
                    className={
                      isPlaceholder(value)
                        ? styles.placeholderCell
                        : styles.valueCell
                    }
                    tabIndex={0}
                    aria-label={
                      isPlaceholder(value)
                        ? `${CRITERIA_LABELS[criterion]}: placeholder`
                        : `${CRITERIA_LABELS[criterion]}: ${value}`
                    }
                  >
                    {isPlaceholder(value) ? (
                      <PlaceholderIndicator />
                    ) : (
                      value
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {options.length === 0 && (
        <div className={styles.emptyState} role="status" aria-live="polite">
          No formulation options added yet. Click "Add Formulation Option" to begin.
        </div>
      )}
    </div>
  );
};

export default ComparisonTable;