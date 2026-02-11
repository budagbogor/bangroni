-- Supabase Database Schema for Etiket Bengkel App

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'staff', 'admin', 'manager')),
  branch_id UUID,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Branches table
CREATE TABLE branches (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  phone TEXT NOT NULL,
  operating_hours TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  capacity INTEGER DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Services table
CREATE TABLE services (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Etiquette rules table
CREATE TABLE etiquette_rules (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT DEFAULT 'general' CHECK (category IN ('general', 'waiting', 'service', 'payment', 'feedback')),
  priority INTEGER DEFAULT 1,
  branch_id UUID REFERENCES branches(id),
  is_active BOOLEAN DEFAULT true,
  icon_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bookings table
CREATE TABLE bookings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) NOT NULL,
  branch_id UUID REFERENCES branches(id) NOT NULL,
  service_id UUID REFERENCES services(id) NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show')),
  notes TEXT,
  vehicle_number TEXT,
  vehicle_type TEXT,
  complaint TEXT,
  estimated_completion TIME,
  actual_completion TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) NOT NULL,
  branch_id UUID REFERENCES branches(id) NOT NULL,
  booking_id UUID REFERENCES bookings(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  response TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications table
CREATE TABLE notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'general' CHECK (type IN ('booking', 'reminder', 'promo', 'system', 'feedback')),
  is_read BOOLEAN DEFAULT false,
  data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_branch_id ON bookings(branch_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_reviews_branch_id ON reviews(branch_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_etiquette_branch_id ON etiquette_rules(branch_id);

-- Row Level Security Policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Policies for users table
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Policies for branches table
CREATE POLICY "Anyone can view active branches" ON branches
  FOR SELECT USING (is_active = true);

-- Policies for bookings table
CREATE POLICY "Users can view own bookings" ON bookings
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create bookings" ON bookings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Staff can manage all bookings" ON bookings
  FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role IN ('staff', 'admin', 'manager'))
  );

-- Policies for reviews table
CREATE POLICY "Anyone can view reviews" ON reviews
  FOR SELECT USING (true);

CREATE POLICY "Users can create reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Functions
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_branches_updated_at
  BEFORE UPDATE ON branches
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_etiquette_rules_updated_at
  BEFORE UPDATE ON etiquette_rules
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Insert default etiquette rules
INSERT INTO etiquette_rules (title, description, category, priority) VALUES
('Datang Tepat Waktu', 'Harap datang 5-10 menit sebelum jadwal servis untuk processed dengan baik.', 'waiting', 1),
('Siapkan Dokumen', 'Bawa STNK dan dokumen kendaraan yang diperlukan.', 'service', 2),
('Patuhi Antrian', 'Sistem antrian dibuat untuk kenyamanan bersama, harap sabar menunggu.', 'waiting', 3),
('Bayar Tepat Waktu', 'Lakukan pembayaran segera setelah servis selesai.', 'payment', 4),
('Berikan Ulasan', 'Masukan Anda sangat berharga untuk meningkatkan pelayanan kami.', 'feedback', 5),
('Jaga Ketenangan', 'Hindari membuat keributan yang mengganggu proses servis.', 'general', 6),
('Parkir dengan Rapi', 'Parkirkan kendaraan di area yang telah ditentukan.', 'general', 7),
('Komunikasikan Kebutuhan', 'Sampaikan keluhan atau kebutuhan servis dengan jelas.', 'service', 8);

-- Insert sample services
INSERT INTO services (name, description, duration_minutes, price, category) VALUES
('Servis Ringan', 'Pergantian oli, filter udara, pengecekan umum', 60, 150000, 'regular'),
('Servis Berkala', 'Servis lengkap sesuai jadwal pabrikan', 120, 300000, 'regular'),
('Ganti Oli', 'Pergantian oli mesin dengan oli berkualitas', 30, 80000, 'maintenance'),
('Wheel Alignment', 'Penyeimbangan roda untuk kenyamanan berkendara', 45, 100000, 'maintenance'),
('AC Service', 'Pembersihan dan pemeriksaan sistem AC', 90, 200000, 'maintenance'),
('Pengecatan', 'Pengecatan body kendaraan', 480, 1500000, 'repair'),
('Tambal Ban', 'Perbaikan ban bocor', 30, 50000, 'repair');

-- Insert sample branches
INSERT INTO branches (name, address, city, phone, operating_hours, capacity) VALUES
('MobEng BSD', 'Jl. BSD Raya No. 123, Tangerang Selatan', 'Tangerang', '021-1234567', '08:00 - 17:00', 15),
('MobEng Jakarta', 'Jl. Jendral Sudirman No. 456, Jakarta Pusat', 'Jakarta', '021-7654321', '07:00 - 18:00', 20),
('MobEng Bandung', 'Jl. Braga No. 789, Bandung', 'Bandung', '022-9876543', '08:00 - 17:00', 12),
('MobEng Surabaya', 'Jl. Basuki Rahmat No. 321, Surabaya', 'Surabaya', '031-4567890', '08:00 - 17:00', 18);
