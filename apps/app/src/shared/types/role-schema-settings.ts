import type { SortingState } from '@tanstack/react-table';
import type { OLAPSettings } from '@/shared/collections/BaseCollection';

/**
 * Config for a single collection within a role schema.
 * Overrides BaseCollection __title, __defaultSort, getOLAP per role.
 * Stored in settings.dataIn (collectionsConfig).
 */
export interface RoleCollectionConfig {
  /** Override collection title for this role */
  __title?: string;
  /** Override default sorting */
  __defaultSort?: SortingState;
  /** OLAP tabs config (stored in DB, returned by getOLAP) */
  olap?: OLAPSettings;
}

/**
 * Data stored in settings.dataIn for role schema records.
 * Attribute format: role_schema_{roleName}
 */
export interface RoleSchemaDataIn {
  /** List of collection names available for the role */
  collections: string[];
  /** Optional per-collection config (visibility, etc.) */
  collectionsConfig?: Record<string, RoleCollectionConfig>;
}

/**
 * Builds the settings attribute key for role schema.
 * @example getRoleSchemaAttribute('Manager') => 'role_schema_Manager'
 */
export function getRoleSchemaAttribute(roleName: string): string {
  return `role_schema_${roleName}`;
}
