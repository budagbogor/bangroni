import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';

const { width } = Dimensions.get('window');
const cardWidth = (width - Spacing.lg * 3) / 2;

export default function HomeScreen({ navigation }) {
  // Demo data
  const userName = 'Pelanggan';
  const quickStats = [
    { label: 'Booking Aktif', value: '2', icon: 'calendar', color: Colors.primary },
    { label: 'Servis Selesai', value: '12', icon: 'checkmark-circle', color: Colors.success },
    { label: 'Total Kunjungan', value: '15', icon: 'time', color: Colors.warning },
  ];

  const services = [
    { id: '1', name: 'Servis Ringan', icon: 'oil', price: 'Rp 150.000' },
    { id: '2', name: 'Servis Berkala', icon: 'settings', price: 'Rp 300.000' },
    { id: '3', name: 'Ganti Oli', icon: 'water', price: 'Rp 80.000' },
    { id: '4', name: 'AC Service', icon: 'snow', price: 'Rp 200.000' },
  ];

  const recentBookings = [
    { id: '1', branch: 'MobEng BSD', service: 'Servis Berkala', date: '15 Feb 2025', status: 'confirmed' },
    { id: '2', branch: 'MobEng Jakarta', service: 'Ganti Oli', date: '20 Feb 2025', status: 'pending' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Halo,</Text>
          <Text style={styles.userName}>{userName}</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={Colors.text} />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationCount}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        {quickStats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
              <Ionicons name={stat.icon} size={24} color={stat.color} />
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Aksi Cepat</Text>
        </View>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('Booking')}
          >
            <Ionicons name="add-circle" size={32} color={Colors.primary} />
            <Text style={styles.quickActionText}>Booking Baru</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('Branches')}
          >
            <Ionicons name="location" size={32} color={Colors.secondary} />
            <Text style={styles.quickActionText}>Cari Cabang</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('Etiquette')}
          >
            <Ionicons name="book" size={32} color="#FF9500" />
            <Text style={styles.quickActionText}>Panduan Etiket</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person" size={32} color="#5856D6" />
            <Text style={styles.quickActionText}>Profil</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Popular Services */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Layanan Populer</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {services.map((service) => (
            <TouchableOpacity 
              key={service.id} 
              style={styles.serviceCard}
              onPress={() => navigation.navigate('BookingForm', { service })}
            >
              <View style={styles.serviceIcon}>
                <Ionicons name={service.icon} size={32} color={Colors.primary} />
              </View>
              <Text style={styles.serviceName}>{service.name}</Text>
              <Text style={styles.servicePrice}>{service.price}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Recent Bookings */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Booking Terbaru</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Booking')}>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>
        {recentBookings.map((booking) => (
          <TouchableOpacity 
            key={booking.id} 
            style={styles.bookingCard}
            onPress={() => navigation.navigate('BranchDetail')}
          >
            <View style={styles.bookingInfo}>
              <Text style={styles.bookingBranch}>{booking.branch}</Text>
              <Text style={styles.bookingService}>{booking.service}</Text>
              <Text style={styles.bookingDate}>{booking.date}</Text>
            </View>
            <View style={[
              styles.statusBadge,
              { backgroundColor: booking.status === 'confirmed' ? `${Colors.success}20` : `${Colors.warning}20` }
            ]}>
              <Text style={[
                styles.statusText,
                { color: booking.status === 'confirmed' ? Colors.success : Colors.warning }
              ]}>
                {booking.status === 'confirmed' ? 'Dikonfirmasi' : 'Menunggu'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Etiquette Tips */}
      <View style={[styles.section, { marginBottom: Spacing.xl }]}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tips Etiket</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Etiquette')}>
            <Text style={styles.seeAllText}>Baca Selengkapnya</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.tipCard}>
          <Ionicons name="lightbulb" size={24} color={Colors.warning} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Datang Tepat Waktu</Text>
            <Text style={styles.tipText}>Harap datang 5-10 menit sebelum jadwal servis untuk processed dengan baik.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.surface,
  },
  greeting: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  notificationButton: {
    position: 'relative',
    padding: Spacing.sm,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.error,
    borderRadius: BorderRadius.round,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: Colors.textLight,
    fontSize: 10,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    width: cardWidth,
    alignItems: 'center',
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    paddingVertical: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: cardWidth,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionText: {
    marginTop: Spacing.sm,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  serviceCard: {
    width: 140,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginRight: Spacing.md,
    alignItems: 'center',
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
  servicePrice: {
    fontSize: 12,
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  bookingCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  bookingInfo: {
    flex: 1,
  },
  bookingBranch: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  bookingService: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  bookingDate: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tipCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tipContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  tipText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
});
