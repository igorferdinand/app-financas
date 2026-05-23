import { getDashboardData } from '@/lib/actions/transactions'
import { SummaryCards } from '@/components/dashboard/summary-cards'
import { ExpensesChart } from '@/components/dashboard/expenses-chart'
import { RecentTransactions } from '@/components/dashboard/recent-transactions'
import { TransactionDialog } from '@/components/transactions/transaction-dialog'
import { Button } from '@/components/ui/button'
import { MonthSelector } from '@/components/dashboard/month-selector'
import { Plus } from 'lucide-react'
import { MONTHS } from '@/lib/format'

interface PageProps {
  searchParams: Promise<{ month?: string; year?: string }>
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const params = await searchParams
  const now = new Date()
  const month = params.month ? parseInt(params.month) : now.getMonth() + 1
  const year = params.year ? parseInt(params.year) : now.getFullYear()

  const { income, expenses, balance, expensesByCategory, transactions } =
    await getDashboardData(month, year)

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-500 text-sm">{MONTHS[month - 1]} {year}</p>
        </div>
        <div className="flex items-center gap-3">
          <MonthSelector month={month} year={year} />
          <TransactionDialog
            trigger={
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-1" />
                Nova transação
              </Button>
            }
          />
        </div>
      </div>

      <SummaryCards income={income} expenses={expenses} balance={balance} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpensesChart data={expensesByCategory} />
        <RecentTransactions transactions={transactions} />
      </div>
    </div>
  )
}
