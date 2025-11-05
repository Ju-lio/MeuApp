import { Database } from './database';

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ModuleDefinition =
  Database['public']['Tables']['modules_definitions']['Row'];
export type UserModule = Database['public']['Tables']['user_modules']['Row'];
export type Item = Database['public']['Tables']['items']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type Transaction = Database['public']['Tables']['transactions']['Row'];

export type NewItem = Database['public']['Tables']['items']['Insert'];
export type NewTransaction =
  Database['public']['Tables']['transactions']['Insert'];
export type UpdateUserModule =
  Database['public']['Tables']['user_modules']['Update'];

export interface ModuleWithVisibility extends ModuleDefinition {
  visible: boolean;
  position: number;
}

export interface TransactionWithCategory extends Transaction {
  category?: Category;
}

export interface FinanceSummary {
  totalCredit: number;
  totalDebit: number;
  balance: number;
}
