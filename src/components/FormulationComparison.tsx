import React, { useState, useRef } from 'react';
import { FormulationOption, FormulationCriteria, FormulationOptionInput } from '../types/formulationTypes';
import useFormulationOptions from '../hooks/useFormulationOptions';
import FormulationOptionForm from './FormulationOptionForm';
import ComparisonTable from './ComparisonTable';
import styles from '../styles/App.module.scss';

/**
 * Core component managing the list of formulation options,
 * add/edit/remove logic, and the comparison view.
 */
const MAX_OPTIONS = 5;

const FormulationComparison: React.FC = () => {
  // State and logic managed by custom hook
  const {
    options,
    addOption,
    updateOption,
    removeOption,
    validateOption,
    canAddOption,
    error: optionsError,
    clearError,
  } = useFormulationOptions(MAX_OPTIONS);

  // State for add/edit modal
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [informativeMsg, setInformativeMsg] = useState<string | null>(null);

  // For accessibility: focus management
  const addButtonRef = useRef<HTMLButtonElement>(null);

  // Open form for adding or editing
  const handleAddClick = () => {
    if (!canAddOption) {
      setInformativeMsg('You can compare up to 5 formulation options only.');
      return;
    }
    setEditingIndex(null);
    setFormError(null);
    setIsFormOpen(true);
    setInformativeMsg(null);
  };

  const handleEditClick = (index: number) => {
    setEditingIndex(index);
    setFormError(null);
    setIsFormOpen(true);
    setInformativeMsg(null);
  };

  // Handle form save (add or edit)
  const handleFormSave = (input: FormulationOptionInput) => {
    // Validate input before saving
    const validation = validateOption(input);
    if (!validation.valid) {
      setFormError(validation.error || 'Please complete all required fields.');
      return;
    }
    if (editingIndex === null) {
      // Add new option
      try {
        addOption(input);
        setIsFormOpen(false);
        setFormError(null);
      } catch (err: any) {
        setFormError(err.message || 'Failed to add formulation option.');
      }
    } else {
      // Edit existing option
      try {
        updateOption(editingIndex, input);
        setIsFormOpen(false);
        setFormError(null);
      } catch (err: any) {
        setFormError(err.message || 'Failed to update formulation option.');
      }
    }
  };

  // Handle remove
  const handleRemove = (index: number) => {
    removeOption(index);
    setInformativeMsg(null);
    // Return focus to add button for accessibility
    addButtonRef.current?.focus();
  };

  // Close form modal
  const handleFormCancel = () => {
    setIsFormOpen(false);
    setFormError(null);
    setInformativeMsg(null);
    clearError();
    // Return focus to add button for accessibility
    addButtonRef.current?.focus();
  };

  // Dismiss informative message
  const handleDismissMsg = () => {
    setInformativeMsg(null);
  };

  // Dismiss form error
  const handleDismissFormError = () => {
    setFormError(null);
  };

  // Dismiss options error
  const handleDismissOptionsError = () => {
    clearError();
  };

  return (
    <section
      className={styles.comparisonSection}
      aria-label="Formulation Comparison"
      tabIndex={-1}
    >
      <div className={styles.actionsBar}>
        <button
          ref={addButtonRef}
          type="button"
          className={styles.addButton}
          onClick={handleAddClick}
          disabled={!canAddOption}
          aria-disabled={!canAddOption}
          aria-label="Add formulation option"
        >
          + Add Formulation Option
        </button>
        {informativeMsg && (
          <div
            className={styles.infoMsg}
            role="alert"
            aria-live="assertive"
            tabIndex={0}
          >
            {informativeMsg}
            <button
              type="button"
              className={styles.dismissBtn}
              aria-label="Dismiss message"
              onClick={handleDismissMsg}
            >
              ×
            </button>
          </div>
        )}
        {optionsError && (
          <div
            className={styles.errorMsg}
            role="alert"
            aria-live="assertive"
            tabIndex={0}
          >
            {optionsError}
            <button
              type="button"
              className={styles.dismissBtn}
              aria-label="Dismiss error"
              onClick={handleDismissOptionsError}
            >
              ×
            </button>
          </div>
        )}
      </div>
      <ComparisonTable
        options={options}
        onEdit={handleEditClick}
        onRemove={handleRemove}
      />
      {isFormOpen && (
        <FormulationOptionForm
          initialValues={editingIndex !== null ? options[editingIndex] : undefined}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
          error={formError}
          onDismissError={handleDismissFormError}
        />
      )}
    </section>
  );
};

export default FormulationComparison;