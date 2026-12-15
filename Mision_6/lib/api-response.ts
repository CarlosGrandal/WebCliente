import type { ApiErrorCode, ApiErrorResponse } from "@/types/api";

export function apiError(
  status: 400 | 404,
  code: ApiErrorCode,
  message: string,
  fields?: Record<string, string>,
): Response {
  const body: ApiErrorResponse = {
    error: fields ? { code, message, fields } : { code, message },
  };
  return Response.json(body, { status });
}
