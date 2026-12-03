import { ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _req,
  res,
  _next
) => {
  if (
    error instanceof SyntaxError &&
    typeof error === 'object' &&
    error !== null &&
    'body' in error
  ) {
    res.status(400).json({ error: 'Request body contains invalid JSON.' });
    return;
  }

  if (error instanceof Error && error.message === 'CORS_ORIGIN_DENIED') {
    res.status(403).json({ error: 'This website origin is not allowed.' });
    return;
  }

  if (error instanceof Error && error.message === 'INVALID_ADMIN_KEY') {
    res.status(401).json({ error: 'A valid catalogue administrator key is required.' });
    return;
  }

  if (error instanceof Error && error.message === 'ADMIN_KEY_NOT_CONFIGURED') {
    res.status(503).json({ error: 'Catalogue administration is not configured.' });
    return;
  }

  console.error('Unhandled API request error.', error);
  res.status(500).json({ error: 'An unexpected server error occurred.' });
};
