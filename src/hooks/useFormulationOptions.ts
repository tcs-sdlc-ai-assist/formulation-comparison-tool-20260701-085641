import { useState, useCallback } from 'react';
import { FormulationOption, FormulationOptionInput } from '../types/formulationTypes';

/**
 * Custom React hook to manage formulation options state,
 * including add/edit/remove and validation logic.
 * Enforces max options, input validation, and session-only (in-memory) state.
 */

interface ValidationResult {
  valid: boolean;
  error?: string;
}

interface UseFormulationOptionsReturn {
  options: FormulationOption[];
  addOption: (input: FormulationOptionInput) => void;
  updateOption: (index: number, input: FormulationOptionInput) => void;
  removeOption: (index: number) => void;
  validateOption: (input: FormulationOptionInput) => ValidationResult;
  canAddOption: boolean;
  error: string | null;
  clearError: () => void;
}

const REQUIRED_FIELDS: Array<keyof FormulationOptionInput> = [
  'name',
  'ingredientA',
  'ingredientB',
];

function useFormulationOptions(maxOptions: number = 5): UseFormulationOptionsReturn {
  const [options, setOptions] = useState<FormulationOption[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Validate a formulation option input
  const validateOption = useCallback((input: FormulationOptionInput): ValidationResult => {
    for (const field of REQUIRED_FIELDS) {
      if (
        input[field] === undefined ||
        input[field] === null ||
        (typeof input[field] === 'string' && input[field].trim() === '')
      ) {
        return {
          valid: false,
          error: `Field "${field}" is required.`,
        };
      }
    }
    return { valid: true };
  }, []);

  // Add a new formulation option
  const addOption = useCallback(
    (input: FormulationOptionInput) => {
      if (options.length >= maxOptions) {
        setError(`You can compare up to ${maxOptions} formulation options only.`);
        throw new Error(`Maximum of ${maxOptions} options reached.`);
      }
      const validation = validateOption(input);
      if (!validation.valid) {
        setError(validation.error || 'Please complete all required fields.');
        throw new Error(validation.error || 'Validation failed.');
      }
      setOptions((prev) => [
        ...prev,
        {
          ...input,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        },
      ]);
      setError(null);
    },
    [options.length, maxOptions, validateOption]
  );

  // Update an existing formulation option
  const updateOption = useCallback(
    (index: number, input: FormulationOptionInput) => {
      if (index < 0 || index >= options.length) {
        setError('Invalid formulation option index.');
        throw new Error('Invalid formulation option index.');
      }
      const validation = validateOption(input);
      if (!validation.valid) {
        setError(validation.error || 'Please complete all required fields.');
        throw new Error(validation.error || 'Validation failed.');
      }
      setOptions((prev) =>
        prev.map((opt, idx) =>
          idx === index
            ? {
                ...opt,
                ...input,
              }
            : opt
        )
      );
      setError(null);
    },
    [options.length, validateOption]
  );

  // Remove a formulation option by index
  const removeOption = useCallback(
    (index: number) => {
      if (index < 0 || index >= options.length) {
        setError('Invalid formulation option index.');
        return;
      }
      setOptions((prev) => prev.filter((_, idx) => idx !== index));
      setError(null);
    },
    [options.length]
  );

  // Whether a new option can be added
  const canAddOption = options.length < maxOptions;

  // Clear error
  const clearError = useCallback(() => setError(null), []);

  return {
    options,
    addOption,
    updateOption,
    removeOption,
    validateOption,
    canAddOption,
    error,
    clearError,
  };
}

export default useFormulationOptions;