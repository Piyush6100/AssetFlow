import { supabase } from '../lib/supabase';
import type { Database } from '../types/supabase';

type BookingInsert = Database['public']['Tables']['resource_bookings']['Insert'];

export const bookingService = {
  async getBookings() {
    const { data, error } = await supabase
      .from('resource_bookings')
      .select('*, assets(name), employee_profiles(name)')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async createBooking(booking: BookingInsert) {
    const { data, error } = await supabase
      .from('resource_bookings')
      .insert(booking)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async updateBookingStatus(id: string, status: Database['public']['Enums']['booking_status']) {
    const { data, error } = await supabase
      .from('resource_bookings')
      .update({ status })
      .eq('id', id)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  }
};
