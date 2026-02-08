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
import { Loader2 } from "lucide-react"
import { getRoleSchemaAttribute } from "@/shared/types/role-schema-settings"
import type { RoleSchemaDataIn } from "@/shared/types/role-schema-settings"
import {  Role, Setting } from "@/shared/schema"
import { useQuery } from "@/hooks/api/useQuery"
import { ADMINISTRATOR_ROLE } from "@/shared/types/shared"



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
    settingsNotCreated?: string
    saving?: string
    save?: string
  }
}

export function RoleCollectionSettings({ initialRoleName = "", locale = "en", translations: t }: RoleCollectionSettingsProps) {

  const [selectedRoleName, setSelectedRoleName] = React.useState<string>(initialRoleName)
  const [setting, setSetting] = React.useState<Setting | null>(null)
  const [loadingSettings, setLoadingSettings] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [collectionsText, setCollectionsText] = React.useState("")


  const { data: roleData , loading: loadingRoles, error:getRolesError, refetch } = useQuery(
    'getRoles',
  );


  const roles = roleData?.docs ? roleData?.docs : [] 
  
  const allowedRoles = React.useMemo(
    () => roles.filter((r: Role) => r.name !== ADMINISTRATOR_ROLE),
    [roles]
  )

  
  React.useEffect(() => {
    if (initialRoleName) {
      setSelectedRoleName(initialRoleName)
    }
  }, [initialRoleName])

 

  React.useEffect(() => {
    if (!selectedRoleName) {
      setSetting(null)
      setCollectionsText("")
      return
    }
    const fetchSettings = async () => {
      try {
        setLoadingSettings(true)
        setError(null)
        const attribute = getRoleSchemaAttribute(selectedRoleName)
        const res = await fetch(
          `/api/altrp/v1/admin/settings?attribute=${encodeURIComponent(attribute)}`,
          { credentials: "include" }
        )
        if (!res.ok) throw new Error("Failed to fetch settings")
        const json = (await res.json()) as { success: boolean; settings: Setting | null }
        const s = json.settings
        setSetting(s)
        const dataIn = s?.dataIn as RoleSchemaDataIn | null | undefined
        setCollectionsText(dataIn?.collections?.join(", ") ?? "")
      } catch (err) {
        console.error("Failed to fetch settings:", err)
        setError(err instanceof Error ? err.message : "Failed to load settings")
        setSetting(null)
        setCollectionsText("")
      } finally {
        setLoadingSettings(false)
      }
    }
    fetchSettings()
  }, [selectedRoleName])

  const handleSave = async () => {
    if (!selectedRoleName || !setting?.uuid) return
    const collections = collectionsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
    const existingDataIn = setting.dataIn as RoleSchemaDataIn | null | undefined
    const dataIn: RoleSchemaDataIn = {
      collections,
      collectionsConfig: existingDataIn?.collectionsConfig ?? {},
    }
    try {
      setSaving(true)
      setError(null)
      const res = await fetch("/api/altrp/v1/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ uuid: setting.uuid, dataIn }),
      })
      if (!res.ok) {
        const errJson = (await res.json()) as { error?: string }
        throw new Error(errJson.error ?? "Failed to save")
      }
      setSetting((prev) => (prev ? { ...prev, dataIn } : null))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t?.cardTitle ?? "Настройки коллекций по ролям"}</CardTitle>
        <CardDescription>
          {t?.cardDescription ?? "Выберите роль и настройте список коллекций. Роль Administrator не настраивается."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>{t?.role ?? "Роль"}</Label>
          <Select
            value={selectedRoleName}
            onValueChange={setSelectedRoleName}
            disabled={loadingRoles}
          >
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue placeholder={loadingRoles ? (t?.loading ?? "Загрузка...") : (t?.selectRole ?? "Выберите роль")} />
            </SelectTrigger>
            <SelectContent>
              {allowedRoles.map((role, index) => (
                <SelectItem key={role.uuid} value={(role.name || role.uuid || `role-${index}`).trim() || `role-${index}`}>
                  {getRoleDisplayTitle(role, locale) || (t?.noTitle ?? "Без названия")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {getRolesError != null ? (
          <p className="text-sm text-destructive">
            {getRolesError instanceof Error ? getRolesError.message : String(getRolesError)}
          </p>
        ) : null}

        {selectedRoleName && (
          <>
            {loadingSettings ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{t?.loadingSettings ?? "Загрузка настроек..."}</span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{t?.collectionsLabel ?? "Коллекции (через запятую)"}</Label>
                  <Input
                    value={collectionsText}
                    onChange={(e) => setCollectionsText(e.target.value)}
                    placeholder={t?.collectionsPlaceholder ?? "humans, deals, products"}
                    disabled={!setting}
                  />
                  {!setting && (
                    <p className="text-sm text-muted-foreground">
                      {(t?.settingsNotCreated ?? "Настройки для этой роли ещё не созданы. Добавьте запись в таблицу settings (attribute = role_schema_{roleName}).").replace("{roleName}", selectedRoleName)}
                    </p>
                  )}
                </div>
                {setting && (
                  <Button onClick={handleSave} disabled={saving}>
                    {saving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t?.saving ?? "Сохранение..."}
                      </>
                    ) : (
                      t?.save ?? "Сохранить"
                    )}
                  </Button>
                )}
              </div>
            )}
          </>
        )}

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}
      </CardContent>
    </Card>
  )
}
