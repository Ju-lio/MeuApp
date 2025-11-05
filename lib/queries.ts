import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from './supabaseClient';
import type {
  ModuleDefinition,
  UserModule,
  Item,
  Category,
  Transaction,
  NewItem,
  NewTransaction,
  TransactionWithCategory,
  FinanceSummary,
} from '@/types';

// ============================================================================
// MODULES
// ============================================================================

export function useModulesDefinitions() {
  return useQuery({
    queryKey: ['modules-definitions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('modules_definitions')
        .select('*')
        .order('key');

      if (error) throw error;
      return data as ModuleDefinition[];
    },
  });
}

export function useUserModules(userId: string | undefined) {
  return useQuery({
    queryKey: ['user-modules', userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from('user_modules')
        .select('*')
        .eq('user_id', userId)
        .order('position');

      if (error) throw error;
      return data as UserModule[];
    },
    enabled: !!userId,
  });
}

export function useUpdateUserModule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      visible,
      position,
    }: {
      id: string;
      visible?: boolean;
      position?: number;
    }) => {
      const { data, error } = await supabase
        .from('user_modules')
        .update({ visible, position })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-modules'] });
    },
  });
}

// ============================================================================
// ITEMS
// ============================================================================

export function useItems(
  userId: string | undefined,
  moduleKey: string,
  date: string,
) {
  return useQuery({
    queryKey: ['items', userId, moduleKey, date],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('user_id', userId)
        .eq('module_key', moduleKey)
        .eq('date', date)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Item[];
    },
    enabled: !!userId,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (item: NewItem) => {
      const { data, error } = await supabase
        .from('items')
        .insert(item)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Item> & { id: string }) => {
      const { data, error } = await supabase
        .from('items')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('items').delete().eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
}

// ============================================================================
// CATEGORIES
// ============================================================================

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('description');

      if (error) throw error;
      return data as Category[];
    },
  });
}

// ============================================================================
// TRANSACTIONS
// ============================================================================

export function useTransactions(userId: string | undefined, date: string) {
  return useQuery({
    queryKey: ['transactions', userId, date],
    queryFn: async () => {
      if (!userId) return [];

      // Get month start and end from date
      const dateObj = new Date(date);
      const year = dateObj.getFullYear();
      const month = dateObj.getMonth();
      const startDate = new Date(year, month, 1).toISOString().split('T')[0];
      const endDate = new Date(year, month + 1, 0).toISOString().split('T')[0];

      const { data, error } = await supabase
        .from('transactions')
        .select('*, category:categories(*)')
        .eq('user_id', userId)
        .gte('date', startDate)
        .lte('date', endDate)
        .order('date', { ascending: false });

      if (error) throw error;
      return data as TransactionWithCategory[];
    },
    enabled: !!userId,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (transaction: NewTransaction) => {
      const { data, error } = await supabase
        .from('transactions')
        .insert(transaction)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

export function useUpdateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: Partial<Transaction> & { id: string }) => {
      const { data, error } = await supabase
        .from('transactions')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

export function calculateFinanceSummary(
  transactions: TransactionWithCategory[],
): FinanceSummary {
  const summary = transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === 'credit') {
        acc.totalCredit += Number(transaction.amount);
      } else {
        acc.totalDebit += Number(transaction.amount);
      }
      return acc;
    },
    { totalCredit: 0, totalDebit: 0, balance: 0 },
  );

  summary.balance = summary.totalCredit - summary.totalDebit;
  return summary;
}
