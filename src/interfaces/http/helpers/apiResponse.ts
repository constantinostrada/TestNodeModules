import { NextResponse } from 'next/server';
import { ValidationException } from '@/domain/exceptions/ValidationException';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import { ConflictException } from '@/domain/exceptions/ConflictException';
import { DomainException } from '@/domain/exceptions/DomainException';

/**
 * Helper — apiResponse
 *
 * Centralised response/error serialisation for Next.js App Router
 * Route Handlers.  Translates domain/application exceptions into
 * appropriate HTTP status codes so individual handlers stay thin.
 *
 * NOTE: Domain exceptions are imported here purely for instanceof
 * checks (type discrimination) — no business logic is added.
 */

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export function ok<T>(data: T, status = 200): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json({ success: true, data }, { status });
}

export function created<T>(data: T): NextResponse<ApiSuccessResponse<T>> {
  return ok(data, 201);
}

export function noContent(): NextResponse {
  return new NextResponse(null, { status: 204 });
}

export function handleError(error: unknown): NextResponse<ApiErrorResponse> {
  if (error instanceof ValidationException) {
    return NextResponse.json(
      { success: false, error: { code: 'VALIDATION_ERROR', message: error.message } },
      { status: 422 },
    );
  }

  if (error instanceof NotFoundException) {
    return NextResponse.json(
      { success: false, error: { code: 'NOT_FOUND', message: error.message } },
      { status: 404 },
    );
  }

  if (error instanceof ConflictException) {
    return NextResponse.json(
      { success: false, error: { code: 'CONFLICT', message: error.message } },
      { status: 409 },
    );
  }

  if (error instanceof DomainException) {
    return NextResponse.json(
      { success: false, error: { code: 'DOMAIN_ERROR', message: error.message } },
      { status: 400 },
    );
  }

  // Unknown / unexpected errors — do not leak internals in production
  const message =
    process.env.NODE_ENV !== 'production' && error instanceof Error
      ? error.message
      : 'An unexpected error occurred.';

  return NextResponse.json(
    { success: false, error: { code: 'INTERNAL_ERROR', message } },
    { status: 500 },
  );
}
