import { DomainException } from './DomainException';

/**
 * Thrown when an entity or value object receives data that violates
 * its invariants (e.g. empty name, negative price).
 */
export class ValidationException extends DomainException {
  public readonly field: string;

  constructor(field: string, message: string) {
    super(`Validation failed for "${field}": ${message}`);
    this.field = field;
  }
}
