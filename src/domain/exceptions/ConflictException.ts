import { DomainException } from './DomainException';

/**
 * Thrown when an operation would violate a uniqueness constraint —
 * e.g. creating a resource whose natural key already exists.
 *
 * The interfaces layer maps this to HTTP 409 Conflict.
 */
export class ConflictException extends DomainException {
  public readonly resourceType: string;
  public readonly identifier: string;

  constructor(resourceType: string, identifier: string, message?: string) {
    super(
      message ??
        `${resourceType} with identifier "${identifier}" already exists.`,
    );
    this.resourceType = resourceType;
    this.identifier = identifier;
  }
}
