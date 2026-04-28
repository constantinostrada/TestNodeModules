import { randomUUID } from 'crypto';
import type { IIdGenerator } from '@/application/ports/IIdGenerator';

/**
 * Infrastructure — UuidGenerator
 *
 * Implements IIdGenerator using Node.js's built-in `crypto.randomUUID()`.
 * No third-party package required.
 */
export class UuidGenerator implements IIdGenerator {
  generate(): string {
    return randomUUID();
  }
}
