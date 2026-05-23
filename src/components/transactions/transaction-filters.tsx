'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MONTHS } from '@/lib/format'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/types'

const ALL_CATEGORIES = [...new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])]

interface TransactionFiltersProps {
  month: number
  year: number
  selectedCategory: string
  selectedType: string
}

export function TransactionFilters({
  month,
  year,
  selectedCategory,
  selectedType,
}: TransactionFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function navigate(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString())
    Object.entries(updates).forEach(([k, v]) => {
      if (v === 'all') {
        params.delete(k)
      } else {
        params.set(k, v)
      }
    })
    router.push(`?${params.toString()}`)
  }

  const currentYear = new Date().getFullYear()
  const years = [currentYear - 1, currentYear, currentYear + 1]

  return (
    <div className="flex flex-wrap gap-2">
      <Select
        value={String(month)}
        onValueChange={(v) => { if (v) navigate({ month: v }) }}
      >
        <SelectTrigger className="w-36 bg-white border-slate-200">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {MONTHS.map((name, i) => (
            <SelectItem key={i + 1} value={String(i + 1)}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={String(year)}
        onValueChange={(v) => { if (v) navigate({ year: v }) }}
      >
        <SelectTrigger className="w-24 bg-white border-slate-200">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {years.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={selectedType}
        onValueChange={(v) => { if (v) navigate({ type: v }) }}
      >
        <SelectTrigger className="w-36 bg-white border-slate-200">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os tipos</SelectItem>
          <SelectItem value="income">Receitas</SelectItem>
          <SelectItem value="expense">Despesas</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={selectedCategory}
        onValueChange={(v) => { if (v) navigate({ category: v }) }}
      >
        <SelectTrigger className="w-44 bg-white border-slate-200">
          <SelectValue placeholder="Categoria" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas as categorias</SelectItem>
          {ALL_CATEGORIES.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
