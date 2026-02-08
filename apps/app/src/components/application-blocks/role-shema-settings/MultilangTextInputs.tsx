"use client"

import * as React from "react"
import { Input } from "@/packages/components/ui/input"
import { Label } from "@/components/ui/label"
import type { MultilangValue } from "@/shared/types/role-schema-settings"
import { parseMultilang } from "@/shared/types/role-schema-settings"

export interface MultilangTextInputsProps {
  value: MultilangValue | null | undefined
  onChange: (value: Record<string, string>) => void
  supportedLanguageCodes: string[]
  label?: string
  placeholder?: string
}

export function MultilangTextInputs({
  value,
  onChange,
  supportedLanguageCodes,
  label,
  placeholder,
}: MultilangTextInputsProps) {
  const parsed = React.useMemo(() => parseMultilang(value), [value])

  const handleChange = React.useCallback(
    (code: string, text: string) => {
      onChange({ ...parsed, [code]: text })
    },
    [onChange, parsed]
  )

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}
      <div className="space-y-2">
        {supportedLanguageCodes.map((code) => (
          <div key={code} className="flex items-center gap-2">
            <Label className="w-8 shrink-0 text-muted-foreground text-xs uppercase">{code}</Label>
            <Input
              value={parsed[code] ?? ""}
              onChange={(e) => handleChange(code, e.target.value)}
              placeholder={placeholder}
              className="flex-1"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
