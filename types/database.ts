export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          display_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      modules_definitions: {
        Row: {
          id: string;
          key: string;
          title: string;
          description: string | null;
          icon: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          title: string;
          description?: string | null;
          icon?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          title?: string;
          description?: string | null;
          icon?: string | null;
          created_at?: string;
        };
      };
      user_modules: {
        Row: {
          id: string;
          user_id: string;
          module_key: string;
          visible: boolean;
          position: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          module_key: string;
          visible?: boolean;
          position?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          module_key?: string;
          visible?: boolean;
          position?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      items: {
        Row: {
          id: string;
          user_id: string;
          module_key: string;
          title: string;
          content: string | null;
          date: string;
          is_public: boolean;
          completed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          module_key: string;
          title: string;
          content?: string | null;
          date: string;
          is_public?: boolean;
          completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          module_key?: string;
          title?: string;
          content?: string | null;
          date?: string;
          is_public?: boolean;
          completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          code: string;
          description: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          description: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          code?: string;
          description?: string;
          created_at?: string;
        };
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          category_id: string | null;
          amount: number;
          type: 'debit' | 'credit';
          date: string;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          category_id?: string | null;
          amount: number;
          type: 'debit' | 'credit';
          date: string;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          category_id?: string | null;
          amount?: number;
          type?: 'debit' | 'credit';
          date?: string;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
