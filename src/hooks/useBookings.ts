import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookingService } from '../services/bookingService';
import type { Database } from '../types/supabase';

type BookingInsert = Database['public']['Tables']['resource_bookings']['Insert'];

export const useBookings = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['bookings'],
    queryFn: () => bookingService.getBookings(),
  });

  const createMutation = useMutation({
    mutationFn: (booking: BookingInsert) => bookingService.createBooking(booking),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bookings'] }),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: Database['public']['Enums']['booking_status'] }) => 
      bookingService.updateBookingStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bookings'] }),
  });

  return {
    bookings: query.data || [],
    isLoading: query.isLoading,
    createBooking: createMutation.mutateAsync,
    updateBookingStatus: updateStatusMutation.mutateAsync,
  };
};
