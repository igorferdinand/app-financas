'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import type { TransactionFormData } from '@/types'

export async function getTransactions(filters?: {
  month?: number
  year?: number
  category?: string
  type?: string
}) {
  const supabase = await createClient()

  let query = supabase
    .from('transactions')
    .select('*')
    .order('date', { ascending: false })

  if (filters?.month && filters?.year) {
    const start = `${filters.year}-${String(filters.month).padStart(2, '0')}-01`
    const lastDay = new Date(filters.year, filters.month, 0).getDate()
    const end = `${filters.year}-${String(filters.month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`
    query = query.gte('date', start).lte('date', end)
  }

  if (filters?.category && filters.category !== 'all') {
    query = query.eq('category', filters.category)
  }

  if (filters?.type && filters.type !== 'all') {
    query = query.eq('type', filters.type)
  }

  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function createTransaction(formData: TransactionFormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Não autenticado')

  const { error } = await supabase.from('transactions').insert({
    ...formData,
    user_id: user.id,
    amount: Number(formData.amount),
  })

  if (error) throw error
  revalidatePath('/dashboard')
  revalidatePath('/transactions')
}

export async function updateTransaction(id: string, formData: TransactionFormData) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('transactions')
    .update({
      ...formData,
      amount: Number(formData.amount),
    })
    .eq('id', id)

  if (error) throw error
  revalidatePath('/dashboard')
  revalidatePath('/transactions')
}

export async function deleteTransaction(id: string) {
  const supabase = await createClient()

  const { error } = await supabase.from('transactions').delete().eq('id', id)

  if (error) throw error
  revalidatePath('/dashboard')
  revalidatePath('/transactions')
}

export async function getDashboardData(month: number, year: number) {
  const transactions = await getTransactions({ month, year })

  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const balance = income - expenses

  const expensesByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc: { name: string; value: number }[], t) => {
      const existing = acc.find((a) => a.name === t.category)
      if (existing) {
        existing.value += Number(t.amount)
      } else {
        acc.push({ name: t.category, value: Number(t.amount) })
      }
      return acc
    }, [])
    .sort((a: { name: string; value: number }, b: { name: string; value: number }) => b.value - a.value)

  return { income, expenses, balance, expensesByCategory, transactions }
}
