"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from "lucide-react"
import { IconX } from "@tabler/icons-react"
import { getRoleSchemaAttribute } from "@/shared/types/role-schema-settings"
import type {
  RoleSchemaDataIn,
  RoleCabinetConfig,
  RoleCollectionConfig,
  RoleSchemaSetting,
} from "@/shared/types/role-schema-settings"
import { stringifyMultilang } from "@/shared/types/role-schema-settings"
import type { Role } from "@/shared/schema"
import { useQuery } from "@/hooks/api/useQuery"
import { useMutation } from "@/hooks/api/useMutation"
import { ADMINISTRATOR_ROLE, type DbFilters } from "@/shared/types/shared"
import { LANGUAGES } from "@/settings"
import { RoleCabinetSection } from "./RoleCabinetSection"
import { RoleCollectionCrudSettings } from "./RoleCollectionCrudSettings"
import { RoleCollectionColumnsSettings } from "./RoleCollectionColumnsSettings"
import { RoleCollectionOlapSettings } from "./RoleCollectionOlapSettings"
import { MultilangTextInputs } from "./MultilangTextInputs"

function getRoleDisplayTitle(role: Role, locale: string): string {
  if (!role.title) return role.name ?? ""
  const title = role.title
  if (typeof title === "string") {
    try {
      const parsed = JSON.parse(title) as Record<string, string>
      return parsed[locale] ?? parsed.en ?? parsed.ru ?? parsed.rs ?? role.name ?? ""
    } catch {
      return title
    }
  }
  if (typeof title === "object" && title !== null) {
    const t = title as Record<string, string>
    return t[locale] ?? t.en ?? t.ru ?? t.rs ?? role.name ?? ""
  }
  return role.name ?? ""
}

interface RoleCollectionSettingsProps {
  initialRoleName?: string
  locale?: string
  supportedLanguageCodes?: string[]
  translations?: {
    cardTitle?: string
    cardDescription?: string
    role?: string
    loading?: string
    selectRole?: string
    noTitle?: string
    loadingSettings?: string
    collectionsLabel?: string
    collectionsPlaceholder?: string
    addCollection?: string
    activeCollection?: string
    cabinetSection?: string
    cabinetTitle?: string
    collectionTitle?: string
    baseUrl?: string
    redirectUrl?: string
    settingsNotCreated?: string
    saving?: string
    save?: string
  }
}

const DEFAULT_DATA_IN: RoleSchemaDataIn = {
  collections: [],
}

