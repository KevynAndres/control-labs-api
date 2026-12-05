import { uuid, equipmentInput, equipmentFilter, hasChanges } from '../dtos/catalog.dto';
import { validateRequest } from './validateRequest.middleware';

export const validateEquipmentId = validateRequest('id', uuid);
export const validateEquipmentSearch = validateRequest('query', equipmentFilter);
export const validateEquipmentCreate = validateRequest('body', equipmentInput);
export const validateEquipmentUpdate = validateRequest('body', equipmentInput.partial().refine(hasChanges));
