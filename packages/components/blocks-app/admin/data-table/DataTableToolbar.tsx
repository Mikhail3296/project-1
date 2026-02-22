import * as React from "react"
import {
  IconCalendar,
  IconChevronDown,
  IconDeviceFloppy,
  IconDownload,
  IconPlus,
  IconTrash,
  IconUpload,
  IconX,
} from "@tabler/icons-react"
import { Calendar } from "@/components/ui/calendar"
import { DateRange } from "react-day-picker"
import { format } from "date-fns"
import type { Locale } from "date-fns"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { SmartSearch } from "./SmartSearch"
import { DataTableColumnSettings, type DataTableColumnSettingsProps } from "./DataTableColumnSettings"
import type { ExportFormat } from "@/shared/utils/table-export"

type DateFilterState = {
  type: "created_at" | "updated_at" | null
  range:
    | "today"
    | "yesterday"
    | "last7days"
    | "last30days"
    | "last90days"
    | "thisMonth"
    | "lastMonth"
    | "thisYear"
    | "lastYear"
    | "custom"
    | "single"
    | null
  customStart?: Date
  customEnd?: Date
  singleDate?: Date
}

type TempSingleDateState = {
  created: Date | null
  updated: Date | null
}

type TempDateRangeState = {
  created: DateRange | undefined
  updated: DateRange | undefined
}

type DataTableToolbarProps = {
  t: any
  dateFilter: DateFilterState
  tempSingleDate: TempSingleDateState
  setTempSingleDate: React.Dispatch<React.SetStateAction<TempSingleDateState>>
  tempDateRange: TempDateRangeState
  setTempDateRange: React.Dispatch<React.SetStateAction<TempDateRangeState>>
  dateFnsLocale: Locale
  applyDateFilter: (
    type: "created_at" | "updated_at",
    range: Exclude<DateFilterState["range"], null>,
    start?: Date,
    end?: Date,
    single?: Date
  ) => void
  clearDateFilter: () => void
  searchValue: string
  onSearchChange: (value: string) => void
  batchDeleting: boolean
  onBatchDelete: () => void
  handleExport: (format: ExportFormat) => void
  onImportOpen: () => void
  editMode: boolean
  hasUnsavedChanges: boolean
  onSaveAllChanges: () => Promise<void>
  columnSettingsProps: DataTableColumnSettingsProps
  onCreateOpen: () => void
}

type DateFilterPopoverProps = Pick<
  DataTableToolbarProps,
  | "t"
  | "dateFilter"
  | "tempDateRange"
  | "setTempDateRange"
  | "dateFnsLocale"
  | "applyDateFilter"
  | "clearDateFilter"
>

