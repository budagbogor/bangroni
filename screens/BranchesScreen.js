import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';

export default function BranchesScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');

  const cities = ['All', 'Tangerang', 'Jakarta', 'Bandung', 'Surabaya'];

  const branches = [
    {
      id: '1',
      name: 'MobEng BSD',
      address: 'Jl. BSD Raya No. 123, Tangerang Selatan',
      city: 'Tangerang',
      phone: '021-1234567',
      hours: '08:00 - 17:00',
      rating: 4.8,
      distance: '2.5 km',
      available: true,
    },
    {
      id: '2',
      name: 'MobEng Jakarta',
      address: 'Jl. Jendral Sudirman No. 456, Jakarta Pusat',
      city: 'Jakarta',
      phone: '021-7654321',
      hours: '07:00 - 18:00',
      rating: 4.6,
      distance: '8.2 km',
      available: true,
    },
    {
      id: '3',
      name: 'MobEng Bandung',
      address: 'Jl. Braga No. 789, Bandung',
      city: 'Bandung',
      phone: '022-9876543',
      hours: '08:00 - 17:00',
      rating: 4.9,
      distance: '15.1 km',
      available: true,
    },
    {
      id: '4',
      name: 'MobEng Surabaya',
      address: 'Jl. Basuki Rahmat No. 321, Surabaya',
      city: 'Surabaya',
      phone: '031-4567890',
      hours: '08:00 - 17:00',
      rating: 4.7,
      distance: '22.3 km',
      available: false,
    },
  ];

  const filteredBranches = branches.filter((branch) => {
    const matchesSearch = branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = selectedCity === 'All' || branch.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  const getAvailabilityColor = (available) => {
    return available ? Colors.success : Colors.error;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pilih Cabang</Text>
        <Text style={styles.headerSubtitle}>{branches.length} cabang tersedia</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari cabang..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={Colors.textSecondary}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* City Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.cityFilter}
        contentContainerStyle={styles.cityFilterContent}
      >
        {cities.map((city) => (
          <TouchableOpacity
            key={city}
            style={[
              styles.cityChip,
              selectedCity === city && styles.cityChipActive,
            ]}
            onPress={() => setSelectedCity(city)}
          >
            <Text
              style={[
                styles.cityChipText,
                selectedCity === city && styles.cityChipTextActive,
              ]}
            >
              {city}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Branch List */}
      <ScrollView 
        style={styles.branchList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.branchListContent}
      >
        {filteredBranches.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="location-outline" size={64} color={Colors.textSecondary} />
            <Text style={styles.emptyStateText}>Tidak ada cabang ditemukan</Text>
          </View>
        ) : (
          filteredBranches.map((branch) => (
            <TouchableOpacity
              key={branch.id}
              style={styles.branchCard}
              onPress={() => navigation.navigate('BranchDetail', { branch })}
              disabled={!branch.available}
              activeOpacity={0.7}
            >
              <View style={styles.branchHeader}>
                <View style={styles.branchImage}>
                  <Ionicons name="car-sport" size={32} color={Colors.primary} />
                </View>
                <View style={styles.branchInfo}>
                  <Text style={styles.branchName}>{branch.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={14} color="#FF9500" fill="#FF9500" />
                    <Text style={styles.ratingText}>{branch.rating}</Text>
                  </View>
                </View>
                <View style={styles.availabilityBadge}>
                  <View 
                    style={[
                      styles.availabilityDot, 
                      { backgroundColor: getAvailabilityColor(branch.available) }
                    ]} 
                  />
                  <Text 
                    style={[
                      styles.availabilityText,
                      { color: getAvailabilityColor(branch.available) }
                    ]}
                  >
                    {branch.available ? 'Tersedia' : 'Penuh'}
                  </Text>
                </View>
              </View>

              <View style={styles.branchDetails}>
                <View style={styles.detailRow}>
                  <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText} numberOfLines={1}>{branch.address}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{branch.hours}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="call-outline" size={16} color={Colors.textSecondary} />
                  <Text style={styles.detailText}>{branch.phone}</Text>
                </View>
              </View>

              <View style={styles.branchFooter}>
                <View style={styles.distanceContainer}>
                  <Ionicons name="navigate" size={16} color={Colors.primary} />
                  <Text style={styles.distanceText}>{branch.distance}</Text>
                </View>
                <TouchableOpacity 
                  style={[
                    styles.bookButton,
                    !branch.available && styles.bookButtonDisabled
                  ]}
                  onPress={() => navigation.navigate('BookingForm', { branch })}
                  disabled={!branch.available}
                >
                  <Text style={styles.bookButtonText}>
                    {branch.available ? 'Booking Sekarang' : 'Tidak Tersedia'}
                  </Text>
                  <Ionicons name="arrow-forward" size={16} color={Colors.textLight} />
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
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    fontSize: 16,
    color: Colors.text,
  },
  cityFilter: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cityFilterContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  cityChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.background,
    marginRight: Spacing.sm,
  },
  cityChipActive: {
    backgroundColor: Colors.primary,
  },
  cityChipText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  cityChipTextActive: {
    color: Colors.textLight,
    fontWeight: '600',
  },
  branchList: {
    flex: 1,
  },
  branchListContent: {
    padding: Spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyStateText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
  },
  branchCard: {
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
  branchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  branchImage: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  branchInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  branchName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginLeft: Spacing.xs,
  },
  availabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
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
  branchDetails: {
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  detailText: {
    flex: 1,
    marginLeft: Spacing.sm,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  branchFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distanceText: {
    fontSize: 14,
    color: Colors.primary,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  bookButtonDisabled: {
    backgroundColor: Colors.textSecondary,
  },
  bookButtonText: {
    color: Colors.textLight,
    fontSize: 14,
    fontWeight: '600',
    marginRight: Spacing.xs,
  },
});
