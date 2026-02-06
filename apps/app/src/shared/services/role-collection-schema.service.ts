import type BaseCollection from '@/shared/collections/BaseCollection';
import { getCollection } from '@/shared/collections/getCollection';
import { SettingsRepository } from '@/shared/repositories/settings.repository';
import type {
  RoleSchemaDataIn,
  RoleCollectionConfig,
} from '@/shared/types/role-schema-settings';

const ADMINISTRATOR_ROLE = 'Administrator';

function parseDataIn(raw: unknown): RoleSchemaDataIn | null {
  if (raw == null) return null;
  if (typeof raw === 'object' && !Array.isArray(raw) && 'collections' in raw) {
    const data = raw as Record<string, unknown>;
    const collections = Array.isArray(data.collections)
      ? (data.collections as string[]).filter((c) => typeof c === 'string')
      : [];
    const collectionsConfig =
      data.collectionsConfig != null && typeof data.collectionsConfig === 'object' && !Array.isArray(data.collectionsConfig)
        ? (data.collectionsConfig as Record<string, RoleCollectionConfig>)
        : undefined;
    return { collections, collectionsConfig };
  }
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw) as unknown;
      return parseDataIn(parsed);
    } catch {
      return null;
    }
  }
  return null;
}

export class RoleCollectionSchemaService {
  private static instance: RoleCollectionSchemaService | null = null;

  public static getInstance(): RoleCollectionSchemaService {
    if (!RoleCollectionSchemaService.instance) {
      RoleCollectionSchemaService.instance = new RoleCollectionSchemaService();
    }
    return RoleCollectionSchemaService.instance;
  }

  /**
   * Returns collection names configured for the role.
   * Administrator is not configurable — returns [].
   */
  public async getCollectionsForRole(roleName: string): Promise<string[]> {
    if (roleName === ADMINISTRATOR_ROLE) return [];

    const repo = SettingsRepository.getInstance();
    const setting = await repo.findByRoleSchema(roleName);
    const dataIn = parseDataIn(setting?.dataIn);
    return dataIn?.collections ?? [];
  }

  /**
   * Returns collection instance for the role if the collection is in the role's config.
   * Administrator is not configurable — returns null.
   */
  public async getCollectionConfigForRole(
    roleName: string,
    collectionName: string
  ): Promise<BaseCollection | null> {
    if (roleName === ADMINISTRATOR_ROLE) return null;

    const repo = SettingsRepository.getInstance();
    const setting = await repo.findByRoleSchema(roleName);
    const dataIn = parseDataIn(setting?.dataIn);
    if (!dataIn?.collections?.includes(collectionName)) return null;

    const collection = getCollection(collectionName, 'base') as BaseCollection;

    const config = dataIn.collectionsConfig?.[collectionName];
    if (config) {
      if (config.__title != null) (collection as any).__title = config.__title;
      if (config.__defaultSort != null)
        (collection as any).__defaultSort = config.__defaultSort;
      if (config.olap != null) {
        (collection as any).getOLAP = async () => config.olap ?? null;
      }
    }

    return collection;
  }
}