function DateFilterPopover({
  t,
  dateFilter,
  tempDateRange,
  setTempDateRange,
  dateFnsLocale,
  applyDateFilter,
  clearDateFilter,
}: DateFilterPopoverProps) {
  const [activeType, setActiveType] = React.useState<"created_at" | "updated_at">(
    (dateFilter.type ?? "created_at") as "created_at" | "updated_at"
  )
  React.useEffect(() => {
    if (dateFilter.type) setActiveType(dateFilter.type)
  }, [dateFilter.type])

  const currentRange = activeType === "created_at" ? tempDateRange.created : tempDateRange.updated
  const appliedRange =
    dateFilter.customStart && dateFilter.customEnd && dateFilter.type === activeType
      ? { from: dateFilter.customStart, to: dateFilter.customEnd }
      : null
  const rangeForDisplay =
    currentRange?.from && currentRange?.to
      ? { from: currentRange.from, to: currentRange.to }
      : appliedRange
  const displayRange = rangeForDisplay
    ? `${format(rangeForDisplay.from, "MMM d, yyyy", { locale: dateFnsLocale })} - ${format(rangeForDisplay.to, "MMM d, yyyy", { locale: dateFnsLocale })}`
    : null

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="justify-start text-left font-normal w-[200px] sm:w-[240px] h-8 text-sm bg-background border-input"
        >
          <IconCalendar className="mr-2 h-3.5 w-3.5 shrink-0" />
          {displayRange ?? (t.dateFilter?.filter || "Select date range")}
          {dateFilter.type && dateFilter.range && (
            <IconX
              className="ml-auto h-3.5 w-3.5 shrink-0 opacity-50 hover:opacity-100"
              onClick={(e) => {
                e.stopPropagation()
                clearDateFilter()
              }}
            />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="flex flex-col">
          <div className="flex border-b px-2 pt-1.5">
            <button
              type="button"
              onClick={() => setActiveType("created_at")}
              className={cn(
                "px-2 py-1 text-xs font-medium rounded-t -mb-px border-b-2 transition-colors",
                activeType === "created_at"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t.dateFilter?.created || "Created"}
            </button>
            <button
              type="button"
              onClick={() => setActiveType("updated_at")}
              className={cn(
                "px-2 py-1 text-xs font-medium rounded-t -mb-px border-b-2 transition-colors",
                activeType === "updated_at"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t.dateFilter?.updated || "Updated"}
            </button>
          </div>
          <div className="p-2">
            <Calendar
              mode="range"
              selected={currentRange ?? appliedRange ?? undefined}
              onSelect={(range) => {
                setTempDateRange((prev) => ({
                  ...prev,
                  [activeType === "created_at" ? "created" : "updated"]: range,
                }))
                if (range?.from && range?.to) {
                  applyDateFilter(activeType, "custom", range.from, range.to)
                }
              }}
              locale={dateFnsLocale}
              numberOfMonths={2}
              className="p-0 [--cell-size:1.25rem]"
              classNames={{
                months: "!flex !flex-col gap-4",
                month: "gap-1",
                table: "w-full border-collapse mt-2",
                week: "mt-0.5",
                month_caption:
                  "flex items-center justify-center w-full bg-gray-50 dark:bg-gray-900/50",
                caption_label: "text-xs font-semibold text-center leading-none",
                weekday:
                  "w-[var(--cell-size)] min-w-[var(--cell-size)] text-center text-[0.65rem] text-muted-foreground",
                day: "text-[0.7rem]",
              }}
            />
          </div>
          {dateFilter.type && dateFilter.range && (
            <div className="border-t px-2 py-1.5">
              <Button variant="ghost" size="sm" className="w-full h-7 text-xs" onClick={clearDateFilter}>
                {t.dateFilter?.clear || "Clear filter"}
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function DataTableToolbar({
  t,
  dateFilter,
  tempSingleDate,
  setTempSingleDate,
  tempDateRange,
  setTempDateRange,
  dateFnsLocale,
  applyDateFilter,
  clearDateFilter,
  searchValue,
  onSearchChange,
  batchDeleting,
  onBatchDelete,
  handleExport,
  onImportOpen,
  editMode,
  hasUnsavedChanges,
  onSaveAllChanges,
  columnSettingsProps,
  onCreateOpen,
}: DataTableToolbarProps) {
  const { table } = columnSettingsProps

  return (
    <div className="flex items-center gap-2 px-0">
      {/* Date Filter - compact shadcn-style */}
      <DateFilterPopover
        t={t}
        dateFilter={dateFilter}
        tempDateRange={tempDateRange}
        setTempDateRange={setTempDateRange}
        dateFnsLocale={dateFnsLocale}
        applyDateFilter={applyDateFilter}
        clearDateFilter={clearDateFilter}
      />

      <SmartSearch
        value={searchValue}
        onChange={onSearchChange}
        placeholder={t.search}
      />

      <Label htmlFor="view-selector" className="sr-only">
        View
      </Label>
      <div className="flex items-center gap-1 lg:gap-2 ml-auto">
        {table.getFilteredSelectedRowModel().rows.length > 0 && (
          <Button
            variant="destructive"
            size="sm"
            className="h-9"
            onClick={onBatchDelete}
            disabled={batchDeleting}
          >
            <IconTrash />
            <span className="hidden lg:inline">{t.delete?.selected || "Delete Selected"}</span>
          </Button>
        )}
        <div className="hidden lg:block">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="bg-card h-9">
                <IconDownload />
                <span className="hidden lg:inline">{t.export}</span>
                <IconChevronDown className="hidden lg:inline" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleExport("csv")}>
                CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("xls")}>
                Excel (XLS)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("json")}>
                JSON
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport("sql")}>
                SQL
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onImportOpen}>
                <IconUpload className="mr-2 h-4 w-4" />
                {t.import}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {/* Save button - only show in edit mode */}
          {editMode && hasUnsavedChanges && (
            <Button
              variant="default"
              size="sm"
              className="bg-card text-foreground h-9 ml-2"
              onClick={async () => {
                try {
                  await onSaveAllChanges()
                } catch (e) {
                  console.error("Failed to save changes:", e)
                }
              }}
            >
              <IconDeviceFloppy className="h-4 w-4" />
              <span className="hidden lg:inline">{t.save || "Save"}</span>
            </Button>
          )}
        </div>
        <DataTableColumnSettings {...columnSettingsProps} />
        <Button variant="outline" size="sm" className="bg-card h-9" onClick={onCreateOpen}>
          <IconPlus />
          <span className="hidden lg:inline">{t.add}</span>
        </Button>
      </div>
    </div>
  )
}
