import { Email } from '../value-objects/Email';
import { UniqueId } from '../value-objects/UniqueId';
import { UserName } from '../value-objects/UserName';
import { ValidationException } from '../exceptions/ValidationException';

/**
 * Entity — User
 *
 * The User is an aggregate root. All mutations go through its methods
 * so that invariants are always enforced.
 *
 * NOTE: The entity owns its value objects; no raw primitives leak out
 * after construction.
 */
export interface UserProps {
  id: UniqueId;
  name: UserName;
  email: Email;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  private readonly _id: UniqueId;
  private _name: UserName;
  private _email: Email;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: UserProps) {
    this._id = props.id;
    this._name = props.name;
    this._email = props.email;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  // ─── Factory ──────────────────────────────────────────────────────────────

  /**
   * Creates a new User aggregate (not yet persisted).
   * The caller is responsible for supplying a generated ID.
   */
  static create(props: { id: string; name: string; email: string }): User {
    const now = new Date();
    return new User({
      id: new UniqueId(props.id),
      name: new UserName(props.name),
      email: new Email(props.email),
      createdAt: now,
      updatedAt: now,
    });
  }

  /**
   * Reconstitutes a User from persistence. Does NOT generate new timestamps.
   */
  static reconstitute(props: UserProps): User {
    return new User(props);
  }

  // ─── Getters ──────────────────────────────────────────────────────────────

  get id(): UniqueId {
    return this._id;
  }

  get name(): UserName {
    return this._name;
  }

  get email(): Email {
    return this._email;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // ─── Mutations ────────────────────────────────────────────────────────────

  /**
   * Updates the user's display name.
   * Throws ValidationException if the new name is invalid.
   */
  changeName(newName: string): void {
    this._name = new UserName(newName);
    this._updatedAt = new Date();
  }

  /**
   * Updates the user's email address.
   * Throws ValidationException if the new address is invalid.
   */
  changeEmail(newEmail: string): void {
    this._email = new Email(newEmail);
    this._updatedAt = new Date();
  }

  // ─── Business Rules ───────────────────────────────────────────────────────

  /**
   * Guard: ensures email belongs to the same user before allowing critical ops.
   */
  verifyEmailMatches(email: string): void {
    const candidate = new Email(email);
    if (!this._email.equals(candidate)) {
      throw new ValidationException('email', 'Provided email does not match the user record.');
    }
  }
}
