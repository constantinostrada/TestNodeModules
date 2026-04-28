import type { ILogger } from '@/application/ports/ILogger';

/**
 * Infrastructure — ConsoleLogger
 *
 * Thin ILogger implementation backed by console.
 *
 * For production, swap this for a structured logger (pino, winston, etc.)
 * that implements the same ILogger interface — no use case changes required.
 */
export class ConsoleLogger implements ILogger {
  info(message: string, meta?: Record<string, unknown>): void {
    console.info(this.format('INFO', message, meta));
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    console.warn(this.format('WARN', message, meta));
  }

  error(message: string, meta?: Record<string, unknown>): void {
    console.error(this.format('ERROR', message, meta));
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(this.format('DEBUG', message, meta));
    }
  }

  private format(level: string, message: string, meta?: Record<string, unknown>): string {
    const ts = new Date().toISOString();
    const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
    return `[${ts}] [${level}] ${message}${metaStr}`;
  }
}
