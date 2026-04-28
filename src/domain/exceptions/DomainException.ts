/**
 * Base class for all domain-layer exceptions.
 *
 * Domain exceptions carry ONLY domain-meaningful information.
 * They must NOT reference HTTP status codes, database errors, or any
 * infrastructure concept — translation happens in the interfaces layer.
 */
export class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    // Maintain proper prototype chain in transpiled ES5
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
