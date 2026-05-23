'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { createTransaction, updateTransaction } from '@/lib/actions/transactions'
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type Transaction,
  type TransactionType,
} from '@/types'

interface TransactionFormProps {
  transaction?: Transaction
  onSuccess: () => void
}

export function TransactionForm({ transaction, onSuccess }: TransactionFormProps) {
  const [isPending, startTransition] = useTransition()
  const [type, setType] = useState<TransactionType>(transaction?.type ?? 'expense')
  const [amount, setAmount] = useState(transaction?.amount?.toString() ?? '')
  const [description, setDescription] = useState(transaction?.description ?? '')
  const [category, setCategory] = useState(transaction?.category ?? '')
  const [date, setDate] = useState(
    transaction?.date ?? new Date().toISOString().split('T')[0]
  )

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  function handleTypeChange(newType: string) {
    setType(newType as TransactionType)
    setCategory('')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!category) {
      toast.error('Selecione uma categoria.')
      return
    }

    const formData = {
      type,
      amount: parseFloat(amount.replace(',', '.')),
      description,
      category,
      date,
    }

    if (isNaN(formData.amount) || formData.amount <= 0) {
      toast.error('Informe um valor válido.')
      return
    }

    startTransition(async () => {
      try {
        if (transaction) {
          await updateTransaction(transaction.id, formData)
          toast.success('Transação atualizada!')
        } else {
          await createTransaction(formData)
          toast.success('Transação adicionada!')
        }
        onSuccess()
      } catch {
        toast.error('Erro ao salvar transação. Tente novamente.')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label>Tipo</Label>
        <Tabs value={type} onValueChange={handleTypeChange}>
          <TabsList className="w-full">
            <TabsTrigger value="expense" className="flex-1">
              Despesa
            </TabsTrigger>
            <TabsTrigger value="income" className="flex-1">
              Receita
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Valor (R$)</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          min="0.01"
          placeholder="0,00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Input
          id="description"
          placeholder="Ex: Almoço, Salário..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Categoria</Label>
        <Select
          value={category}
          onValueChange={(value) => { if (value) setCategory(value) }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione a categoria" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Data</Label>
        <Input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {transaction ? 'Atualizar' : 'Adicionar'} transação
      </Button>
    </form>
  )
}
