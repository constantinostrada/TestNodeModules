import { DomainException } from './DomainException';

/**
 * Thrown when an expected aggregate/entity cannot be found.
 * Infrastructure repositories catch low-level "not found" signals
 * and re-throw this domain exception instead.
 */
export class NotFoundException extends DomainException {
  public readonly resourceType: string;
  public readonly identifier: string;

  constructor(resourceType: string, identifier: string) {
    super(`${resourceType} with identifier "${identifier}" was not found.`);
    this.resourceType = resourceType;
    this.identifier = identifier;
  }
}
