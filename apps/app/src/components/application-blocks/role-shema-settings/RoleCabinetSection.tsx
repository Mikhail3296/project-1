"use client"

import * as React from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/packages/components/ui/input"
import type {
  MultilangValue,
  RoleSchemaSetting,
  RoleSchemaDataIn,
} from "@/shared/types/role-schema-settings"
import { parseMultilang, stringifyMultilang } from "@/shared/types/role-schema-settings"
import { MultilangTextInputs } from "./MultilangTextInputs"

export interface RoleCabinetSectionProps {
  cabinet: RoleSchemaSetting | null | undefined
  onChange: (cabinet: RoleSchemaSetting) => void
  supportedLanguageCodes: string[]
  translations?: { cabinetTitle?: string; baseUrl?: string; redirectUrl?: string }
}

export function RoleCabinetSection({
  cabinet,
  onChange,
  supportedLanguageCodes,
  translations: t,
}: RoleCabinetSectionProps) {
  const dataIn = cabinet?.dataIn as RoleSchemaDataIn | undefined
  const cabinetConfig = dataIn

  const handleTitleChange = React.useCallback(
    (value: Record<string, string>) => {
      if (!cabinet?.dataIn) return
      const prev = cabinet.dataIn as RoleSchemaDataIn
      onChange({
        ...cabinet,
        dataIn: {
          ...prev,
          cabinet: { ...prev.cabinet, title: stringifyMultilang(value) as MultilangValue },
        },
      })
    },
    [cabinet, onChange]
  )

  const handleBaseUrlChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!cabinet?.dataIn) return
      const prev = cabinet.dataIn as RoleSchemaDataIn
      onChange({
        ...cabinet,
        dataIn: { ...prev, baseUrl: e.target.value },
      })
    },
    [cabinet, onChange]
  )

  // const handleRedirectUrlChange = React.useCallback(
  //   (e: React.ChangeEvent<HTMLInputElement>) => {
  //     onChange({ ...cabinetConfig, redirectUrlAfterLogin: e.target.value })
  //   },
  //   [cabinetConfig, onChange]
  // )

  return (
    <div className="space-y-4">
      {/* <MultilangTextInputs
        value={cabinetConfig?.title}
        onChange={handleTitleChange}
        supportedLanguageCodes={supportedLanguageCodes}
        label={t?.cabinetTitle ?? "Cabinet title"}
        placeholder={t?.cabinetTitle ?? "Cabinet title"}
      /> */}
      <div className="space-y-2">
        <Label>{t?.baseUrl ?? "Base URL"}</Label>
        <Input
          value={cabinetConfig?.baseUrl ?? ""}
          onChange={handleBaseUrlChange}
          placeholder="/..."
          type="text"
        />
      </div>
      {/* <div className="space-y-2">
        <Label>{t?.redirectUrl ?? "Redirect URL after login"}</Label>
        <Input
          value={cabinetConfig?.redirectUrlAfterLogin ?? ""}
          onChange={handleRedirectUrlChange}
          placeholder="/dashboard"
        />
      </div> */}
    </div>
  )
}
