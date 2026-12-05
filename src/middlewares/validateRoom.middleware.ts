import { uuid, roomInput, roomFilter, hasChanges } from '../dtos/catalog.dto';
import { validateRequest } from './validateRequest.middleware';

export const validateRoomId = validateRequest('id', uuid);
export const validateRoomSearch = validateRequest('query', roomFilter);
export const validateRoomCreate = validateRequest('body', roomInput);
export const validateRoomUpdate = validateRequest('body', roomInput.partial().refine(hasChanges));
