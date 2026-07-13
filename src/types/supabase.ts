export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          created_at: string | null
          details: string | null
          entity_id: string | null
          entity_type: string
          id: string
          status: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          details?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          status?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          status?: string | null
          user_id?: string | null
        }
        Relationships: any[]
      }
      asset_allocations: {
        Row: {
          actual_return_date: string | null
          allocated_by: string | null
          allocation_date: string | null
          asset_id: string
          condition_in: string | null
          condition_out: string | null
          created_at: string | null
          employee_id: string
          expected_return_date: string | null
          id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          actual_return_date?: string | null
          allocated_by?: string | null
          allocation_date?: string | null
          asset_id: string
          condition_in?: string | null
          condition_out?: string | null
          created_at?: string | null
          employee_id: string
          expected_return_date?: string | null
          id?: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          actual_return_date?: string | null
          allocated_by?: string | null
          allocation_date?: string | null
          asset_id?: string
          condition_in?: string | null
          condition_out?: string | null
          created_at?: string | null
          employee_id?: string
          expected_return_date?: string | null
          id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: any[]
      }
      asset_categories: {
        Row: {
          created_at: string | null
          custom_metadata_schema: Json | null
          description: string | null
          id: string
          is_deleted: boolean | null
          name: string
          updated_at: string | null
          warranty_duration_months: number | null
        }
        Insert: {
          created_at?: string | null
          custom_metadata_schema?: Json | null
          description?: string | null
          id?: string
          is_deleted?: boolean | null
          name: string
          updated_at?: string | null
          warranty_duration_months?: number | null
        }
        Update: {
          created_at?: string | null
          custom_metadata_schema?: Json | null
          description?: string | null
          id?: string
          is_deleted?: boolean | null
          name?: string
          updated_at?: string | null
          warranty_duration_months?: number | null
        }
        Relationships: any[]
      }
      assets: {
        Row: {
          asset_tag: string | null
          bookable: boolean | null
          category_id: string | null
          condition: string | null
          created_at: string | null
          created_by: string | null
          current_holder_id: string | null
          department_id: string | null
          id: string
          is_deleted: boolean | null
          location: string | null
          metadata: Json | null
          name: string
          purchase_cost: number | null
          purchase_date: string | null
          qr_code_url: string | null
          serial_number: string | null
          status: Database["public"]["Enums"]["asset_status"] | null
          updated_at: string | null
          warranty_expiry: string | null
        }
        Insert: {
          asset_tag?: string | null
          bookable?: boolean | null
          category_id?: string | null
          condition?: string | null
          created_at?: string | null
          created_by?: string | null
          current_holder_id?: string | null
          department_id?: string | null
          id?: string
          is_deleted?: boolean | null
          location?: string | null
          metadata?: Json | null
          name: string
          purchase_cost?: number | null
          purchase_date?: string | null
          qr_code_url?: string | null
          serial_number?: string | null
          status?: Database["public"]["Enums"]["asset_status"] | null
          updated_at?: string | null
          warranty_expiry?: string | null
        }
        Update: {
          asset_tag?: string | null
          bookable?: boolean | null
          category_id?: string | null
          condition?: string | null
          created_at?: string | null
          created_by?: string | null
          current_holder_id?: string | null
          department_id?: string | null
          id?: string
          is_deleted?: boolean | null
          location?: string | null
          metadata?: Json | null
          name?: string
          purchase_cost?: number | null
          purchase_date?: string | null
          qr_code_url?: string | null
          serial_number?: string | null
          status?: Database["public"]["Enums"]["asset_status"] | null
          updated_at?: string | null
          warranty_expiry?: string | null
        }
        Relationships: any[]
      }
      audit_cycles: {
        Row: {
          auditor_id: string
          completed_date: string | null
          created_at: string | null
          department_id: string | null
          id: string
          scheduled_date: string
          status: Database["public"]["Enums"]["audit_status"] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          auditor_id: string
          completed_date?: string | null
          created_at?: string | null
          department_id?: string | null
          id?: string
          scheduled_date: string
          status?: Database["public"]["Enums"]["audit_status"] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          auditor_id?: string
          completed_date?: string | null
          created_at?: string | null
          department_id?: string | null
          id?: string
          scheduled_date?: string
          status?: Database["public"]["Enums"]["audit_status"] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: any[]
      }
      audit_items: {
        Row: {
          actual_location: string | null
          asset_id: string
          audit_id: string
          condition_noted: string | null
          expected_location: string | null
          id: string
          notes: string | null
          scanned_at: string | null
          verified: boolean | null
        }
        Insert: {
          actual_location?: string | null
          asset_id: string
          audit_id: string
          condition_noted?: string | null
          expected_location?: string | null
          id?: string
          notes?: string | null
          scanned_at?: string | null
          verified?: boolean | null
        }
        Update: {
          actual_location?: string | null
          asset_id?: string
          audit_id?: string
          condition_noted?: string | null
          expected_location?: string | null
          id?: string
          notes?: string | null
          scanned_at?: string | null
          verified?: boolean | null
        }
        Relationships: any[]
      }
      departments: {
        Row: {
          created_at: string | null
          head_id: string | null
          id: string
          is_deleted: boolean | null
          name: string
          parent_id: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          head_id?: string | null
          id?: string
          is_deleted?: boolean | null
          name: string
          parent_id?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          head_id?: string | null
          id?: string
          is_deleted?: boolean | null
          name?: string
          parent_id?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: any[]
      }
      employee_profiles: {
        Row: {
          avatar: string | null
          created_at: string | null
          department_id: string | null
          email: string
          id: string
          is_deleted: boolean | null
          name: string
          phone: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          avatar?: string | null
          created_at?: string | null
          department_id?: string | null
          email: string
          id: string
          is_deleted?: boolean | null
          name: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar?: string | null
          created_at?: string | null
          department_id?: string | null
          email?: string
          id?: string
          is_deleted?: boolean | null
          name?: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: any[]
      }
      maintenance_requests: {
        Row: {
          assigned_to: string | null
          asset_id: string
          cost: number | null
          created_at: string | null
          description: string
          id: string
          priority: string | null
          progress: number | null
          reported_by: string
          resolved_at: string | null
          status: Database["public"]["Enums"]["maintenance_status"] | null
          ticket_number: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          asset_id: string
          cost?: number | null
          created_at?: string | null
          description: string
          id?: string
          priority?: string | null
          progress?: number | null
          reported_by: string
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["maintenance_status"] | null
          ticket_number?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          asset_id?: string
          cost?: number | null
          created_at?: string | null
          description?: string
          id?: string
          priority?: string | null
          progress?: number | null
          reported_by?: string
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["maintenance_status"] | null
          ticket_number?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: any[]
      }
      maintenance_updates: {
        Row: {
          created_at: string | null
          id: string
          request_id: string
          status_changed_to: Database["public"]["Enums"]["maintenance_status"] | null
          update_text: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          request_id: string
          status_changed_to?: Database["public"]["Enums"]["maintenance_status"] | null
          update_text: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          request_id?: string
          status_changed_to?: Database["public"]["Enums"]["maintenance_status"] | null
          update_text?: string
          user_id?: string
        }
        Relationships: any[]
      }
      notifications: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_read: boolean | null
          link_url: string | null
          title: string
          type: Database["public"]["Enums"]["notification_type"] | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_read?: boolean | null
          link_url?: string | null
          title: string
          type?: Database["public"]["Enums"]["notification_type"] | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_read?: boolean | null
          link_url?: string | null
          title?: string
          type?: Database["public"]["Enums"]["notification_type"] | null
          user_id?: string
        }
        Relationships: any[]
      }
      resource_bookings: {
        Row: {
          approved_by: string | null
          asset_id: string
          created_at: string | null
          employee_id: string
          end_date: string
          id: string
          purpose: string | null
          start_date: string
          status: Database["public"]["Enums"]["booking_status"] | null
          updated_at: string | null
        }
        Insert: {
          approved_by?: string | null
          asset_id: string
          created_at?: string | null
          employee_id: string
          end_date: string
          id?: string
          purpose?: string | null
          start_date: string
          status?: Database["public"]["Enums"]["booking_status"] | null
          updated_at?: string | null
        }
        Update: {
          approved_by?: string | null
          asset_id?: string
          created_at?: string | null
          employee_id?: string
          end_date?: string
          id?: string
          purpose?: string | null
          start_date?: string
          status?: Database["public"]["Enums"]["booking_status"] | null
          updated_at?: string | null
        }
        Relationships: any[]
      }
      transfer_requests: {
        Row: {
          approved_by: string | null
          asset_id: string
          created_at: string | null
          from_employee_id: string | null
          id: string
          notes: string | null
          requested_by: string
          status: string | null
          to_employee_id: string
          updated_at: string | null
        }
        Insert: {
          approved_by?: string | null
          asset_id: string
          created_at?: string | null
          from_employee_id?: string | null
          id?: string
          notes?: string | null
          requested_by: string
          status?: string | null
          to_employee_id: string
          updated_at?: string | null
        }
        Update: {
          approved_by?: string | null
          asset_id?: string
          created_at?: string | null
          from_employee_id?: string | null
          id?: string
          notes?: string | null
          requested_by?: string
          status?: string | null
          to_employee_id?: string
          updated_at?: string | null
        }
        Relationships: any[]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["user_role"]
      }
    }
    Enums: {
      asset_status: "Available" | "Allocated" | "Maintenance" | "Retired" | "Missing"
      audit_status: "In Progress" | "Completed" | "Flagged"
      booking_status: "Pending" | "Approved" | "Rejected" | "Ongoing" | "Completed" | "Cancelled"
      maintenance_status: "Pending" | "Approved" | "Rejected" | "Assigned" | "In Progress" | "Completed"
      notification_type: "alert" | "info" | "success"
      user_role: "Admin" | "Asset Manager" | "Department Head" | "Employee"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
