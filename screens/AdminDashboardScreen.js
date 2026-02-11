import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';

const { width } = Dimensions.get('window');

export default function AdminDashboardScreen({ navigation }) {
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const stats = [
    { label: 'Total Booking', value: '156', change: '+12%', icon: 'calendar', color: Colors.primary },
    { label: 'Booking Selesai', value: '142', change: '+8%', icon: 'checkmark-circle', color: Colors.success },
    { label: 'Booking Pending', value: '14', change: '-5%', icon: 'time', color: Colors.warning },
    { label: 'Pendapatan', value: 'Rp 45jt', change: '+15%', icon: 'cash', color: '#5856D6' },
  ];

  const recentBookings = [
    { id: '1', customer: 'John Doe', service: 'Servis Berkala', branch: 'MobEng BSD', status: 'in_progress', time: '10:30' },
    { id: '2', customer: 'Jane Smith', service: 'Ganti Oli', branch: 'MobEng BSD', status: 'pending', time: '11:00' },
    { id: '3', customer: 'Bob Wilson', service: 'AC Service', branch: 'MobEng Jakarta', status: 'confirmed', time: '11:30' },
    { id: '4', customer: 'Alice Brown', service: 'Wheel Alignment', branch: 'MobEng Bandung', status: 'pending', time: '12:00' },
    { id: '5', customer: 'Charlie Davis', service: 'Servis Ringan', branch: 'MobEng Surabaya', status: 'in_progress', time: '12:30' },
  ];

  const branchPerformance = [
    { name: 'MobEng BSD', bookings: 45, completion: 98, revenue: 'Rp 15jt' },
    { name: 'MobEng Jakarta', bookings: 38, completion: 95, revenue: 'Rp 12jt' },
    { name: 'MobEng Bandung', bookings: 32, completion: 97, revenue: 'Rp 10jt' },
    { name: 'MobEng Surabaya', bookings: 41, completion: 96, revenue: 'Rp 13jt' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending: Colors.warning,
      confirmed: Colors.primary,
      in_progress: '#5856D6',
      completed: Colors.success,
    };
    return colors[status] || Colors.textSecondary;
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Menunggu',
      confirmed: 'Dikonfirmasi',
      in_progress: 'Proses',
      completed: 'Selesai',
    };
    return labels[status] || status;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Dashboard Admin</Text>
          <Text style={styles.headerSubtitle}>Overview seluruh cabang</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={Colors.text} />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationCount}>5</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Period Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.periodFilter}
        contentContainerStyle={styles.periodFilterContent}
      >
        {['today', 'week', 'month', 'year'].map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.periodChip,
              selectedPeriod === period && styles.periodChipActive,
            ]}
            onPress={() => setSelectedPeriod(period)}
          >
            <Text style={[
              styles.periodChipText,
              selectedPeriod === period && styles.periodChipTextActive,
            ]}>
              {period === 'today' ? 'Hari Ini' : period === 'week' ? 'Minggu Ini' : period === 'month' ? 'Bulan Ini' : 'Tahun Ini'}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
              <Ionicons name={stat.icon} size={24} color={stat.color} />
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <View style={styles.statChange}>
              <Ionicons name="arrow-up" size={12} color={Colors.success} />
              <Text style={styles.statChangeText}>{stat.change}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Recent Bookings */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Booking Terbaru</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.bookingsList}>
          {recentBookings.map((booking) => (
            <View key={booking.id} style={styles.bookingItem}>
              <View style={styles.bookingInfo}>
                <Text style={styles.bookingCustomer}>{booking.customer}</Text>
                <Text style={styles.bookingService}>{booking.service}</Text>
                <Text style={styles.bookingBranch}>{booking.branch} - {booking.time}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                { backgroundColor: `${getStatusColor(booking.status)}20` }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: getStatusColor(booking.status) }
                ]}>
                  {getStatusLabel(booking.status)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Branch Performance */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Performa Cabang</Text>
        </View>
        <View style={styles.branchPerformance}>
          {branchPerformance.map((branch, index) => (
            <View key={index} style={styles.branchRow}>
              <View style={styles.branchInfo}>
                <Text style={styles.branchName}>{branch.name}</Text>
                <View style={styles.branchStats}>
                  <Text style={styles.branchStatText}>{branch.bookings} booking</Text>
                  <Text style={styles.branchStatDot}>•</Text>
                  <Text style={styles.branchStatText}>{branch.completion}% selesai</Text>
                </View>
              </View>
              <Text style={styles.branchRevenue}>{branch.revenue}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity 
          style={[styles.quickAction, styles.quickActionPrimary]}
          onPress={() => navigation.navigate('ManageEtiquette')}
        >
          <Ionicons name="book" size={24} color={Colors.textLight} />
          <Text style={styles.quickActionText}>Kelola Etiket</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction}>
          <Ionicons name="people" size={24} color={Colors.primary} />
          <Text style={styles.quickActionText}>Kelola Staff</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction}>
          <Ionicons name="settings" size={24} color={Colors.primary} />
          <Text style={styles.quickActionText}>Pengaturan</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAction}>
          <Ionicons name="analytics" size={24} color={Colors.primary} />
          <Text style={styles.quickActionText}>Laporan</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpacing} />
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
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
  periodFilter: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  periodFilterContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  periodChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.background,
    marginRight: Spacing.sm,
  },
  periodChipActive: {
    backgroundColor: Colors.primary,
  },
  periodChipText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  periodChipTextActive: {
    color: Colors.textLight,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: Spacing.lg,
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - Spacing.lg * 3) / 2,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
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
    marginTop: Spacing.xs,
  },
  statChange: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  statChangeText: {
    fontSize: 12,
    color: Colors.success,
    marginLeft: Spacing.xs,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  bookingsList: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  bookingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  bookingInfo: {
    flex: 1,
  },
  bookingCustomer: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  bookingService: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bookingBranch: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  branchPerformance: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  branchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  branchInfo: {
    flex: 1,
  },
  branchName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  branchStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  branchStatText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  branchStatDot: {
    marginHorizontal: Spacing.xs,
    color: Colors.textSecondary,
  },
  branchRevenue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    justifyContent: 'space-between',
  },
  quickAction: {
    width: (width - Spacing.lg * 3) / 2,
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
  quickActionPrimary: {
    backgroundColor: Colors.primary,
  },
  quickActionText: {
    marginTop: Spacing.sm,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});
