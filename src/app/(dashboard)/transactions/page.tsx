import { getTransactions } from '@/lib/actions/transactions'
import { TransactionDialog } from '@/components/transactions/transaction-dialog'
import { DeleteTransactionButton } from '@/components/transactions/delete-transaction-button'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TransactionFilters } from '@/components/transactions/transaction-filters'
import { Plus, Pencil } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/format'
import type { Transaction } from '@/types'

interface PageProps {
  searchParams: Promise<{
    month?: string
    year?: string
    category?: string
    type?: string
  }>
}

export default async function TransactionsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const now = new Date()
  const month = params.month ? parseInt(params.month) : now.getMonth() + 1
  const year = params.year ? parseInt(params.year) : now.getFullYear()

  const transactions = await getTransactions({
    month,
    year,
    category: params.category,
    type: params.type,
  })

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Transações</h1>
        <TransactionDialog
          trigger={
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-1" />
              Nova transação
            </Button>
          }
        />
      </div>

      <TransactionFilters
        month={month}
        year={year}
        selectedCategory={params.category ?? 'all'}
        selectedType={params.type ?? 'all'}
      />

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-slate-600">
            {transactions.length} transaç{transactions.length === 1 ? 'ão' : 'ões'} encontrada{transactions.length === 1 ? '' : 's'}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {transactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <p className="text-sm">Nenhuma transação encontrada.</p>
              <p className="text-xs mt-1">Adicione uma nova transação ou altere os filtros.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {transactions.map((t: Transaction) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium text-slate-800">{t.description}</p>
                      <Badge
                        variant={t.type === 'income' ? 'default' : 'secondary'}
                        className={`text-xs ${
                          t.type === 'income'
                            ? 'bg-green-100 text-green-700 hover:bg-green-100'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {t.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{formatDate(t.date)}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-bold whitespace-nowrap ${
                        t.type === 'income' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </span>
                    <div className="flex items-center gap-1">
                      <TransactionDialog
                        transaction={t}
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        }
                      />
                      <DeleteTransactionButton id={t.id} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
