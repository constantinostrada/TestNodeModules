/**
 * Port Interface — ILogger
 *
 * Abstracts logging so that application use cases can log without coupling
 * to console, winston, pino, or any concrete logging library.
 */
export interface ILogger {
  info(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
  error(message: string, meta?: Record<string, unknown>): void;
  debug(message: string, meta?: Record<string, unknown>): void;
}
