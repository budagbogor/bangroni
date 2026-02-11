import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, BookingStatus } from '../constants/Colors';

export default function BookingScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'Semua' },
    { key: 'pending', label: 'Menunggu' },
    { key: 'confirmed', label: 'Dikonfirmasi' },
    { key: 'completed', label: 'Selesai' },
    { key: 'cancelled', label: 'Dibatalkan' },
  ];

  const bookings = [
    {
      id: '1',
      branch: 'MobEng BSD',
      service: 'Servis Berkala',
      date: '2025-02-15',
      time: '09:00',
      status: 'confirmed',
      vehicle: 'B 1234 XYZ',
      price: 'Rp 300.000',
    },
    {
      id: '2',
      branch: 'MobEng Jakarta',
      service: 'Ganti Oli',
      date: '2025-02-20',
      time: '14:00',
      status: 'pending',
      vehicle: 'B 5678 ABC',
      price: 'Rp 80.000',
    },
    {
      id: '3',
      branch: 'MobEng Bandung',
      service: 'AC Service',
      date: '2025-02-10',
      time: '10:00',
      status: 'completed',
      vehicle: 'B 9012 DEF',
      price: 'Rp 200.000',
    },
    {
      id: '4',
      branch: 'MobEng Surabaya',
      service: 'Servis Ringan',
      date: '2025-02-05',
      time: '08:00',
      status: 'cancelled',
      vehicle: 'B 3456 GHI',
      price: 'Rp 150.000',
    },
  ];

  const filteredBookings = selectedFilter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === selectedFilter);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getStatusColor = (status) => {
    return BookingStatus[status]?.color || Colors.textSecondary;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Booking Saya</Text>
        <TouchableOpacity 
          style={styles.newBookingButton}
          onPress={() => navigation.navigate('Branches')}
        >
          <Ionicons name="add" size={20} color={Colors.textLight} />
          <Text style={styles.newBookingText}>Baru</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterTab,
              selectedFilter === filter.key && styles.filterTabActive,
            ]}
            onPress={() => setSelectedFilter(filter.key)}
          >
            <Text
              style={[
                styles.filterTabText,
                selectedFilter === filter.key && styles.filterTabTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Booking List */}
      <ScrollView
        style={styles.bookingList}
        contentContainerStyle={styles.bookingListContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredBookings.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color={Colors.textSecondary} />
            <Text style={styles.emptyStateTitle}>Tidak ada booking</Text>
            <Text style={styles.emptyStateText}>
              {selectedFilter === 'all' 
                ? 'Anda belum memiliki booking servis' 
                : `Tidak ada booking dengan status "${filters.find(f => f.key === selectedFilter)?.label}"`}
            </Text>
            <TouchableOpacity 
              style={styles.emptyStateButton}
              onPress={() => navigation.navigate('Branches')}
            >
              <Text style={styles.emptyStateButtonText}>Booking Sekarang</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredBookings.map((booking) => (
            <TouchableOpacity
              key={booking.id}
              style={styles.bookingCard}
              onPress={() => {/* Navigate to booking detail */}}
              activeOpacity={0.7}
            >
              <View style={styles.bookingHeader}>
                <View style={styles.bookingStatusIcon}>
                  <Ionicons 
                    name={booking.status === 'completed' ? 'checkmark-circle' : 'time'} 
                    size={24} 
                    color={getStatusColor(booking.status)} 
                  />
                </View>
                <View style={styles.bookingInfo}>
                  <Text style={styles.bookingService}>{booking.service}</Text>
                  <Text style={styles.bookingBranch}>{booking.branch}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: `${getStatusColor(booking.status)}20` }
                ]}>
                  <Text style={[
                    styles.statusText,
                    { color: getStatusColor(booking.status) }
                  ]}>
                    {BookingStatus[booking.status]?.label || booking.status}
                  </Text>
                </View>
              </View>

              <View style={styles.bookingDetails}>
                <View style={styles.detailRow}>
                  <Ionicons name="calendar-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{formatDate(booking.date)}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{booking.time}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="car-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{booking.vehicle}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="pricetag-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{booking.price}</Text>
                </View>
              </View>

              <View style={styles.bookingActions}>
                {booking.status === 'pending' && (
                  <TouchableOpacity style={styles.actionButtonSecondary}>
                    <Ionicons name="close" size={16} color={Colors.error} />
                    <Text style={styles.actionButtonSecondaryText}>Batalkan</Text>
                  </TouchableOpacity>
                )}
                {booking.status === 'completed' && (
                  <TouchableOpacity style={styles.actionButtonPrimary}>
                    <Ionicons name="star" size={16} color={Colors.textLight} />
                    <Text style={styles.actionButtonPrimaryText}>Beri Ulasan</Text>
                  </TouchableOpacity>
                )}
                {(booking.status === 'confirmed' || booking.status === 'pending') && (
                  <TouchableOpacity style={styles.actionButtonSecondary}>
                    <Ionicons name="create-outline" size={16} color={Colors.primary} />
                    <Text style={styles.actionButtonSecondaryText}>Ubah</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity style={styles.actionButtonSecondary}>
                  <Ionicons name="information-circle-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.actionButtonSecondaryText}>Detail</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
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
  newBookingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  newBookingText: {
    color: Colors.textLight,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: Spacing.xs,
  },
  filterContainer: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  filterTab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
    backgroundColor: Colors.background,
  },
  filterTabActive: {
    backgroundColor: Colors.primary,
  },
  filterTabText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  filterTabTextActive: {
    color: Colors.textLight,
    fontWeight: '600',
  },
  bookingList: {
    flex: 1,
  },
  bookingListContent: {
    padding: Spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: Spacing.md,
  },
  emptyStateText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  emptyStateButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    marginTop: Spacing.lg,
  },
  emptyStateButtonText: {
    color: Colors.textLight,
    fontSize: 14,
    fontWeight: '600',
  },
  bookingCard: {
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
  bookingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  bookingStatusIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookingInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  bookingService: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  bookingBranch: {
    fontSize: 14,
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
  bookingDetails: {
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  detailText: {
    marginLeft: Spacing.sm,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  bookingActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.sm,
  },
  actionButtonPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
  },
  actionButtonPrimaryText: {
    color: Colors.textLight,
    fontSize: 12,
    fontWeight: '600',
  },
  actionButtonSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
  },
  actionButtonSecondaryText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
