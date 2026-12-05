import { uuid, userInput, userFilter, hasChanges } from '../dtos/catalog.dto';
import { validateRequest } from './validateRequest.middleware';

export const validateUserId = validateRequest('id', uuid);
export const validateUserSearch = validateRequest('query', userFilter);
export const validateUserCreate = validateRequest('body', userInput);
export const validateUserUpdate = validateRequest('body', userInput.partial().refine(hasChanges));
