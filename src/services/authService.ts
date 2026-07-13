import { supabase } from '../lib/supabase';

export const authService = {
  async signInWithEmail(email: string) {
    // For demo/simplicity without password right now, just magic link
    // Or if using password:
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: 'password123', // Hardcoded for demo/migration purposes until full UI is added
    });
    
    // Fallback: If user doesn't exist, try signing them up
    if (error && error.message.includes('Invalid login credentials')) {
      return this.signUp(email, 'password123');
    }
    
    if (error) throw error;
    return data;
  },

  async signUp(email: string, password = 'password123') {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: email.split('@')[0],
        }
      }
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getSession() {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  },

  async getCurrentUserProfile() {
    const session = await this.getSession();
    if (!session?.user) return null;

    const { data, error } = await supabase
      .from('employee_profiles')
      .select('*, departments(name)')
      .eq('id', session.user.id)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // Ignore not found
    return data;
  }
};
