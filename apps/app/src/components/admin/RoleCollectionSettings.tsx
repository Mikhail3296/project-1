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

const ADMINISTRATOR_ROLE = "Administrator"

interface Role {
  uuid: string
  title: string | null
  name: string | null
  description: string | null
  isSystem: boolean | null
}

interface Setting {
  uuid: string
  attribute: string
  dataIn: RoleSchemaDataIn | null
}

export function RoleCollectionSettings() {
  const [roles, setRoles] = React.useState<Role[]>([])
  const [loadingRoles, setLoadingRoles] = React.useState(true)
  const [selectedRoleName, setSelectedRoleName] = React.useState<string>("")
  const [setting, setSetting] = React.useState<Setting | null>(null)
  const [loadingSettings, setLoadingSettings] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [collectionsText, setCollectionsText] = React.useState("")

  const allowedRoles = React.useMemo(
    () => roles.filter((r) => r.name !== ADMINISTRATOR_ROLE),
    [roles]
  )

  React.useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoadingRoles(true)
        const res = await fetch("/api/altrp/v1/admin/roles", { credentials: "include" })
        if (!res.ok) throw new Error("Failed to fetch roles")
        const json = (await res.json()) as { docs?: Role[] }
        setRoles(json.docs || [])
      } catch (err) {
        console.error("Failed to fetch roles:", err)
        setRoles([])
      } finally {
        setLoadingRoles(false)
      }
    }
    fetchRoles()
  }, [])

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
        setCollectionsText(
          s?.dataIn?.collections?.join(", ") ?? ""
        )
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
    const dataIn: RoleSchemaDataIn = {
      collections,
      collectionsConfig: setting.dataIn?.collectionsConfig ?? {},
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
        <CardTitle>Настройки коллекций по ролям</CardTitle>
        <CardDescription>
          Выберите роль и настройте список коллекций. Роль Administrator не настраивается.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Роль</Label>
          <Select
            value={selectedRoleName}
            onValueChange={setSelectedRoleName}
            disabled={loadingRoles}
          >
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue placeholder={loadingRoles ? "Загрузка..." : "Выберите роль"} />
            </SelectTrigger>
            <SelectContent>
              {allowedRoles.map((role) => (
                <SelectItem key={role.uuid} value={role.name ?? role.uuid}>
                  {role.title ?? role.name ?? "Без названия"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedRoleName && (
          <>
            {loadingSettings ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Загрузка настроек...</span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Коллекции (через запятую)</Label>
                  <Input
                    value={collectionsText}
                    onChange={(e) => setCollectionsText(e.target.value)}
                    placeholder="humans, deals, products"
                    disabled={!setting}
                  />
                  {!setting && (
                    <p className="text-sm text-muted-foreground">
                      Настройки для этой роли ещё не созданы. Добавьте запись в таблицу settings
                      (attribute = role_schema_{selectedRoleName}).
                    </p>
                  )}
                </div>
                {setting && (
                  <Button onClick={handleSave} disabled={saving}>
                    {saving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Сохранение...
                      </>
                    ) : (
                      "Сохранить"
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
