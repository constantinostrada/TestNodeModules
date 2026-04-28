/**
 * Port Interface — IIdGenerator
 *
 * Abstracts unique-ID generation so that the application layer never
 * depends on a concrete library (crypto, uuid, nanoid, etc.).
 * The infrastructure layer provides the implementation.
 */
export interface IIdGenerator {
  /** Returns a new globally unique identifier string (UUID v4 format). */
  generate(): string;
}
