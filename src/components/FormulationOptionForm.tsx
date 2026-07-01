import React, { useState, useEffect, useRef } from 'react';
import { FormulationOption, FormulationOptionInput, FormulationCriteria } from '../types/formulationTypes';
import sanitizeInput from '../utils/sanitizeInput';
import styles from '../styles/App.module.scss';

/**
 * Props for FormulationOptionForm component.
 */
interface FormulationOptionFormProps {
  initialValues?: FormulationOption;
  onSave: (input: FormulationOptionInput) => void;
  onCancel: () => void;
  error?: string | null;
  onDismissError?: () => void;
}

/**
 * List of criteria for a formulation option.
 * Extend or modify as needed for your domain.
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
 * Indicates which fields are required.
 */
const REQUIRED_FIELDS: Array<keyof FormulationCriteria> = [
  'name',
  'ingredientA',
  'ingredientB',
];

/**
 * Form for entering/editing a single formulation option's criteria values.
 * Handles validation, sanitization, and accessibility.
 */
const FormulationOptionForm: React.FC<FormulationOptionFormProps> = ({
  initialValues,
  onSave,
  onCancel,
  error,
  onDismissError,
}) => {
  // Internal state for form fields
  const [fields, setFields] = useState<FormulationOptionInput>(() => ({
    name: initialValues?.name || '',
    description: initialValues?.description || '',
    ingredientA: initialValues?.ingredientA ?? '',
    ingredientB: initialValues?.ingredientB ?? '',
    ingredientC: initialValues?.ingredientC ?? '',
  }));

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [localError, setLocalError] = useState<string | null>(null);

  // For accessibility: focus first input on open
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  // Handle field changes with sanitization
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    // Sanitize input value
    const sanitized = sanitizeInput(value);
    setFields((prev) => ({
      ...prev,
      [name]: sanitized,
    }));
  };

  // Handle blur for validation
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((prev) => ({
      ...prev,
      [e.target.name]: true,
    }));
  };

  // Validate required fields
  const validate = (): { valid: boolean; error?: string } => {
    for (const field of REQUIRED_FIELDS) {
      if (
        fields[field] === undefined ||
        fields[field] === null ||
        (typeof fields[field] === 'string' && fields[field].trim() === '')
      ) {
        return {
          valid: false,
          error: `${CRITERIA_LABELS[field]} is required.`,
        };
      }
    }
    return { valid: true };
  };

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (!validation.valid) {
      setLocalError(validation.error || 'Please complete all required fields.');
      return;
    }
    setLocalError(null);
    onSave(fields);
  };

  // Keyboard: Escape closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [onCancel]);

  // Dismiss error
  const handleDismissError = () => {
    setLocalError(null);
    onDismissError?.();
  };

  // Render input for each criterion
  const renderField = (criterion: keyof FormulationCriteria, idx: number) => {
    const isRequired = REQUIRED_FIELDS.includes(criterion);
    const value = fields[criterion] ?? '';
    const showError =
      (touched[criterion] || localError) &&
      isRequired &&
      (value === undefined || value === null || value.toString().trim() === '');
    const inputProps = {
      id: `formulation-${criterion}`,
      name: criterion,
      value: value,
      onChange: handleChange,
      onBlur: handleBlur,
      className: showError ? styles.inputError : styles.input,
      'aria-required': isRequired,
      'aria-invalid': showError,
      tabIndex: 0,
      autoComplete: 'off',
      placeholder: isRequired ? 'Required' : 'Optional',
      ...(idx === 0 ? { ref: firstInputRef } : {}),
    };

    // Use textarea for description, input for others
    if (criterion === 'description') {
      return (
        <div className={styles.formGroup} key={criterion}>
          <label htmlFor={inputProps.id} className={styles.label}>
            {CRITERIA_LABELS[criterion]}
            {!isRequired && <span className={styles.optional}>&nbsp;(Optional)</span>}
          </label>
          <textarea
            {...inputProps}
            rows={3}
            maxLength={256}
            aria-describedby={showError ? `${inputProps.id}-error` : undefined}
          />
          {showError && (
            <span className={styles.fieldError} id={`${inputProps.id}-error`} role="alert">
              {CRITERIA_LABELS[criterion]} is required.
            </span>
          )}
        </div>
      );
    }
    return (
      <div className={styles.formGroup} key={criterion}>
        <label htmlFor={inputProps.id} className={styles.label}>
          {CRITERIA_LABELS[criterion]}
          {isRequired && <span className={styles.required}>*</span>}
          {!isRequired && <span className={styles.optional}>&nbsp;(Optional)</span>}
        </label>
        <input
          {...inputProps}
          type={criterion.startsWith('ingredient') ? 'number' : 'text'}
          min={criterion.startsWith('ingredient') ? 0 : undefined}
          max={criterion.startsWith('ingredient') ? 100 : undefined}
          step={criterion.startsWith('ingredient') ? 'any' : undefined}
          aria-describedby={showError ? `${inputProps.id}-error` : undefined}
        />
        {showError && (
          <span className={styles.fieldError} id={`${inputProps.id}-error`} role="alert">
            {CRITERIA_LABELS[criterion]} is required.
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      className={styles.modalOverlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="formulation-form-title"
      tabIndex={-1}
      onClick={onCancel}
      data-testid="modal-overlay"
    >
      <div
        className={styles.modalContent}
        onClick={(e) => e.stopPropagation()}
        tabIndex={0}
      >
        <h2 id="formulation-form-title" className={styles.modalTitle}>
          {initialValues ? 'Edit Formulation Option' : 'Add Formulation Option'}
        </h2>
        {(error || localError) && (
          <div className={styles.errorMsg} role="alert" aria-live="assertive" tabIndex={0}>
            {error || localError}
            <button
              type="button"
              className={styles.dismissBtn}
              aria-label="Dismiss error"
              onClick={handleDismissError}
            >
              ×
            </button>
          </div>
        )}
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {CRITERIA.map(renderField)}
          <div className={styles.formActions}>
            <button
              type="submit"
              className={styles.saveBtn}
              aria-label={initialValues ? 'Save changes' : 'Add formulation'}
            >
              {initialValues ? 'Save' : 'Add'}
            </button>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onCancel}
              aria-label="Cancel"
            >
              Cancel
            </button>
          </div>
        </form>
        <p className={styles.modalHint}>
          <span className={styles.required}>*</span> Required fields. Press <kbd>Esc</kbd> to close.
        </p>
      </div>
    </div>
  );
};

export default FormulationOptionForm;