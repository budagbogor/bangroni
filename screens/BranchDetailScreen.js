import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';

export default function BranchDetailScreen({ route, navigation }) {
  const { branch } = route?.params || {
    name: 'MobEng BSD',
    address: 'Jl. BSD Raya No. 123, Tangerang Selatan',
    city: 'Tangerang',
    phone: '021-1234567',
    hours: '08:00 - 17:00',
    rating: 4.8,
    available: true,
  };

  const services = [
    { name: 'Servis Ringan', price: 'Rp 150.000', duration: '60 menit' },
    { name: 'Servis Berkala', price: 'Rp 300.000', duration: '120 menit' },
    { name: 'Ganti Oli', price: 'Rp 80.000', duration: '30 menit' },
    { name: 'AC Service', price: 'Rp 200.000', duration: '90 menit' },
    { name: 'Wheel Alignment', price: 'Rp 100.000', duration: '45 menit' },
  ];

  const handleCall = () => {
    Linking.openURL(`tel:${branch.phone}`);
  };

  const handleDirection = () => {
    // Open maps
    Alert.alert('Navigasi', 'Buka Google Maps?');
  };

  const handleBooking = () => {
    navigation.navigate('BookingForm', { branch });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Image */}
      <View style={styles.headerImage}>
        <View style={styles.placeholderImage}>
          <Ionicons name="car-sport" size={64} color={Colors.primary} />
        </View>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.textLight} />
        </TouchableOpacity>
      </View>

      {/* Branch Info */}
      <View style={styles.content}>
        <View style={styles.branchHeader}>
          <View style={styles.branchTitle}>
            <Text style={styles.branchName}>{branch.name}</Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FF9500" fill="#FF9500" />
              <Text style={styles.ratingText}>{branch.rating}</Text>
            </View>
          </View>
          <View style={[
            styles.availabilityBadge,
            { backgroundColor: branch.available ? `${Colors.success}20` : `${Colors.error}20` }
          ]}>
            <View style={[
              styles.availabilityDot,
              { backgroundColor: branch.available ? Colors.success : Colors.error }
            ]} />
            <Text style={[
              styles.availabilityText,
              { color: branch.available ? Colors.success : Colors.error }
            ]}>
              {branch.available ? 'Tersedia' : 'Penuh'}
            </Text>
          </View>
        </View>

        {/* Contact Actions */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
            <Ionicons name="call" size={20} color={Colors.primary} />
            <Text style={styles.actionButtonText}>Telepon</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleDirection}>
            <Ionicons name="location" size={20} color={Colors.primary} />
            <Text style={styles.actionButtonText}>Petunjuk</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
            <Ionicons name="share-social" size={20} color={Colors.primary} />
            <Text style={styles.actionButtonText}>Bagikan</Text>
          </TouchableOpacity>
        </View>

        {/* Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailText}>{branch.address}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailText}>Jam Operasional: {branch.hours}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="call-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailText}>{branch.phone}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="navigate-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailText}>Kota: {branch.city}</Text>
          </View>
        </View>

        {/* Services Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Layanan Tersedia</Text>
          {services.map((service, index) => (
            <View key={index} style={styles.serviceItem}>
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.serviceDuration}>{service.duration}</Text>
              </View>
              <Text style={styles.servicePrice}>{service.price}</Text>
            </View>
          ))}
        </View>

        {/* Etiquette Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tips Etiket di Cabang Ini</Text>
          <View style={styles.tipCard}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
            <Text style={styles.tipText}>Datang 5-10 menit lebih awal</Text>
          </View>
          <View style={styles.tipCard}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
            <Text style={styles.tipText}>Bawa STNK dan dokumen kendaraan</Text>
          </View>
          <View style={styles.tipCard}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
            <Text style={styles.tipText}>Parkir di area yang ditentukan</Text>
          </View>
        </View>

        {/* Booking Button */}
        <TouchableOpacity 
          style={[
            styles.bookingButton,
            !branch.available && styles.bookingButtonDisabled
          ]}
          onPress={handleBooking}
          disabled={!branch.available}
        >
          <Text style={styles.bookingButtonText}>
            {branch.available ? 'Booking Servis Sekarang' : 'Cabang Penuh'}
          </Text>
          <Ionicons name="arrow-forward" size={20} color={Colors.textLight} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerImage: {
    height: 200,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: Spacing.lg,
    left: Spacing.md,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: BorderRadius.round,
    padding: Spacing.sm,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
    marginTop: -Spacing.lg,
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
  },
  branchHeader: {
    marginBottom: Spacing.md,
  },
  branchTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  branchName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginLeft: Spacing.xs,
  },
  availabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.sm,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.xs,
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  detailsCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  detailText: {
    flex: 1,
    marginLeft: Spacing.sm,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  section: {
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  serviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  serviceDuration: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  tipText: {
    flex: 1,
    marginLeft: Spacing.sm,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  bookingButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  bookingButtonDisabled: {
    backgroundColor: Colors.textSecondary,
  },
  bookingButtonText: {
    color: Colors.textLight,
    fontSize: 16,
    fontWeight: '600',
    marginRight: Spacing.sm,
  },
});
