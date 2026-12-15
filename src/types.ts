/** Shared types for the calculator. */
export type Operator = 'PLUS' | 'MINUS' | 'MULTIPLY' | 'DIVIDE' | 'X' | '';

/** The calculation result: a number once calculated, '' before any calculation. */
export type CalculationResult = number | '';
