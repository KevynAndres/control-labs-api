import { numberId, incidentInput, incidentFilter, incidentUpdate } from '../dtos/catalog.dto';
import { validateRequest } from './validateRequest.middleware';

export const validateIncidentId = validateRequest('id', numberId);
export const validateIncidentSearch = validateRequest('query', incidentFilter);
export const validateIncidentCreate = validateRequest('body', incidentInput);
export const validateIncidentUpdate = validateRequest('body', incidentUpdate);
