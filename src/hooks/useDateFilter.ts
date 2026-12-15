import { useState, useMemo } from 'react'

export interface DateRange {
  start: string | null
  end: string | null
  active: boolean
}

export interface UseDateFilterOptions {
  items: any[]
  dateField?: string // e.g., 'date', 'created_at', 'invoice_date'
}

/**
 * Reusable date range filter hook for ERP modules
 * Usage: const { filteredItems, applyDateRange, clearDateRange, presets } = useDateFilter({ items, dateField })
 */
export const useDateFilter = ({
  items,
  dateField = 'date',
}: UseDateFilterOptions) => {
  const [range, setRange] = useState<DateRange>({
    start: null,
    end: null,
    active: false,
  })

  // Memoized filtered items based on date range
  const filteredItems = useMemo(() => {
    if (!range.start || !range.end || !items) return items

    const startDate = new Date(range.start)
    const endDate = new Date(range.end)
    endDate.setDate(endDate.getDate() + 1) // Include end date fully

    return items.filter((item) => {
      const itemDate = item[dateField]
      if (!itemDate) return true // Show items without a date field

      const itemDateObj = new Date(itemDate)
      return itemDateObj >= startDate && itemDateObj < endDate
    })
  }, [items, range, dateField])

  /** Apply a date range (start and end dates as YYYY-MM-DD strings) */
  const applyDateRange = (start: string, end: string) => {
    setRange({ start, end, active: true })
  }

  /** Clear the date range filter */
  const clearDateRange = () => {
    setRange({ start: null, end: null, active: false })
  }

  /** Preset date ranges */
  const presets = {
    today: () => {
      const today = new Date().toISOString().split('T')[0]
      applyDateRange(today, today)
    },
    thisMonth: () => {
      const now = new Date()
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
      const lastDay = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        0
      ).toISOString().split('T')[0]
      applyDateRange(firstDay, lastDay)
    },
    thisYear: () => {
      const now = new Date()
      applyDateRange(`${now.getFullYear()}-01-01`, `${now.getFullYear()}-12-31`)
    },
  }

  return {
    range,
    filteredItems,
    applyDateRange,
    clearDateRange,
    presets,
    isActive: range.active,
  }
}