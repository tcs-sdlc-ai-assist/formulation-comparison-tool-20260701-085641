/**
 * TypeScript types and interfaces for formulation options and criteria.
 * Extend or modify as needed for your domain.
 */

/**
 * Criteria fields for a formulation option.
 */
export interface FormulationCriteria {
  name: string;
  description?: string;
  ingredientA: string | number;
  ingredientB: string | number;
  ingredientC?: string | number;
}

/**
 * Input type for creating or editing a formulation option.
 * All fields except id.
 */
export type FormulationOptionInput = {
  [K in keyof FormulationCriteria]: FormulationCriteria[K];
};

/**
 * A formulation option, with unique id and criteria.
 */
export interface FormulationOption extends FormulationCriteria {
  id: string;
}