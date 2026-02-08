import type { SortingState } from '@tanstack/react-table';
import type { OLAPSettings } from '@/shared/collections/BaseCollection';
import { NewSetting, Setting } from '../schema';


export interface RoleSchemaSetting extends Setting{
  dataIn: RoleSchemaDataIn
}
export interface NewRoleSchemaSetting extends NewSetting{
  dataIn: RoleSchemaDataIn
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
  /** Cabinet config (title, baseUrl, redirectUrlAfterLogin) */
  cabinet?: RoleCabinetConfig;
  baseUrl?: string
}
/** Multilang value: JSON string or object keyed by locale */
export type MultilangValue = string | Record<string, string>;

/** Cabinet config for the role (title, base URL, redirect after login) */
export interface RoleCabinetConfig {
  title?: MultilangValue;
  baseUrl?: string;
  redirectUrlAfterLogin?: string;
}

/** CRUD flags for a collection (read is always true) */
export interface RoleCollectionCrud {
  read?: boolean;
  create?: boolean;
  update?: boolean;
  delete?: boolean;
}

/** Column config: selected ids, order, visibility */
export interface RoleCollectionColumnsConfig {
  selected?: string[];
  order?: string[];
  visibility?: Record<string, boolean>;
}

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
  /** CRUD toggles (read is always true) */
  crud?: RoleCollectionCrud;
  /** Column selection, order, visibility */
  columns?: RoleCollectionColumnsConfig;
}


/**
 * Builds the settings attribute key for role schema.
 * @example getRoleSchemaAttribute('Manager') => 'role_schema_Manager'
 */
export function getRoleSchemaAttribute(roleName: string): string {
  return `role_schema_${roleName}`;
}

/** Parse multilang value to Record<locale, string> */
export function parseMultilang(value: MultilangValue | null | undefined): Record<string, string> {
  if (value == null) return {}
  if (typeof value === "object") return { ...value }
  try {
    const parsed = JSON.parse(value as string) as Record<string, string>
    return typeof parsed === "object" && parsed !== null ? { ...parsed } : {}
  } catch {
    return { en: value as string }
  }
}

/** Stringify multilang object to JSON string for storage */
export function stringifyMultilang(obj: Record<string, string>): string {
  return JSON.stringify(obj)
}
