import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import { Request, Response, NextFunction } from 'express';
import { DomainError } from '../errors/domain.error';

const domainErrorStatus: Record<DomainError['code'], number> = {
    VALIDATION_ERROR: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409
};

export const globalErrorHandler = (
    err: unknown,
    _req: Request,
    res: Response,
    next: NextFunction
): void => {
    if (res.headersSent) {
        next(err);
        return;
    }

    if (err instanceof ZodError) {
        res.status(400).json({ success: false, error: 'Revisa los campos enviados.', detalles: err.issues });
        return;
    }
    if (err instanceof Prisma.PrismaClientUnknownRequestError && err.message.includes('code: "23001"')) {
        res.status(409).json({ success: false, error: 'Otro registro depende de este elemento.' });
        return;
    }
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        const errors: Record<string, [number, string]> = {
            P2025: [404, 'Registro no encontrado.'],
            P2002: [409, 'Ya existe un registro con ese valor.'],
            P2003: [409, 'La relación entre registros impide esta operación.']
        };
        const result = errors[err.code];
        if (result) {
            res.status(result[0]).json({ success: false, error: result[1] });
            return;
        }
    }
    if (err instanceof DomainError) {
        res.status(domainErrorStatus[err.code]).json({
            success: false,
            code: err.code,
            error: err.message
        });
        return;
    }

    if (
        typeof err === 'object' &&
        err !== null &&
        'type' in err &&
        err.type === 'entity.parse.failed'
    ) {
        res.status(400).json({
            success: false,
            error: 'El cuerpo JSON está malformado.'
        });
        return;
    }

    console.error(err);
    res.status(500).json({
        status: 'error',
        message: 'Error interno del servidor en ControlLabs',
        timestamp: new Date().toISOString()
    });
};