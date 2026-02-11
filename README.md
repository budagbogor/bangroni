# Etiket Bengkel App

Aplikasi mobile untuk manajemen etiket bengkel dengan banyak cabang, dibangun menggunakan Expo (React Native) dan Supabase database.

## Fitur Utama

### Untuk Pelanggan
- **Booking Servis** - Pesan layanan servis secara online
- **Pilih Cabang** - Lihat daftar cabang dan pilih lokasi terdekat
- **Panduan Etiket** - Akses informasi etiket bengkel
- **Riwayat Booking** - Lacak status dan riwayat servis
- **Profil & Pengaturan** - Kelola informasi pribadi

### Untuk Admin/Staff
- **Dashboard Admin** - Overview performa seluruh cabang
- **Kelola Etiket** - Tambah, edit, nonaktifkan aturan etiket
- **Monitoring Booking** - Pantau status booking semua cabang
- **Analitik** - Lihat statistik dan performa cabang

## Tech Stack

- **Framework**: Expo (React Native)
- **Database**: Supabase
- **Navigation**: React Navigation
- **Icons**: Expo Vector Icons
- **Design**: Custom responsive design

## Struktur Proyek

```
etiket-bengkel-app/
├── App.js                    # Main app entry point
├── package.json              # Dependencies
├── babel.config.js          # Babel configuration
├── supabaseClient.js        # Supabase client setup
├── database-schema.sql      # Database schema
├── README.md                # Documentation
├── constants/
│   └── Colors.js            # Design tokens
└── screens/
    ├── LoginScreen.js       # Authentication
    ├── HomeScreen.js        # Dashboard pelanggan
    ├── BranchesScreen.js     # Daftar cabang
    ├── BranchDetailScreen.js # Detail cabang
    ├── BookingScreen.js      # Daftar booking
    ├── BookingFormScreen.js  # Form booking
    ├── EtiquetteScreen.js    # Panduan etiket
    ├── ProfileScreen.js      # Profil pengguna
    ├── AdminDashboardScreen.js # Dashboard admin
    └── ManageEtiquetteScreen.js # Kelola etiket
```

## Instalasi

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd etiket-bengkel-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Supabase**
   - Buat project di [Supabase](https://supabase.com)
   - Copy URL dan Anon Key ke `supabaseClient.js`
   - Jalankan SQL di `database-schema.sql` di Supabase SQL editor

4. **Run aplikasi**
   ```bash
   npm start
   # Atau untuk platform spesifik:
   npm run android
   npm run ios
   npm run web
   ```

## Database Schema

Database terdiri dari tabel-tabel:
- `users` - Data pengguna
- `branches` - Data cabang bengkel
- `services` - Layanan yang tersedia
- `etiquette_rules` - Aturan etiket
- `bookings` - Data booking
- `reviews` - Ulasan pelanggan
- `notifications` - Notifikasi

## Fitur Responsif

- Layout adaptif untuk berbagai ukuran layar
- Navigasi tab untuk akses cepat
- Cards dan buttons dengan ukuran optimal
- Support untuk portrait dan landscape

## Lisensi

MIT