export function RoleCollectionSettings({
  initialRoleName = "",
  locale = "en",
  supportedLanguageCodes: supportedLanguageCodesProp,
  translations: t,
}: RoleCollectionSettingsProps) {
  const supportedLanguageCodes = supportedLanguageCodesProp ?? LANGUAGES.map((l) => l.code)
  const [selectedRoleName, setSelectedRoleName] = React.useState(initialRoleName)
  const [activeCollectionName, setActiveCollectionName] = React.useState<string | null>(null)
  const [newCollectionInput, setNewCollectionInput] = React.useState("")
  const [localDataIn, setLocalDataIn] = React.useState<RoleSchemaDataIn>(DEFAULT_DATA_IN)
  const [error, setError] = React.useState<string | undefined>()
  const [setting, setSetting] = React.useState<RoleSchemaSetting| undefined>()

  const attribute = React.useMemo(
    () => (selectedRoleName ? getRoleSchemaAttribute(selectedRoleName) : ""),
    [selectedRoleName]
  )

  const getSettingFilters = React.useMemo<DbFilters>(
    (): DbFilters  =>
      attribute
        ? { conditions: [{ field: "attribute", operator: "eq", values: [attribute] }] }
        : {},
    [attribute]
  )

  const {
    data: settingsResponse,
    loading: loadingSettings,
    refetch: refetchSettings,
  } = useQuery("getSetting", { filters: getSettingFilters }, { immediate: !!attribute })

  const createSettingMutation = useMutation("postSetting")

  React.useEffect(() => {
    const doc = (settingsResponse?.docs?.[0] ?? undefined) as RoleSchemaSetting | undefined
    if (doc) {
      setSetting(doc)
      return
    }
    const createdDoc = (createSettingMutation.data as { doc?: RoleSchemaSetting } | null)?.doc
    const hasCreatedForThisRole = createdDoc?.attribute === attribute
    if (!hasCreatedForThisRole) {
      setSetting(undefined)
    }
    const alreadyHaveSettingForRole = setting?.attribute === attribute
    if (
      !loadingSettings &&
      attribute &&
      !settingsResponse?.docs?.length &&
      !createSettingMutation.loading &&
      !alreadyHaveSettingForRole
    ) {
      void createSettingMutation.execute({ attribute, dataIn: DEFAULT_DATA_IN })
    }
  }, [settingsResponse, loadingSettings, attribute, setting?.attribute, createSettingMutation.loading, createSettingMutation.data])

  React.useEffect(() => {
    const created = createSettingMutation.data as { doc?: RoleSchemaSetting } | null
    if (created?.doc) {
      setSetting(created.doc as RoleSchemaSetting)
      refetchSettings()
    }
  }, [createSettingMutation.data, refetchSettings])




  const { data: roleData, loading: loadingRoles, error: getRolesError } = useQuery("getRoles")
  const roles = (roleData?.docs ?? []) as Role[]
  const allowedRoles = React.useMemo(
    () => roles.filter((r) => r.name !== ADMINISTRATOR_ROLE),
    [roles]
  )

  React.useEffect(() => {
    if (initialRoleName) setSelectedRoleName(initialRoleName)
  }, [initialRoleName])

  React.useEffect(() => {
    if (!setting) {
      setLocalDataIn(DEFAULT_DATA_IN)
      setActiveCollectionName(null)
      return
    }
    const dataIn = (setting.dataIn as RoleSchemaDataIn | null | undefined) ?? DEFAULT_DATA_IN
    setLocalDataIn({
      collections: dataIn.collections ?? [],
      collectionsConfig: dataIn.collectionsConfig ?? {},
    })
    setActiveCollectionName((prev) =>
      prev && (dataIn.collections ?? []).includes(prev) ? prev : (dataIn.collections?.[0] ?? null)
    )
  }, [setting])

  const updateMutation = useMutation("updateSetting", )

  const handleSave = React.useCallback(async () => {
    if (!setting?.uuid) return
    try {
      await updateMutation.execute({ uuid: setting.uuid, dataIn: localDataIn }, {id: setting.id})
      const err = updateMutation.error
      if (err) throw err
      refetchSettings()
    } catch {
      // error state is in updateMutation.error
    }
  }, [setting?.uuid, localDataIn, updateMutation, refetchSettings])

  const saving = updateMutation.loading
  

  const setCabinet = React.useCallback(
    (cabinet: RoleSchemaSetting) => {
      setLocalDataIn((prev) => ({ ...prev, ...cabinet.dataIn }))
    },
    []
  )

  const addCollection = React.useCallback(() => {
    const name = newCollectionInput.trim()
    if (!name || localDataIn.collections.includes(name)) return
    setLocalDataIn((prev) => ({
      ...prev,
      collections: [...prev.collections, name],
      collectionsConfig: { ...prev.collectionsConfig, [name]: { crud: { read: true } } },
    }))
    setNewCollectionInput("")
    setActiveCollectionName(name)
  }, [newCollectionInput, localDataIn.collections, localDataIn.collectionsConfig])

  const removeCollection = React.useCallback((name: string) => {
    setLocalDataIn((prev) => ({
      ...prev,
      collections: prev.collections.filter((c) => c !== name),
      collectionsConfig: (() => {
        const next = { ...prev.collectionsConfig }
        delete next[name]
        return next
      })(),
    }))
    setActiveCollectionName((prev) => (prev === name ? null : prev))
  }, [])

  const setActiveCollectionConfig = React.useCallback((name: string, config: RoleCollectionConfig) => {
    setLocalDataIn((prev) => ({
      ...prev,
      collectionsConfig: { ...prev.collectionsConfig, [name]: config },
    }))
  }, [])

  const activeConfig = activeCollectionName
    ? localDataIn.collectionsConfig?.[activeCollectionName]
    : undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t?.cardTitle ?? "Role & cabinet settings"}</CardTitle>
        <CardDescription>
          {t?.cardDescription ?? "Select a role and configure cabinet, collections, CRUD, columns and OLAP. Administrator is excluded."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>{t?.role ?? "Role"}</Label>
          <Select
            value={selectedRoleName}
            onValueChange={setSelectedRoleName}
            disabled={loadingRoles}
          >
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue
                placeholder={
                  loadingRoles ? (t?.loading ?? "Loading...") : (t?.selectRole ?? "Select role")
                }
              />
            </SelectTrigger>
            <SelectContent>
              {allowedRoles.map((role, index) => (
                <SelectItem
                  key={role.uuid}
                  value={(role.name || role.uuid || `role-${index}`).trim() || `role-${index}`}
                >
                  {getRoleDisplayTitle(role, locale) || (t?.noTitle ?? "No title")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {getRolesError != null && (
          <p className="text-sm text-destructive">
            {getRolesError instanceof Error ? getRolesError.message : String(getRolesError)}
          </p>
        )}

        {selectedRoleName && (
          <>
            {loadingSettings ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{t?.loadingSettings ?? "Loading settings..."}</span>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Cabinet */}
                <div className="space-y-2">
                  <Label className="text-base">{t?.cabinetSection ?? "Cabinet"}</Label>
                  <RoleCabinetSection
                    cabinet={
                      setting
                        ? ({
                            ...setting,
                            dataIn: {
                              ...(setting.dataIn as RoleSchemaDataIn),
                              ...localDataIn,
                            },
                          } as RoleSchemaSetting)
                        : undefined
                    }
                    onChange={setCabinet}
                    supportedLanguageCodes={supportedLanguageCodes}
                    translations={{
                      cabinetTitle: t?.cabinetTitle,
                      baseUrl: t?.baseUrl,
                      redirectUrl: t?.redirectUrl,
                    }}
                  />
                </div>

                {/* Collections list */}
                <div className="space-y-2">
                  <Label>{t?.collectionsLabel ?? "Collections"}</Label>
                  <div className="flex flex-wrap gap-2">
                    {localDataIn.collections.map((name) => (
                      <Badge
                        key={name}
                        variant={activeCollectionName === name ? "default" : "secondary"}
                        className="cursor-pointer gap-1"
                        onClick={() => setActiveCollectionName(name)}
                      >
                        {name}
                        <button
                          type="button"
                          className="rounded-full p-0.5 hover:bg-muted-foreground/20"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeCollection(name)
                          }}
                        >
                          <IconX className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={newCollectionInput}
                      onChange={(e) => setNewCollectionInput(e.target.value)}
                      placeholder={t?.collectionsPlaceholder ?? "humans, deals, products"}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCollection())}
                    />
                    <Button variant="outline" onClick={addCollection}>
                      {t?.addCollection ?? "Add"}
                    </Button>
                  </div>
                </div>

                {/* Active collection config */}
                {activeCollectionName && (
                  <div className="space-y-4 rounded-lg border p-4">
                    <Label className="text-base">
                      {t?.activeCollection ?? "Active collection"}: {activeCollectionName}
                    </Label>
                    <div className="space-y-2">
                      <Label className="text-sm">{t?.collectionTitle ?? "Collection title"}</Label>
                      <MultilangTextInputs
                        value={activeConfig?.__title}
                        onChange={(value) =>
                          setActiveCollectionConfig(activeCollectionName, {
                            ...activeConfig,
                            __title: stringifyMultilang(value) as string,
                          })
                        }
                        supportedLanguageCodes={supportedLanguageCodes}
                      />
                    </div>
                    {/* <RoleCollectionCrudSettings
                      crud={activeConfig?.crud}
                      onChange={(crud) =>
                        setActiveCollectionConfig(activeCollectionName, {
                          ...activeConfig,
                          crud: { ...crud, read: true },
                        })
                      }
                    /> */}
                    <div className="space-y-2">
                      <Label className="text-sm">Columns</Label>
                      {/* <RoleCollectionColumnsSettings
                        collectionName={activeCollectionName}
                        columns={activeConfig?.columns}
                        onChange={(columns) =>
                          setActiveCollectionConfig(activeCollectionName, { ...activeConfig, columns })
                        }
                      /> */}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm">OLAP</Label>
                      {/* <RoleCollectionOlapSettings
                        collectionName={activeCollectionName}
                        olap={activeConfig?.olap}
                        onChange={(olap) =>
                          setActiveCollectionConfig(activeCollectionName, { ...activeConfig, olap })
                        }
                        supportedLanguageCodes={supportedLanguageCodes}
                      /> */}
                    </div>
                  </div>
                )}

                <Button onClick={handleSave} disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t?.saving ?? "Saving..."}
                    </>
                  ) : (
                    t?.save ?? "Save"
                  )}
                </Button>
              </div>
            )}
          </>
        )}

        {error != null && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  )
}
