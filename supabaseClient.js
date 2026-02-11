import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase credentials
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database configuration for reference
export const DB_CONFIG = {
  tables: {
    users: 'users',
    branches: 'branches',
    etiquette_rules: 'etiquette_rules',
    bookings: 'bookings',
    services: 'services',
    reviews: 'reviews',
  },
  views: {
    branch_details: 'branch_details',
    booking_history: 'booking_history',
  },
};
