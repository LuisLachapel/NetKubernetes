import { Property } from "@app/models/backend/property";
export type { Property as PropertyResponse } from "@app/models/backend/property";
export type PropertyCreateRequest = Omit<Property,'id' | 'CreateDate'>;