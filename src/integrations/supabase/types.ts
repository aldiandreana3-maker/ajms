export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      about_us: {
        Row: {
          content: string
          created_at: string | null
          display_order: number | null
          icon_name: string | null
          id: string
          is_active: boolean | null
          section_key: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          display_order?: number | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          section_key: string
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          display_order?: number | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          section_key?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      access_cards: {
        Row: {
          card_number: string
          card_type: string | null
          created_at: string | null
          created_by: string | null
          expires_at: string | null
          id: string
          issued_at: string | null
          ktp_photo_url: string | null
          notes: string | null
          payment_proof_url: string | null
          penghuni_id: string | null
          penghuni_name: string | null
          quantity_requested: number | null
          request_type: string | null
          status: Database["public"]["Enums"]["card_status"] | null
          surat_kuasa_url: string | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          card_number: string
          card_type?: string | null
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          ktp_photo_url?: string | null
          notes?: string | null
          payment_proof_url?: string | null
          penghuni_id?: string | null
          penghuni_name?: string | null
          quantity_requested?: number | null
          request_type?: string | null
          status?: Database["public"]["Enums"]["card_status"] | null
          surat_kuasa_url?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Update: {
          card_number?: string
          card_type?: string | null
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          ktp_photo_url?: string | null
          notes?: string | null
          payment_proof_url?: string | null
          penghuni_id?: string | null
          penghuni_name?: string | null
          quantity_requested?: number | null
          request_type?: string | null
          status?: Database["public"]["Enums"]["card_status"] | null
          surat_kuasa_url?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "access_cards_penghuni_id_fkey"
            columns: ["penghuni_id"]
            isOneToOne: false
            referencedRelation: "penghuni"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "access_cards_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_password_resets: {
        Row: {
          created_at: string
          id: string
          is_used: boolean | null
          reset_by: string
          user_email: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_used?: boolean | null
          reset_by: string
          user_email: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_used?: boolean | null
          reset_by?: string
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_gallery: {
        Row: {
          agent_id: string
          caption: string | null
          created_at: string | null
          display_order: number | null
          id: string
          image_url: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          caption?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_url: string
          updated_at?: string | null
        }
        Update: {
          agent_id?: string
          caption?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          image_url?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_gallery_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_units: {
        Row: {
          agent_id: string
          created_at: string | null
          id: string
          unit_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string | null
          id?: string
          unit_id: string
        }
        Update: {
          agent_id?: string
          created_at?: string | null
          id?: string
          unit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_units_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_units_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      agents: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          name: string
          office_location: string | null
          phone: string | null
          photo_url: string | null
          position: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          office_location?: string | null
          phone?: string | null
          photo_url?: string | null
          position: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          office_location?: string | null
          phone?: string | null
          photo_url?: string | null
          position?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      berita_acara_koreksi: {
        Row: {
          action_type: string
          applied: boolean
          attachment_url: string | null
          ba_number: string
          created_at: string
          id: string
          old_data: Json | null
          proposed_new_data: Json | null
          reason: string
          requested_by: string | null
          requested_by_name: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewed_by_name: string | null
          signature_url: string | null
          status: string
          target_record_id: string
          target_table: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_type?: string
          applied?: boolean
          attachment_url?: string | null
          ba_number: string
          created_at?: string
          id?: string
          old_data?: Json | null
          proposed_new_data?: Json | null
          reason: string
          requested_by?: string | null
          requested_by_name?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_by_name?: string | null
          signature_url?: string | null
          status?: string
          target_record_id: string
          target_table: string
          updated_at?: string
        }
        Update: {
          action_type?: string
          applied?: boolean
          attachment_url?: string | null
          ba_number?: string
          created_at?: string
          id?: string
          old_data?: Json | null
          proposed_new_data?: Json | null
          reason?: string
          requested_by?: string | null
          requested_by_name?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_by_name?: string | null
          signature_url?: string | null
          status?: string
          target_record_id?: string
          target_table?: string
          updated_at?: string
        }
        Relationships: []
      }
      bicycles: {
        Row: {
          brand: string
          code: string
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          owner_name: string | null
          photo_url: string | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand: string
          code: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          owner_name?: string | null
          photo_url?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string
        }
        Update: {
          brand?: string
          code?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          owner_name?: string | null
          photo_url?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bill_payments: {
        Row: {
          bill_id: string
          created_at: string | null
          id: string
          is_paid: boolean
          month_date: string
          month_label: string
          month_number: number
          paid_amount: number | null
          paid_at: string | null
          sc_amount: number
          sf_amount: number
          total_amount: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          bill_id: string
          created_at?: string | null
          id?: string
          is_paid?: boolean
          month_date: string
          month_label: string
          month_number: number
          paid_amount?: number | null
          paid_at?: string | null
          sc_amount?: number
          sf_amount?: number
          total_amount?: number
          updated_at?: string | null
        }
        Update: {
          bill_id?: string
          created_at?: string | null
          id?: string
          is_paid?: boolean
          month_date?: string
          month_label?: string
          month_number?: number
          paid_amount?: number | null
          paid_at?: string | null
          sc_amount?: number
          sf_amount?: number
          total_amount?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bill_payments_bill_id_fkey"
            columns: ["bill_id"]
            isOneToOne: false
            referencedRelation: "bills"
            referencedColumns: ["id"]
          },
        ]
      }
      bill_rates: {
        Row: {
          area_label: string
          area_sqm: number
          created_at: string | null
          id: string
          is_active: boolean | null
          monthly_amount: number | null
          monthly_sc: number | null
          monthly_sf: number | null
          quarterly_amount: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          area_label: string
          area_sqm: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          monthly_amount?: never
          monthly_sc?: number | null
          monthly_sf?: number | null
          quarterly_amount: number
          updated_at?: string | null
        }
        Update: {
          area_label?: string
          area_sqm?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          monthly_amount?: never
          monthly_sc?: number | null
          monthly_sf?: number | null
          quarterly_amount?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      bills: {
        Row: {
          amount: number
          bill_type: Database["public"]["Enums"]["bill_type"]
          billing_period: string
          created_at: string | null
          due_date: string
          id: string
          is_auto_generated: boolean | null
          notes: string | null
          paid_amount: number | null
          paid_at: string | null
          payment_status: Database["public"]["Enums"]["payment_status"] | null
          penghuni_id: string | null
          quarter_end: string | null
          quarter_label: string | null
          quarter_start: string | null
          sc_monthly: number | null
          sc_total: number | null
          sf_monthly: number | null
          sf_total: number | null
          total_amount: number | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          bill_type?: Database["public"]["Enums"]["bill_type"]
          billing_period: string
          created_at?: string | null
          due_date: string
          id?: string
          is_auto_generated?: boolean | null
          notes?: string | null
          paid_amount?: number | null
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          penghuni_id?: string | null
          quarter_end?: string | null
          quarter_label?: string | null
          quarter_start?: string | null
          sc_monthly?: number | null
          sc_total?: number | null
          sf_monthly?: number | null
          sf_total?: number | null
          total_amount?: number | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number
          bill_type?: Database["public"]["Enums"]["bill_type"]
          billing_period?: string
          created_at?: string | null
          due_date?: string
          id?: string
          is_auto_generated?: boolean | null
          notes?: string | null
          paid_amount?: number | null
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          penghuni_id?: string | null
          quarter_end?: string | null
          quarter_label?: string | null
          quarter_start?: string | null
          sc_monthly?: number | null
          sc_total?: number | null
          sf_monthly?: number | null
          sf_total?: number | null
          total_amount?: number | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bills_penghuni_id_fkey"
            columns: ["penghuni_id"]
            isOneToOne: false
            referencedRelation: "penghuni"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bills_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      broadcast_message_reads: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          message_id: string
          read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          message_id: string
          read_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          message_id?: string
          read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "broadcast_message_reads_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "broadcast_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      broadcast_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          sender_id: string
          sender_name: string | null
          target_type: string
          target_value: string[] | null
          title: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          sender_id: string
          sender_name?: string | null
          target_type?: string
          target_value?: string[] | null
          title: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          sender_id?: string
          sender_name?: string | null
          target_type?: string
          target_value?: string[] | null
          title?: string
        }
        Relationships: []
      }
      cashier_queues: {
        Row: {
          called_at: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          queue_date: string
          queue_number: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          called_at?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          queue_date?: string
          queue_number: string
          status?: string
          updated_at?: string
        }
        Update: {
          called_at?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          queue_date?: string
          queue_number?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      cashier_transaction_items: {
        Row: {
          bill_payment_id: string | null
          created_at: string
          id: string
          item_name: string
          price: number
          quantity: number
          total: number
          transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          bill_payment_id?: string | null
          created_at?: string
          id?: string
          item_name: string
          price?: number
          quantity?: number
          total?: number
          transaction_id?: string | null
        }
        Update: {
          bill_payment_id?: string | null
          created_at?: string
          id?: string
          item_name?: string
          price?: number
          quantity?: number
          total?: number
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cashier_transaction_items_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "cashier_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      cashier_transactions: {
        Row: {
          cashier_id: string | null
          coa_account_id: string | null
          created_at: string
          customer_name: string
          id: string
          journal_entry_id: string | null
          payment_method: string
          queue_id: string | null
          queue_number: string | null
          subtotal: number
          total_amount: number
          transaction_date: string
          transaction_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cashier_id?: string | null
          coa_account_id?: string | null
          created_at?: string
          customer_name: string
          id?: string
          journal_entry_id?: string | null
          payment_method?: string
          queue_id?: string | null
          queue_number?: string | null
          subtotal?: number
          total_amount?: number
          transaction_date?: string
          transaction_id: string
          updated_at?: string
        }
        Update: {
          cashier_id?: string | null
          coa_account_id?: string | null
          created_at?: string
          customer_name?: string
          id?: string
          journal_entry_id?: string | null
          payment_method?: string
          queue_id?: string | null
          queue_number?: string | null
          subtotal?: number
          total_amount?: number
          transaction_date?: string
          transaction_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cashier_transactions_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "cashier_queues"
            referencedColumns: ["id"]
          },
        ]
      }
      chart_of_accounts: {
        Row: {
          account_code: string
          account_name: string
          account_type: string
          created_at: string
          created_by: string | null
          current_balance: number
          description: string | null
          id: string
          is_active: boolean
          is_detail: boolean
          map_to_cash_flow: string | null
          map_to_neraca: string | null
          normal_balance: string
          opening_balance: number
          parent_id: string | null
          pos_budget: string | null
          sumber_dana: string | null
          up_level: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_code: string
          account_name: string
          account_type?: string
          created_at?: string
          created_by?: string | null
          current_balance?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_detail?: boolean
          map_to_cash_flow?: string | null
          map_to_neraca?: string | null
          normal_balance?: string
          opening_balance?: number
          parent_id?: string | null
          pos_budget?: string | null
          sumber_dana?: string | null
          up_level?: string | null
          updated_at?: string
        }
        Update: {
          account_code?: string
          account_name?: string
          account_type?: string
          created_at?: string
          created_by?: string | null
          current_balance?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_detail?: boolean
          map_to_cash_flow?: string | null
          map_to_neraca?: string | null
          normal_balance?: string
          opening_balance?: number
          parent_id?: string | null
          pos_budget?: string | null
          sumber_dana?: string | null
          up_level?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chart_of_accounts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          last_message: string | null
          last_message_at: string | null
          status: string
          unread_admin_count: number
          unread_user_count: number
          updated_at: string
          user_email: string | null
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_message?: string | null
          last_message_at?: string | null
          status?: string
          unread_admin_count?: number
          unread_user_count?: number
          updated_at?: string
          user_email?: string | null
          user_id: string
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          last_message?: string | null
          last_message_at?: string | null
          status?: string
          unread_admin_count?: number
          unread_user_count?: number
          updated_at?: string
          user_email?: string | null
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      chat_knowledge_base: {
        Row: {
          answer: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          keywords: string[]
          question: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          keywords?: string[]
          question: string
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          keywords?: string[]
          question?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          is_read: boolean
          message_type: string
          sender_id: string | null
          sender_name: string | null
          sender_role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          is_read?: boolean
          message_type?: string
          sender_id?: string | null
          sender_name?: string | null
          sender_role?: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          is_read?: boolean
          message_type?: string
          sender_id?: string | null
          sender_name?: string | null
          sender_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      coa_audit_log: {
        Row: {
          account_id: string | null
          action: string
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          action: string
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
        }
        Update: {
          account_id?: string | null
          action?: string
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "coa_audit_log_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_tenants: {
        Row: {
          business_name: string
          business_type: string | null
          created_at: string | null
          email: string | null
          id: string
          is_active: boolean | null
          lease_end: string | null
          lease_start: string | null
          owner_name: string | null
          phone: string | null
          unit_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          business_name: string
          business_type?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          lease_end?: string | null
          lease_start?: string | null
          owner_name?: string | null
          phone?: string | null
          unit_id?: string | null
          updated_at?: string | null
        }
        Update: {
          business_name?: string
          business_type?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean | null
          lease_end?: string | null
          lease_start?: string | null
          owner_name?: string | null
          phone?: string | null
          unit_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commercial_tenants_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      dashboard_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          setting_key: string
          setting_value: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key: string
          setting_value?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      data_token_history: {
        Row: {
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          data_token_id: string | null
          id: string
          new_catatan: string | null
          new_status: string | null
          old_catatan: string | null
          old_status: string | null
          unit_number: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          data_token_id?: string | null
          id?: string
          new_catatan?: string | null
          new_status?: string | null
          old_catatan?: string | null
          old_status?: string | null
          unit_number: string
        }
        Update: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          data_token_id?: string | null
          id?: string
          new_catatan?: string | null
          new_status?: string | null
          old_catatan?: string | null
          old_status?: string | null
          unit_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "data_token_history_data_token_id_fkey"
            columns: ["data_token_id"]
            isOneToOne: false
            referencedRelation: "data_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
      data_tokens: {
        Row: {
          atas_nama: string | null
          catatan: string | null
          created_at: string
          created_by: string | null
          floor: number
          id: string
          kwh_id: string | null
          no_wa: string | null
          sisa_kwh: number | null
          status: string | null
          tanggal_bypass: string | null
          tanggal_normalisasi: string | null
          tower: string
          unit_no: number
          unit_number: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          atas_nama?: string | null
          catatan?: string | null
          created_at?: string
          created_by?: string | null
          floor: number
          id?: string
          kwh_id?: string | null
          no_wa?: string | null
          sisa_kwh?: number | null
          status?: string | null
          tanggal_bypass?: string | null
          tanggal_normalisasi?: string | null
          tower: string
          unit_no: number
          unit_number: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          atas_nama?: string | null
          catatan?: string | null
          created_at?: string
          created_by?: string | null
          floor?: number
          id?: string
          kwh_id?: string | null
          no_wa?: string | null
          sisa_kwh?: number | null
          status?: string | null
          tanggal_bypass?: string | null
          tanggal_normalisasi?: string | null
          tower?: string
          unit_no?: number
          unit_number?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      electric_meters: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          install_date: string | null
          kwh_balance: number
          meter_number: string
          meter_status: string
          meter_type: string
          penghuni_name: string | null
          price_per_kwh: number
          unit_id: string | null
          unit_number: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          install_date?: string | null
          kwh_balance?: number
          meter_number: string
          meter_status?: string
          meter_type?: string
          penghuni_name?: string | null
          price_per_kwh?: number
          unit_id?: string | null
          unit_number: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          install_date?: string | null
          kwh_balance?: number
          meter_number?: string
          meter_status?: string
          meter_type?: string
          penghuni_name?: string | null
          price_per_kwh?: number
          unit_id?: string | null
          unit_number?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "electric_meters_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      electric_transactions: {
        Row: {
          balance_after: number
          balance_before: number
          created_at: string
          id: string
          kwh_amount: number
          meter_id: string | null
          meter_number: string
          nominal: number
          notes: string | null
          operator_id: string | null
          operator_name: string | null
          penghuni_name: string | null
          price_per_kwh: number
          transaction_date: string
          unit_id: string | null
          unit_number: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          balance_after?: number
          balance_before?: number
          created_at?: string
          id?: string
          kwh_amount: number
          meter_id?: string | null
          meter_number: string
          nominal: number
          notes?: string | null
          operator_id?: string | null
          operator_name?: string | null
          penghuni_name?: string | null
          price_per_kwh: number
          transaction_date?: string
          unit_id?: string | null
          unit_number: string
          updated_at?: string
        }
        Update: {
          balance_after?: number
          balance_before?: number
          created_at?: string
          id?: string
          kwh_amount?: number
          meter_id?: string | null
          meter_number?: string
          nominal?: number
          notes?: string | null
          operator_id?: string | null
          operator_name?: string | null
          penghuni_name?: string | null
          price_per_kwh?: number
          transaction_date?: string
          unit_id?: string | null
          unit_number?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "electric_transactions_meter_id_fkey"
            columns: ["meter_id"]
            isOneToOne: false
            referencedRelation: "electric_meters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "electric_transactions_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_attendance: {
        Row: {
          attendance_date: string
          check_in_latitude: number | null
          check_in_location_name: string | null
          check_in_longitude: number | null
          check_in_photo_url: string | null
          check_in_time: string | null
          check_out_latitude: number | null
          check_out_location_name: string | null
          check_out_longitude: number | null
          check_out_photo_url: string | null
          check_out_time: string | null
          created_at: string
          id: string
          notes: string | null
          shift_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendance_date?: string
          check_in_latitude?: number | null
          check_in_location_name?: string | null
          check_in_longitude?: number | null
          check_in_photo_url?: string | null
          check_in_time?: string | null
          check_out_latitude?: number | null
          check_out_location_name?: string | null
          check_out_longitude?: number | null
          check_out_photo_url?: string | null
          check_out_time?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          shift_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendance_date?: string
          check_in_latitude?: number | null
          check_in_location_name?: string | null
          check_in_longitude?: number | null
          check_in_photo_url?: string | null
          check_in_time?: string | null
          check_out_latitude?: number | null
          check_out_location_name?: string | null
          check_out_longitude?: number | null
          check_out_photo_url?: string | null
          check_out_time?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          shift_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_attendance_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shift_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_biodata: {
        Row: {
          address: string | null
          avatar_url: string | null
          bank_account_number: string | null
          bank_name: string | null
          birth_date: string | null
          birth_place: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          avatar_url?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          birth_date?: string | null
          birth_place?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          birth_date?: string | null
          birth_place?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      employee_leaves: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          end_date: string
          id: string
          leave_type: string
          notes: string | null
          reason: string | null
          start_date: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          end_date: string
          id?: string
          leave_type?: string
          notes?: string | null
          reason?: string | null
          start_date: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          end_date?: string
          id?: string
          leave_type?: string
          notes?: string | null
          reason?: string | null
          start_date?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      employee_overtimes: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          end_time: string
          hours: number | null
          id: string
          notes: string | null
          overtime_date: string
          reason: string | null
          start_time: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          end_time: string
          hours?: never
          id?: string
          notes?: string | null
          overtime_date: string
          reason?: string | null
          start_time: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          end_time?: string
          hours?: never
          id?: string
          notes?: string | null
          overtime_date?: string
          reason?: string | null
          start_time?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      employee_payroll: {
        Row: {
          allowance: number
          base_salary: number
          created_at: string
          created_by: string | null
          deductions: number
          employee_name: string
          id: string
          notes: string | null
          period_month: number
          period_year: number
          total_attendance: number
          total_leaves: number
          total_overtimes: number
          total_permits: number
          total_salary: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowance?: number
          base_salary?: number
          created_at?: string
          created_by?: string | null
          deductions?: number
          employee_name: string
          id?: string
          notes?: string | null
          period_month: number
          period_year: number
          total_attendance?: number
          total_leaves?: number
          total_overtimes?: number
          total_permits?: number
          total_salary?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          allowance?: number
          base_salary?: number
          created_at?: string
          created_by?: string | null
          deductions?: number
          employee_name?: string
          id?: string
          notes?: string | null
          period_month?: number
          period_year?: number
          total_attendance?: number
          total_leaves?: number
          total_overtimes?: number
          total_permits?: number
          total_salary?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      employee_permits: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          document_url: string | null
          id: string
          notes: string | null
          permit_date: string
          permit_type: string
          reason: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          document_url?: string | null
          id?: string
          notes?: string | null
          permit_date: string
          permit_type?: string
          reason: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          document_url?: string | null
          id?: string
          notes?: string | null
          permit_date?: string
          permit_type?: string
          reason?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      employee_shift_schedules: {
        Row: {
          created_at: string
          created_by: string | null
          employee_name: string | null
          id: string
          notes: string | null
          schedule_date: string
          shift_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          employee_name?: string | null
          id?: string
          notes?: string | null
          schedule_date: string
          shift_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          employee_name?: string | null
          id?: string
          notes?: string | null
          schedule_date?: string
          shift_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_shift_schedules_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shift_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string | null
          description: string
          expense_date: string
          id: string
          receipt_url: string | null
          recorded_by: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string | null
          description: string
          expense_date: string
          id?: string
          receipt_url?: string | null
          recorded_by?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string | null
          description?: string
          expense_date?: string
          id?: string
          receipt_url?: string | null
          recorded_by?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      facilities: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          floor_location: string | null
          icon_name: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          name: string
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          floor_location?: string | null
          icon_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          floor_location?: string | null
          icon_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      field_inspections: {
        Row: {
          completed_by: string | null
          completed_by_name: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          finding_description: string
          id: string
          photo_after_url: string | null
          photo_before_url: string | null
          unit_id: string | null
          unit_number: string
          updated_at: string
          work_status: string
        }
        ComputedFields: never
        Insert: {
          completed_by?: string | null
          completed_by_name?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          finding_description: string
          id?: string
          photo_after_url?: string | null
          photo_before_url?: string | null
          unit_id?: string | null
          unit_number: string
          updated_at?: string
          work_status?: string
        }
        Update: {
          completed_by?: string | null
          completed_by_name?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          finding_description?: string
          id?: string
          photo_after_url?: string | null
          photo_before_url?: string | null
          unit_id?: string | null
          unit_number?: string
          updated_at?: string
          work_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "field_inspections_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      finance_audit_log: {
        Row: {
          action: string
          changed_by: string | null
          changed_by_name: string | null
          changed_by_role: string | null
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          reason: string | null
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_by?: string | null
          changed_by_name?: string | null
          changed_by_role?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          reason?: string | null
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          changed_by?: string | null
          changed_by_name?: string | null
          changed_by_role?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          reason?: string | null
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      foreign_guest_reports: {
        Row: {
          birth_date: string
          birth_place: string
          check_in_date: string
          check_out_date: string
          created_at: string | null
          full_name: string
          gender: string
          id: string
          nationality: string
          passport_expiry: string
          passport_number: string
          passport_photo_url: string | null
          penghuni_name: string | null
          recorded_by: string | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          birth_date: string
          birth_place: string
          check_in_date: string
          check_out_date: string
          created_at?: string | null
          full_name: string
          gender: string
          id?: string
          nationality: string
          passport_expiry: string
          passport_number: string
          passport_photo_url?: string | null
          penghuni_name?: string | null
          recorded_by?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Update: {
          birth_date?: string
          birth_place?: string
          check_in_date?: string
          check_out_date?: string
          created_at?: string | null
          full_name?: string
          gender?: string
          id?: string
          nationality?: string
          passport_expiry?: string
          passport_number?: string
          passport_photo_url?: string | null
          penghuni_name?: string | null
          recorded_by?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "foreign_guest_reports_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      goods_movement: {
        Row: {
          carrier_id: string | null
          carrier_name: string | null
          created_at: string | null
          id: string
          item_description: string
          ktp_photo_url: string | null
          movement_type: string
          penghuni_id: string | null
          penghuni_name: string | null
          phone: string | null
          photo_url: string | null
          qr_code: string | null
          quantity: number | null
          recorded_by: string | null
          rental_status: string | null
          unit_id: string | null
          unit_number: string | null
        }
        ComputedFields: never
        Insert: {
          carrier_id?: string | null
          carrier_name?: string | null
          created_at?: string | null
          id?: string
          item_description: string
          ktp_photo_url?: string | null
          movement_type: string
          penghuni_id?: string | null
          penghuni_name?: string | null
          phone?: string | null
          photo_url?: string | null
          qr_code?: string | null
          quantity?: number | null
          recorded_by?: string | null
          rental_status?: string | null
          unit_id?: string | null
          unit_number?: string | null
        }
        Update: {
          carrier_id?: string | null
          carrier_name?: string | null
          created_at?: string | null
          id?: string
          item_description?: string
          ktp_photo_url?: string | null
          movement_type?: string
          penghuni_id?: string | null
          penghuni_name?: string | null
          phone?: string | null
          photo_url?: string | null
          qr_code?: string | null
          quantity?: number | null
          recorded_by?: string | null
          rental_status?: string | null
          unit_id?: string | null
          unit_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goods_movement_penghuni_id_fkey"
            columns: ["penghuni_id"]
            isOneToOne: false
            referencedRelation: "penghuni"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_movement_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      goods_receipt_items: {
        Row: {
          created_at: string
          grn_id: string | null
          id: string
          item_name: string
          notes: string | null
          quantity_ordered: number | null
          quantity_received: number
          unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grn_id?: string | null
          id?: string
          item_name: string
          notes?: string | null
          quantity_ordered?: number | null
          quantity_received?: number
          unit?: string
        }
        Update: {
          created_at?: string
          grn_id?: string | null
          id?: string
          item_name?: string
          notes?: string | null
          quantity_ordered?: number | null
          quantity_received?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "goods_receipt_items_grn_id_fkey"
            columns: ["grn_id"]
            isOneToOne: false
            referencedRelation: "goods_receipts"
            referencedColumns: ["id"]
          },
        ]
      }
      goods_receipts: {
        Row: {
          condition_notes: string | null
          created_at: string
          grn_number: string
          id: string
          photo_url: string | null
          po_id: string | null
          po_number: string | null
          receipt_date: string
          received_by: string | null
          received_by_name: string | null
          status: string
          supplier_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          condition_notes?: string | null
          created_at?: string
          grn_number: string
          id?: string
          photo_url?: string | null
          po_id?: string | null
          po_number?: string | null
          receipt_date?: string
          received_by?: string | null
          received_by_name?: string | null
          status?: string
          supplier_name?: string | null
          updated_at?: string
        }
        Update: {
          condition_notes?: string | null
          created_at?: string
          grn_number?: string
          id?: string
          photo_url?: string | null
          po_id?: string | null
          po_number?: string | null
          receipt_date?: string
          received_by?: string | null
          received_by_name?: string | null
          status?: string
          supplier_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      housekeeping_tasks: {
        Row: {
          area_name: string
          assigned_to: string | null
          completed_at: string | null
          completed_by: string | null
          completed_by_name: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          id: string
          notes: string | null
          photo_url: string | null
          status: string
          task_date: string
          task_description: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area_name: string
          assigned_to?: string | null
          completed_at?: string | null
          completed_by?: string | null
          completed_by_name?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          notes?: string | null
          photo_url?: string | null
          status?: string
          task_date?: string
          task_description: string
          updated_at?: string
        }
        Update: {
          area_name?: string
          assigned_to?: string | null
          completed_at?: string | null
          completed_by?: string | null
          completed_by_name?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          id?: string
          notes?: string | null
          photo_url?: string | null
          status?: string
          task_date?: string
          task_description?: string
          updated_at?: string
        }
        Relationships: []
      }
      journal_entries: {
        Row: {
          created_at: string
          created_by: string | null
          description: string
          entry_date: string
          entry_number: string
          id: string
          is_posted: boolean
          posted_at: string | null
          posted_by: string | null
          reference_number: string | null
          total_credit: number
          total_debit: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description: string
          entry_date?: string
          entry_number: string
          id?: string
          is_posted?: boolean
          posted_at?: string | null
          posted_by?: string | null
          reference_number?: string | null
          total_credit?: number
          total_debit?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string
          entry_date?: string
          entry_number?: string
          id?: string
          is_posted?: boolean
          posted_at?: string | null
          posted_by?: string | null
          reference_number?: string | null
          total_credit?: number
          total_debit?: number
          updated_at?: string
        }
        Relationships: []
      }
      journal_entry_lines: {
        Row: {
          account_id: string
          created_at: string
          credit_amount: number
          debit_amount: number
          description: string | null
          id: string
          journal_entry_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
          credit_amount?: number
          debit_amount?: number
          description?: string | null
          id?: string
          journal_entry_id: string
        }
        Update: {
          account_id?: string
          created_at?: string
          credit_amount?: number
          debit_amount?: number
          description?: string | null
          id?: string
          journal_entry_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_entry_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_entry_lines_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      keluhan: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string
          handled_by: string | null
          id: string
          penghuni_id: string | null
          penghuni_name: string | null
          phone: string | null
          photo_url: string | null
          response: string | null
          status: Database["public"]["Enums"]["complaint_status"] | null
          subject: string
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description: string
          handled_by?: string | null
          id?: string
          penghuni_id?: string | null
          penghuni_name?: string | null
          phone?: string | null
          photo_url?: string | null
          response?: string | null
          status?: Database["public"]["Enums"]["complaint_status"] | null
          subject: string
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string
          handled_by?: string | null
          id?: string
          penghuni_id?: string | null
          penghuni_name?: string | null
          phone?: string | null
          photo_url?: string | null
          response?: string | null
          status?: Database["public"]["Enums"]["complaint_status"] | null
          subject?: string
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "keluhan_penghuni_id_fkey"
            columns: ["penghuni_id"]
            isOneToOne: false
            referencedRelation: "penghuni"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "keluhan_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      news: {
        Row: {
          author_id: string | null
          content: string
          created_at: string | null
          id: string
          image_url: string | null
          published_at: string | null
          scheduled_at: string | null
          status: Database["public"]["Enums"]["news_status"] | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          published_at?: string | null
          scheduled_at?: string | null
          status?: Database["public"]["Enums"]["news_status"] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          published_at?: string | null
          scheduled_at?: string | null
          status?: Database["public"]["Enums"]["news_status"] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      npp_election_datasets: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          owner_aliases: NonNullable<Json>
          records: NonNullable<Json>
          source_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          owner_aliases?: NonNullable<Json>
          records?: NonNullable<Json>
          source_name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          owner_aliases?: NonNullable<Json>
          records?: NonNullable<Json>
          source_name?: string
        }
        Relationships: []
      }
      packages: {
        Row: {
          courier: string
          created_at: string
          id: string
          item_name: string
          item_type: string
          notes: string | null
          owner_name: string
          photo_url: string | null
          picked_up_at: string | null
          picked_up_by: string | null
          picked_up_by_name: string | null
          recorded_by: string | null
          recorded_by_name: string | null
          status: string
          unit_id: string | null
          unit_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          courier: string
          created_at?: string
          id?: string
          item_name: string
          item_type: string
          notes?: string | null
          owner_name: string
          photo_url?: string | null
          picked_up_at?: string | null
          picked_up_by?: string | null
          picked_up_by_name?: string | null
          recorded_by?: string | null
          recorded_by_name?: string | null
          status?: string
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string
        }
        Update: {
          courier?: string
          created_at?: string
          id?: string
          item_name?: string
          item_type?: string
          notes?: string | null
          owner_name?: string
          photo_url?: string | null
          picked_up_at?: string | null
          picked_up_by?: string | null
          picked_up_by_name?: string | null
          recorded_by?: string | null
          recorded_by_name?: string | null
          status?: string
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "packages_picked_up_by_fkey"
            columns: ["picked_up_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "packages_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "packages_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      parking_payment_history: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          nominal: number
          notes: string | null
          owner_name: string | null
          payment_date: string | null
          payment_method: string | null
          payment_proof_url: string | null
          period_date: string
          period_label: string
          period_month: number
          period_year: number
          subscription_id: string | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string
          vehicle_number: string | null
          verification_status: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          nominal?: number
          notes?: string | null
          owner_name?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          period_date: string
          period_label: string
          period_month: number
          period_year: number
          subscription_id?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string
          vehicle_number?: string | null
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          nominal?: number
          notes?: string | null
          owner_name?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          period_date?: string
          period_label?: string
          period_month?: number
          period_year?: number
          subscription_id?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string
          vehicle_number?: string | null
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      parking_subscriptions: {
        Row: {
          admin_notes: string | null
          agent_name: string | null
          created_at: string | null
          created_by: string | null
          end_date: string | null
          id: string
          is_active: boolean | null
          ktp_photo_url: string | null
          member_card: string | null
          monthly_fee: number | null
          payment_proof_url: string | null
          penghuni_id: string | null
          penghuni_name: string | null
          period_type: string | null
          phone: string | null
          receipt_photo_url: string | null
          rental_agreement_url: string | null
          rental_status: string | null
          request_type: string | null
          start_date: string
          stnk_photo_url: string | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
          vehicle_brand: string | null
          vehicle_color: string | null
          vehicle_number: string
          vehicle_type: string
          verification_status: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          agent_name?: string | null
          created_at?: string | null
          created_by?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          ktp_photo_url?: string | null
          member_card?: string | null
          monthly_fee?: number | null
          payment_proof_url?: string | null
          penghuni_id?: string | null
          penghuni_name?: string | null
          period_type?: string | null
          phone?: string | null
          receipt_photo_url?: string | null
          rental_agreement_url?: string | null
          rental_status?: string | null
          request_type?: string | null
          start_date: string
          stnk_photo_url?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
          vehicle_brand?: string | null
          vehicle_color?: string | null
          vehicle_number: string
          vehicle_type: string
          verification_status?: string | null
        }
        Update: {
          admin_notes?: string | null
          agent_name?: string | null
          created_at?: string | null
          created_by?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          ktp_photo_url?: string | null
          member_card?: string | null
          monthly_fee?: number | null
          payment_proof_url?: string | null
          penghuni_id?: string | null
          penghuni_name?: string | null
          period_type?: string | null
          phone?: string | null
          receipt_photo_url?: string | null
          rental_agreement_url?: string | null
          rental_status?: string | null
          request_type?: string | null
          start_date?: string
          stnk_photo_url?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
          vehicle_brand?: string | null
          vehicle_color?: string | null
          vehicle_number?: string
          vehicle_type?: string
          verification_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parking_subscriptions_penghuni_id_fkey"
            columns: ["penghuni_id"]
            isOneToOne: false
            referencedRelation: "penghuni"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parking_subscriptions_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      password_reset_requests: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          notes: string | null
          processed_at: string | null
          processed_by: string | null
          requested_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          notes?: string | null
          processed_at?: string | null
          processed_by?: string | null
          requested_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          notes?: string | null
          processed_at?: string | null
          processed_by?: string | null
          requested_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      penghuni: {
        Row: {
          address: string | null
          created_at: string | null
          email: string | null
          full_name: string
          id: string
          is_active: boolean | null
          is_hidden: boolean
          is_owner: boolean | null
          ktp_number: string | null
          move_in_date: string | null
          move_out_date: string | null
          phone: string | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string | null
          email?: string | null
          full_name: string
          id?: string
          is_active?: boolean | null
          is_hidden?: boolean
          is_owner?: boolean | null
          ktp_number?: string | null
          move_in_date?: string | null
          move_out_date?: string | null
          phone?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string
          id?: string
          is_active?: boolean | null
          is_hidden?: boolean
          is_owner?: boolean | null
          ktp_number?: string | null
          move_in_date?: string | null
          move_out_date?: string | null
          phone?: string | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "penghuni_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      penghuni_update_history: {
        Row: {
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          full_name: string | null
          id: string
          new_data: Json | null
          old_data: Json | null
          penghuni_update_id: string | null
          unit_number: string | null
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          penghuni_update_id?: string | null
          unit_number?: string | null
        }
        Update: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          penghuni_update_id?: string | null
          unit_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "penghuni_update_history_penghuni_update_id_fkey"
            columns: ["penghuni_update_id"]
            isOneToOne: false
            referencedRelation: "penghuni_updates"
            referencedColumns: ["id"]
          },
        ]
      }
      penghuni_updates: {
        Row: {
          balita_name: string | null
          created_at: string
          declaration_accepted: boolean
          email: string | null
          emergency_name: string | null
          emergency_phone: string | null
          emergency_relation: string | null
          full_name: string
          health_name: string | null
          health_note: string | null
          ibu_hamil_name: string | null
          id: string
          lama_tinggal: string | null
          lansia_name: string | null
          last_updated_at: string | null
          other_condition_note: string | null
          owner_agent_name: string | null
          penghuni_status: string | null
          phone: string | null
          special_conditions: string[]
          status: string
          tower: string | null
          unit_number: string
          updated_at: string
          updated_by: string | null
          updated_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          balita_name?: string | null
          created_at?: string
          declaration_accepted?: boolean
          email?: string | null
          emergency_name?: string | null
          emergency_phone?: string | null
          emergency_relation?: string | null
          full_name: string
          health_name?: string | null
          health_note?: string | null
          ibu_hamil_name?: string | null
          id?: string
          lama_tinggal?: string | null
          lansia_name?: string | null
          last_updated_at?: string | null
          other_condition_note?: string | null
          owner_agent_name?: string | null
          penghuni_status?: string | null
          phone?: string | null
          special_conditions?: string[]
          status?: string
          tower?: string | null
          unit_number: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
        }
        Update: {
          balita_name?: string | null
          created_at?: string
          declaration_accepted?: boolean
          email?: string | null
          emergency_name?: string | null
          emergency_phone?: string | null
          emergency_relation?: string | null
          full_name?: string
          health_name?: string | null
          health_note?: string | null
          ibu_hamil_name?: string | null
          id?: string
          lama_tinggal?: string | null
          lansia_name?: string | null
          last_updated_at?: string | null
          other_condition_note?: string | null
          owner_agent_name?: string | null
          penghuni_status?: string | null
          phone?: string | null
          special_conditions?: string[]
          status?: string
          tower?: string | null
          unit_number?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_name?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          is_active: boolean | null
          phone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          is_active?: boolean | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      purchase_order_items: {
        Row: {
          created_at: string
          id: string
          item_name: string
          po_id: string | null
          price: number
          quantity: number
          total: number
          unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_name: string
          po_id?: string | null
          price?: number
          quantity?: number
          total?: number
          unit?: string
        }
        Update: {
          created_at?: string
          id?: string
          item_name?: string
          po_id?: string | null
          price?: number
          quantity?: number
          total?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_items_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          created_at: string
          created_by: string | null
          expected_date: string | null
          id: string
          notes: string | null
          order_date: string
          po_number: string
          pr_id: string | null
          pr_number: string | null
          status: string
          subtotal: number
          supplier_id: string | null
          supplier_name: string | null
          tax: number
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          expected_date?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          po_number: string
          pr_id?: string | null
          pr_number?: string | null
          status?: string
          subtotal?: number
          supplier_id?: string | null
          supplier_name?: string | null
          tax?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          expected_date?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          po_number?: string
          pr_id?: string | null
          pr_number?: string | null
          status?: string
          subtotal?: number
          supplier_id?: string | null
          supplier_name?: string | null
          tax?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      purchase_request_items: {
        Row: {
          created_at: string
          estimated_price: number | null
          id: string
          item_name: string
          notes: string | null
          pr_id: string | null
          quantity: number
          unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estimated_price?: number | null
          id?: string
          item_name: string
          notes?: string | null
          pr_id?: string | null
          quantity?: number
          unit?: string
        }
        Update: {
          created_at?: string
          estimated_price?: number | null
          id?: string
          item_name?: string
          notes?: string | null
          pr_id?: string | null
          quantity?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_request_items_pr_id_fkey"
            columns: ["pr_id"]
            isOneToOne: false
            referencedRelation: "purchase_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_requests: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          description: string | null
          id: string
          needed_date: string | null
          notes: string | null
          pr_number: string
          priority: string
          requester_division: string
          requester_id: string | null
          requester_name: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          description?: string | null
          id?: string
          needed_date?: string | null
          notes?: string | null
          pr_number: string
          priority?: string
          requester_division: string
          requester_id?: string | null
          requester_name?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          description?: string | null
          id?: string
          needed_date?: string | null
          notes?: string | null
          pr_number?: string
          priority?: string
          requester_division?: string
          requester_id?: string | null
          requester_name?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      reconciliations: {
        Row: {
          account_id: string
          actual_balance: number
          created_at: string
          created_by: string | null
          difference: number
          id: string
          notes: string | null
          period_date: string
          period_label: string
          reconciled_at: string | null
          reconciled_by: string | null
          status: string
          system_balance: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          actual_balance?: number
          created_at?: string
          created_by?: string | null
          difference?: number
          id?: string
          notes?: string | null
          period_date: string
          period_label: string
          reconciled_at?: string | null
          reconciled_by?: string | null
          status?: string
          system_balance?: number
          updated_at?: string
        }
        Update: {
          account_id?: string
          actual_balance?: number
          created_at?: string
          created_by?: string | null
          difference?: number
          id?: string
          notes?: string | null
          period_date?: string
          period_label?: string
          reconciled_at?: string | null
          reconciled_by?: string | null
          status?: string
          system_balance?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reconciliations_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "chart_of_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      security_patrols: {
        Row: {
          created_at: string
          id: string
          location: string
          notes: string | null
          officer_id: string | null
          officer_name: string | null
          patrol_date: string
          patrol_time: string
          photo_url: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          location: string
          notes?: string | null
          officer_id?: string | null
          officer_name?: string | null
          patrol_date?: string
          patrol_time?: string
          photo_url?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          location?: string
          notes?: string | null
          officer_id?: string | null
          officer_name?: string | null
          patrol_date?: string
          patrol_time?: string
          photo_url?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      service_print_archives: {
        Row: {
          body_text: string
          footer_text: string
          header_text: string
          id: string
          orientation: string
          service_key: string
          title: string
          unit_number: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          body_text?: string
          footer_text?: string
          header_text?: string
          id?: string
          orientation?: string
          service_key: string
          title?: string
          unit_number: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body_text?: string
          footer_text?: string
          header_text?: string
          id?: string
          orientation?: string
          service_key?: string
          title?: string
          unit_number?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      shift_definitions: {
        Row: {
          color: string
          created_at: string
          created_by: string | null
          end_time: string
          id: string
          is_active: boolean
          is_default: boolean
          late_tolerance_minutes: number
          name: string
          start_time: string
          updated_at: string
          working_days: number[]
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          created_by?: string | null
          end_time: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          late_tolerance_minutes?: number
          name: string
          start_time: string
          updated_at?: string
          working_days?: number[]
        }
        Update: {
          color?: string
          created_at?: string
          created_by?: string | null
          end_time?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          late_tolerance_minutes?: number
          name?: string
          start_time?: string
          updated_at?: string
          working_days?: number[]
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          address: string | null
          category: string | null
          contact_person: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          npwp: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          category?: string | null
          contact_person?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          npwp?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          category?: string | null
          contact_person?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          npwp?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      system_activation: {
        Row: {
          activated_at: string | null
          created_at: string
          deactivated_at: string | null
          id: string
          monthly_notification_enabled: boolean
          monthly_status: string
          system_status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          created_at?: string
          deactivated_at?: string | null
          id?: string
          monthly_notification_enabled?: boolean
          monthly_status?: string
          system_status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          activated_at?: string | null
          created_at?: string
          deactivated_at?: string | null
          id?: string
          monthly_notification_enabled?: boolean
          monthly_status?: string
          system_status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      system_notifications: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_read_by: NonNullable<Json>
          message: string
          target_roles: string[]
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_read_by?: NonNullable<Json>
          message: string
          target_roles?: string[]
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_read_by?: NonNullable<Json>
          message?: string
          target_roles?: string[]
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      system_payments: {
        Row: {
          created_at: string
          due_date: string | null
          id: string
          jenis_pembayaran: string
          nominal: number
          notes: string | null
          recorded_by: string | null
          status: string
          tanggal_bayar: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_date?: string | null
          id?: string
          jenis_pembayaran: string
          nominal: number
          notes?: string | null
          recorded_by?: string | null
          status?: string
          tanggal_bayar?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          due_date?: string | null
          id?: string
          jenis_pembayaran?: string
          nominal?: number
          notes?: string | null
          recorded_by?: string | null
          status?: string
          tanggal_bayar?: string
          updated_at?: string
        }
        Relationships: []
      }
      unit_billing_status: {
        Row: {
          cutoff_at: string | null
          cutoff_reason: string | null
          id: string
          last_paid_period: string | null
          outstanding_amount: number
          overdue_months: number
          status: string
          unit_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cutoff_at?: string | null
          cutoff_reason?: string | null
          id?: string
          last_paid_period?: string | null
          outstanding_amount?: number
          overdue_months?: number
          status?: string
          unit_id: string
          updated_at?: string
        }
        Update: {
          cutoff_at?: string | null
          cutoff_reason?: string | null
          id?: string
          last_paid_period?: string | null
          outstanding_amount?: number
          overdue_months?: number
          status?: string
          unit_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      units: {
        Row: {
          area_sqm: number | null
          building: string | null
          created_at: string | null
          floor: number | null
          id: string
          status: string | null
          type: string | null
          unit_number: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          area_sqm?: number | null
          building?: string | null
          created_at?: string | null
          floor?: number | null
          id?: string
          status?: string | null
          type?: string | null
          unit_number: string
          updated_at?: string | null
        }
        Update: {
          area_sqm?: number | null
          building?: string | null
          created_at?: string | null
          floor?: number | null
          id?: string
          status?: string | null
          type?: string | null
          unit_number?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wa_blast_campaigns: {
        Row: {
          created_at: string
          created_by: string | null
          created_by_name: string | null
          daily_cap: number
          failed_count: number
          id: string
          last_run_at: string | null
          max_delay_seconds: number
          media_filename: string | null
          media_url: string | null
          message_template: string
          min_delay_seconds: number
          name: string
          send_hour_end: number
          send_hour_start: number
          sent_count: number
          start_date: string
          status: string
          total_contacts: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          daily_cap?: number
          failed_count?: number
          id?: string
          last_run_at?: string | null
          max_delay_seconds?: number
          media_filename?: string | null
          media_url?: string | null
          message_template: string
          min_delay_seconds?: number
          name: string
          send_hour_end?: number
          send_hour_start?: number
          sent_count?: number
          start_date?: string
          status?: string
          total_contacts?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          daily_cap?: number
          failed_count?: number
          id?: string
          last_run_at?: string | null
          max_delay_seconds?: number
          media_filename?: string | null
          media_url?: string | null
          message_template?: string
          min_delay_seconds?: number
          name?: string
          send_hour_end?: number
          send_hour_start?: number
          sent_count?: number
          start_date?: string
          status?: string
          total_contacts?: number
          updated_at?: string
        }
        Relationships: []
      }
      wa_blast_history: {
        Row: {
          cancelled_count: number
          contacts_snapshot: Json | null
          created_at: string
          failed_count: number
          gateway: string
          id: string
          media_url: string | null
          message: string
          results: Json | null
          safety_mode: string | null
          sender_id: string | null
          sender_name: string | null
          status: string
          success_count: number
          total_contacts: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancelled_count?: number
          contacts_snapshot?: Json | null
          created_at?: string
          failed_count?: number
          gateway?: string
          id?: string
          media_url?: string | null
          message: string
          results?: Json | null
          safety_mode?: string | null
          sender_id?: string | null
          sender_name?: string | null
          status?: string
          success_count?: number
          total_contacts?: number
          updated_at?: string
        }
        Update: {
          cancelled_count?: number
          contacts_snapshot?: Json | null
          created_at?: string
          failed_count?: number
          gateway?: string
          id?: string
          media_url?: string | null
          message?: string
          results?: Json | null
          safety_mode?: string | null
          sender_id?: string | null
          sender_name?: string | null
          status?: string
          success_count?: number
          total_contacts?: number
          updated_at?: string
        }
        Relationships: []
      }
      wa_blast_queue: {
        Row: {
          attempts: number
          campaign_id: string
          contact_name: string | null
          contact_phone: string
          contact_unit: string | null
          created_at: string
          error_message: string | null
          id: string
          scheduled_date: string
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          campaign_id: string
          contact_name?: string | null
          contact_phone: string
          contact_unit?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          scheduled_date: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          campaign_id?: string
          contact_name?: string | null
          contact_phone?: string
          contact_unit?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          scheduled_date?: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wa_blast_queue_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "wa_blast_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      water_meters: {
        Row: {
          billing_month: string
          created_at: string
          id: string
          meter_end: number
          meter_start: number
          nominal: number | null
          penghuni_name: string | null
          photo_end_url: string | null
          photo_start_url: string | null
          photo_url: string | null
          recorded_by: string | null
          recorded_by_name: string | null
          unit_id: string | null
          unit_number: string
          updated_at: string
          usage_m3: number | null
        }
        ComputedFields: never
        Insert: {
          billing_month?: string
          created_at?: string
          id?: string
          meter_end?: number
          meter_start?: number
          nominal?: never
          penghuni_name?: string | null
          photo_end_url?: string | null
          photo_start_url?: string | null
          photo_url?: string | null
          recorded_by?: string | null
          recorded_by_name?: string | null
          unit_id?: string | null
          unit_number: string
          updated_at?: string
          usage_m3?: never
        }
        Update: {
          billing_month?: string
          created_at?: string
          id?: string
          meter_end?: number
          meter_start?: number
          nominal?: never
          penghuni_name?: string | null
          photo_end_url?: string | null
          photo_start_url?: string | null
          photo_url?: string | null
          recorded_by?: string | null
          recorded_by_name?: string | null
          unit_id?: string | null
          unit_number?: string
          updated_at?: string
          usage_m3?: never
        }
        Relationships: [
          {
            foreignKeyName: "water_meters_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      water_tariff_settings: {
        Row: {
          abonemen: number
          created_at: string
          id: string
          price_per_m3: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          abonemen?: number
          created_at?: string
          id?: string
          price_per_m3?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          abonemen?: number
          created_at?: string
          id?: string
          price_per_m3?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      work_orders: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string | null
          description: string | null
          id: string
          keluhan_id: string | null
          priority: string | null
          status: Database["public"]["Enums"]["work_order_status"] | null
          title: string
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          keluhan_id?: string | null
          priority?: string | null
          status?: Database["public"]["Enums"]["work_order_status"] | null
          title: string
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          keluhan_id?: string | null
          priority?: string | null
          status?: Database["public"]["Enums"]["work_order_status"] | null
          title?: string
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_keluhan_id_fkey"
            columns: ["keluhan_id"]
            isOneToOne: false
            referencedRelation: "keluhan"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      work_permits: {
        Row: {
          approved_by: string | null
          created_at: string | null
          created_by: string | null
          document_url: string | null
          end_date: string
          id: string
          notes: string | null
          payment_method: string | null
          payment_proof_url: string | null
          penghuni_id: string | null
          penghuni_name: string | null
          phone: string | null
          start_date: string
          status: Database["public"]["Enums"]["permit_status"] | null
          unit_id: string | null
          unit_number: string | null
          updated_at: string | null
          vendor_name: string
          work_description: string
          worker_count: number | null
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          created_at?: string | null
          created_by?: string | null
          document_url?: string | null
          end_date: string
          id?: string
          notes?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          penghuni_id?: string | null
          penghuni_name?: string | null
          phone?: string | null
          start_date: string
          status?: Database["public"]["Enums"]["permit_status"] | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
          vendor_name: string
          work_description: string
          worker_count?: number | null
        }
        Update: {
          approved_by?: string | null
          created_at?: string | null
          created_by?: string | null
          document_url?: string | null
          end_date?: string
          id?: string
          notes?: string | null
          payment_method?: string | null
          payment_proof_url?: string | null
          penghuni_id?: string | null
          penghuni_name?: string | null
          phone?: string | null
          start_date?: string
          status?: Database["public"]["Enums"]["permit_status"] | null
          unit_id?: string | null
          unit_number?: string | null
          updated_at?: string | null
          vendor_name?: string
          work_description?: string
          worker_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "work_permits_penghuni_id_fkey"
            columns: ["penghuni_id"]
            isOneToOne: false
            referencedRelation: "penghuni"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_permits_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_ba_number: { Args: Record<PropertyKey, never>; Returns: string }
      get_user_unit_id: { Args: { _user_id: string }; Returns: string }
      get_user_unit_ids: { Args: { _user_id: string }; Returns: string[] }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin_or_above: { Args: { _user_id: string }; Returns: boolean }
      is_staff_or_above: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin_or_master: { Args: { _user_id: string }; Returns: boolean }
      manage_npp_unit: {
        Args: {
          _action: string
          _dataset_id: string
          _original?: Json
          _record?: Json
        }
        Returns: string
      }
      public_dashboard_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          access_cards: number
          active_penghuni: number
          commercial_tenants: number
          parking_subscriptions: number
          total_keluhan: number
          total_units: number
          total_work_orders: number
        }[]
      }
      public_dashboard_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          setting_key: string
          setting_value: number
        }[]
      }
      public_queue_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          called_at: string
          completed_at: string
          created_at: string
          created_by: string
          id: string
          queue_date: string
          queue_number: string
          status: string
        }[]
      }
      public_system_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          activated_at: string
          deactivated_at: string
          monthly_notification_enabled: boolean
          monthly_status: string
          system_status: string
        }[]
      }
      refresh_unit_billing_status: {
        Args: { _unit_id?: string }
        Returns: undefined
      }
      take_queue_number: {
        Args: Record<PropertyKey, never>
        Returns: {
          called_at: string
          completed_at: string
          created_at: string
          created_by: string
          id: string
          queue_date: string
          queue_number: string
          status: string
        }[]
      }
      user_owns_unit_number: {
        Args: { _unit_number: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "admin"
        | "staff"
        | "agent"
        | "penghuni"
        | "staff_tro"
        | "staff_finance"
        | "staff_hrd_ga"
        | "staff_engineering"
        | "staff_outsourcing_cleaning"
        | "staff_outsourcing_security"
        | "staff_outsourcing_parkir"
        | "master_dev"
        | "staff_kasir"
        | "staff_building_service"
        | "staff_purchasing"
        | "staff_wa_blast"
      bill_type:
        | "ipl"
        | "kebersihan"
        | "keamanan"
        | "sinking_fund"
        | "listrik"
        | "air"
        | "denda"
        | "perbaikan"
      card_status: "active" | "inactive" | "lost" | "damaged"
      complaint_status: "pending" | "proses" | "selesai"
      news_status: "draft" | "published"
      payment_status: "unpaid" | "paid" | "overdue" | "partial" | "cicilan"
      permit_status: "pending" | "approved" | "rejected"
      work_order_status: "pending" | "in_progress" | "completed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "super_admin",
        "admin",
        "staff",
        "agent",
        "penghuni",
        "staff_tro",
        "staff_finance",
        "staff_hrd_ga",
        "staff_engineering",
        "staff_outsourcing_cleaning",
        "staff_outsourcing_security",
        "staff_outsourcing_parkir",
        "master_dev",
        "staff_kasir",
        "staff_building_service",
        "staff_purchasing",
        "staff_wa_blast",
      ],
      bill_type: [
        "ipl",
        "kebersihan",
        "keamanan",
        "sinking_fund",
        "listrik",
        "air",
        "denda",
        "perbaikan",
      ],
      card_status: ["active", "inactive", "lost", "damaged"],
      complaint_status: ["pending", "proses", "selesai"],
      news_status: ["draft", "published"],
      payment_status: ["unpaid", "paid", "overdue", "partial", "cicilan"],
      permit_status: ["pending", "approved", "rejected"],
      work_order_status: ["pending", "in_progress", "completed"],
    },
  },
} as const
