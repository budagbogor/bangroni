import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xncxuamgsnmvuzrbyzks.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhuY3h1YW1nc25tdnV6cmJ5emtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3ODg5ODEsImV4cCI6MjA4NjM2NDk4MX0.jDTyaTfeSCGuRV7lb260M4VaTa3US_cV5VU93eTegPc';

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
