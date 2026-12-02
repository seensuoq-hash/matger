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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          category: string
          created_at: string
          details: string | null
          id: string
          user_name: string
        }
        Insert: {
          action: string
          category?: string
          created_at?: string
          details?: string | null
          id?: string
          user_name?: string
        }
        Update: {
          action?: string
          category?: string
          created_at?: string
          details?: string | null
          id?: string
          user_name?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          active: boolean
          created_at: string
          icon: string | null
          id: string
          name: string
          name_en: string | null
          parent_id: string | null
          sort_order: number
        }
        Insert: {
          active?: boolean
          created_at?: string
          icon?: string | null
          id?: string
          name: string
          name_en?: string | null
          parent_id?: string | null
          sort_order?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
          name_en?: string | null
          parent_id?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      coupons: {
        Row: {
          active: boolean
          code: string
          created_at: string
          description: string | null
          discount_type: string
          discount_value: number
          expires_at: string | null
          id: string
          max_uses: number | null
          min_order: number | null
          used_count: number
        }
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value: number
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          min_order?: number | null
          used_count?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          max_uses?: number | null
          min_order?: number | null
          used_count?: number
        }
        Relationships: []
      }
      delivery_zones: {
        Row: {
          active: boolean
          areas: string[] | null
          city: string
          created_at: string
          estimated_days: string | null
          fee: number
          free_above: number | null
          id: string
        }
        Insert: {
          active?: boolean
          areas?: string[] | null
          city: string
          created_at?: string
          estimated_days?: string | null
          fee?: number
          free_above?: number | null
          id?: string
        }
        Update: {
          active?: boolean
          areas?: string[] | null
          city?: string
          created_at?: string
          estimated_days?: string | null
          fee?: number
          free_above?: number | null
          id?: string
        }
        Relationships: []
      }
      exchange_rates: {
        Row: {
          code: string
          flag: string | null
          id: string
          name: string
          rate: number
          symbol: string
          updated_at: string
        }
        Insert: {
          code: string
          flag?: string | null
          id?: string
          name: string
          rate?: number
          symbol: string
          updated_at?: string
        }
        Update: {
          code?: string
          flag?: string | null
          id?: string
          name?: string
          rate?: number
          symbol?: string
          updated_at?: string
        }
        Relationships: []
      }
      inventory_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          movement_type: string
          new_quantity: number
          note: string | null
          order_id: string | null
          previous_quantity: number
          product_id: string
          quantity_changed: number
          reason: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type: string
          new_quantity: number
          note?: string | null
          order_id?: string | null
          previous_quantity: number
          product_id: string
          quantity_changed: number
          reason?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type?: string
          new_quantity?: number
          note?: string | null
          order_id?: string | null
          previous_quantity?: number
          product_id?: string
          quantity_changed?: number
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_movements_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          link: string | null
          read_at: string | null
          sent: boolean
          target: string
          title: string
          type: string
          user_id: string | null
        }
        Insert: {
          body?: string
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          sent?: boolean
          target?: string
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          sent?: boolean
          target?: string
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          price: number
          product_id: string | null
          product_name: string
          qty: number
          sku: string
        }
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          price: number
          product_id?: string | null
          product_name: string
          qty?: number
          sku?: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          price?: number
          product_id?: string | null
          product_name?: string
          qty?: number
          sku?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_timeline: {
        Row: {
          created_at: string
          id: string
          note: string | null
          order_id: string
          status: string
        }
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          order_id: string
          status: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          order_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_timeline_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string
          city: string
          coupon_code: string | null
          created_at: string
          customer_name: string
          customer_type: string
          delivery_fee: number
          discount_amount: number
          exchange_name: string | null
          id: string
          notes: string | null
          order_number: string
          payment_method: string
          payment_status: string
          phone: string
          receipt_url: string | null
          sender_name: string | null
          sender_phone: string | null
          status: string
          subtotal: number
          total: number
          updated_at: string
          user_id: string | null
          vat_amount: number
        }
        Insert: {
          address?: string
          city: string
          coupon_code?: string | null
          created_at?: string
          customer_name: string
          customer_type?: string
          delivery_fee?: number
          discount_amount?: number
          exchange_name?: string | null
          id?: string
          notes?: string | null
          order_number: string
          payment_method?: string
          payment_status?: string
          phone: string
          receipt_url?: string | null
          sender_name?: string | null
          sender_phone?: string | null
          status?: string
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string | null
          vat_amount?: number
        }
        Update: {
          address?: string
          city?: string
          coupon_code?: string | null
          created_at?: string
          customer_name?: string
          customer_type?: string
          delivery_fee?: number
          discount_amount?: number
          exchange_name?: string | null
          id?: string
          notes?: string | null
          order_number?: string
          payment_method?: string
          payment_status?: string
          phone?: string
          receipt_url?: string | null
          sender_name?: string | null
          sender_phone?: string | null
          status?: string
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string | null
          vat_amount?: number
        }
        Relationships: []
      }
      product_reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          product_id: string
          rating: number
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          product_id: string
          rating: number
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          product_id?: string
          rating?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          brand: string
          category: string
          category_id: string | null
          compat: string[] | null
          created_at: string
          discount: number | null
          id: string
          image_url: string | null
          extra_images: string[]
          in_stock: boolean
          min_stock: number
          name: string
          oem: string | null
          old_price: number | null
          price: number
          rating: number
          reviews_count: number
          sku: string
          stock_qty: number
          updated_at: string
        }
        Insert: {
          brand?: string
          category?: string
          category_id?: string | null
          compat?: string[] | null
          created_at?: string
          discount?: number | null
          id?: string
          image_url?: string | null
          extra_images?: string[]
          in_stock?: boolean
          min_stock?: number
          name: string
          oem?: string | null
          old_price?: number | null
          price: number
          rating?: number
          reviews_count?: number
          sku: string
          stock_qty?: number
          updated_at?: string
        }
        Update: {
          brand?: string
          category?: string
          category_id?: string | null
          compat?: string[] | null
          created_at?: string
          discount?: number | null
          id?: string
          image_url?: string | null
          extra_images?: string[]
          in_stock?: boolean
          min_stock?: number
          name?: string
          oem?: string | null
          old_price?: number | null
          price?: number
          rating?: number
          reviews_count?: number
          sku?: string
          stock_qty?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          customer_type: string
          document_url: string | null
          full_name: string
          id: string
          loyalty_points: number
          phone: string | null
          status: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          customer_type?: string
          document_url?: string | null
          full_name?: string
          id: string
          loyalty_points?: number
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          customer_type?: string
          document_url?: string | null
          full_name?: string
          id?: string
          loyalty_points?: number
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      quote_requests: {
        Row: {
          admin_response: string | null
          created_at: string
          id: string
          notes: string | null
          oem: string | null
          part_name: string
          photo_url: string | null
          qty: number
          quoted_price: number | null
          status: string
          updated_at: string
          user_id: string | null
          vehicle_make: string
          vehicle_model: string
          vehicle_year: string
        }
        Insert: {
          admin_response?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          oem?: string | null
          part_name: string
          photo_url?: string | null
          qty?: number
          quoted_price?: number | null
          status?: string
          updated_at?: string
          user_id?: string | null
          vehicle_make?: string
          vehicle_model?: string
          vehicle_year?: string
        }
        Update: {
          admin_response?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          oem?: string | null
          part_name?: string
          photo_url?: string | null
          qty?: number
          quoted_price?: number | null
          status?: string
          updated_at?: string
          user_id?: string | null
          vehicle_make?: string
          vehicle_model?: string
          vehicle_year?: string
        }
        Relationships: []
      }
      returns: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          order_id: string | null
          photo_urls: string[] | null
          product_name: string
          reason: string
          return_number: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          order_id?: string | null
          photo_urls?: string[] | null
          product_name: string
          reason: string
          return_number: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          order_id?: string | null
          photo_urls?: string[] | null
          product_name?: string
          reason?: string
          return_number?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "returns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      store_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          attachment_url: string | null
          created_at: string
          id: string
          message: string
          sender_role: string
          user_id: string | null
        }
        Insert: {
          attachment_url?: string | null
          created_at?: string
          id?: string
          message: string
          sender_role: string
          user_id?: string | null
        }
        Update: {
          attachment_url?: string | null
          created_at?: string
          id?: string
          message?: string
          sender_role?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_addresses: {
        Row: {
          address_detail: string
          city: string
          created_at: string
          id: string
          is_default: boolean
          phone: string
          recipient_name: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address_detail: string
          city: string
          created_at?: string
          id?: string
          is_default?: boolean
          phone: string
          recipient_name: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address_detail?: string
          city?: string
          created_at?: string
          id?: string
          is_default?: boolean
          phone?: string
          recipient_name?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_notification_reads: {
        Row: {
          notification_id: string
          read_at: string
          user_id: string
        }
        Insert: {
          notification_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          notification_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notification_reads_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_vehicles: {
        Row: {
          created_at: string
          engine: string | null
          id: string
          is_primary: boolean
          make: string
          model: string
          user_id: string
          vin: string | null
          year: string
        }
        Insert: {
          created_at?: string
          engine?: string | null
          id?: string
          is_primary?: boolean
          make: string
          model: string
          user_id: string
          vin?: string | null
          year: string
        }
        Update: {
          created_at?: string
          engine?: string | null
          id?: string
          is_primary?: boolean
          make?: string
          model?: string
          user_id?: string
          vin?: string | null
          year?: string
        }
        Relationships: []
      }
      wishlist: {
        Row: {
          created_at: string
          id: string
          product_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlist_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
Functions: {
        adjust_inventory: {
          Args: {
            p_note?: string
            p_product_id: string
            p_quantity_change: number
            p_reason: string
          }
          Returns: Json
        }
        claim_admin_if_first: { Args: never; Returns: boolean }
        create_order_securely: {
          Args: {
            p_address: string
            p_city: string
            p_coupon_code?: string
            p_customer_name: string
            p_exchange_name?: string
            p_items: Json
            p_notes?: string
            p_payment_method: string
            p_phone: string
            p_receipt_url?: string
            p_sender_name?: string
            p_sender_phone?: string
          }
          Returns: Json
        }
        get_admin_dashboard_metrics: { Args: never; Returns: Json }
        has_role: {
          Args: {
            _role: Database["public"]["Enums"]["app_role"]
            _user_id: string
          }
          Returns: boolean
        }
        process_return_action: {
          Args: { p_action: string; p_notes?: string; p_return_id: string }
          Returns: Json
        }
        validate_coupon: { Args: { p_code: string }; Returns: Json }
        increment_coupon_usage: { Args: { p_code: string }; Returns: boolean }
      }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
