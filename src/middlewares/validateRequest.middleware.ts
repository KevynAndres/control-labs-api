import { RequestHandler } from 'express';
import { ZodType } from 'zod';

export function validateRequest(source: 'body' | 'query' | 'id', schema: ZodType): RequestHandler {
  return (req, res, next) => {
    const value = source === 'id' ? req.params.id : req[source];
    res.locals[source] = schema.parse(value);
    next();
  };
}
