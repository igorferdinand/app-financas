import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { formatCurrency } from '@/lib/format'

interface SummaryCardsProps {
  income: number
  expenses: number
  balance: number
}

export function SummaryCards({ income, expenses, balance }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card className="border-0 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-slate-600">Receitas</CardTitle>
          <div className="bg-green-100 p-2 rounded-lg">
            <TrendingUp className="h-4 w-4 text-green-600" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(income)}</p>
          <p className="text-xs text-slate-500 mt-1">Total do mês</p>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-slate-600">Despesas</CardTitle>
          <div className="bg-red-100 p-2 rounded-lg">
            <TrendingDown className="h-4 w-4 text-red-600" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(expenses)}</p>
          <p className="text-xs text-slate-500 mt-1">Total do mês</p>
        </CardContent>
      </Card>

      <Card className={`border-0 shadow-sm ${balance >= 0 ? 'bg-blue-50' : 'bg-red-50'}`}>
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium text-slate-600">Saldo</CardTitle>
          <div className={`p-2 rounded-lg ${balance >= 0 ? 'bg-blue-100' : 'bg-red-100'}`}>
            <Wallet className={`h-4 w-4 ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`} />
          </div>
        </CardHeader>
        <CardContent>
          <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
            {formatCurrency(balance)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Receitas - Despesas</p>
        </CardContent>
      </Card>
    </div>
  )
}
