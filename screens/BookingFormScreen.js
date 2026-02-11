import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, ServiceCategories } from '../constants/Colors';

export default function BookingFormScreen({ route, navigation }) {
  const { branch, service } = route?.params || {};
  
  const [selectedService, setSelectedService] = useState(service || null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [complaint, setComplaint] = useState('');
  const [notes, setNotes] = useState('');

  const services = [
    { id: '1', name: 'Servis Ringan', price: '150.000', duration: '60 menit', category: 'regular' },
    { id: '2', name: 'Servis Berkala', price: '300.000', duration: '120 menit', category: 'regular' },
    { id: '3', name: 'Ganti Oli', price: '80.000', duration: '30 menit', category: 'maintenance' },
    { id: '4', name: 'AC Service', price: '200.000', duration: '90 menit', category: 'maintenance' },
    { id: '5', name: 'Wheel Alignment', price: '100.000', duration: '45 menit', category: 'maintenance' },
    { id: '6', name: 'Tambal Ban', price: '50.000', duration: '30 menit', category: 'repair' },
  ];

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00',
  ];

  const vehicleTypes = ['Sedan', 'SUV', 'Hatchback', 'MPV', 'Motor', 'Truck'];

  const handleSubmit = () => {
    if (!selectedService || !selectedDate || !selectedTime || !vehicleNumber || !vehicleType) {
      Alert.alert('Peringatan', 'Mohon lengkapi semua data yang diperlukan');
      return;
    }

    Alert.alert(
      'Konfirmasi Booking',
      `Apakah data booking sudah benar?\n\n` +
      `Cabang: ${branch?.name || 'MobEng BSD'}\n` +
      `Layanan: ${selectedService.name}\n` +
      `Tanggal: ${selectedDate}\n` +
      `Jam: ${selectedTime}\n` +
      `Kendaraan: ${vehicleNumber} (${vehicleType})`,
      [
        { text: 'Batal', style: 'cancel' },
        { 
          text: 'Konfirmasi', 
          onPress: () => {
            Alert.alert('Sukses', 'Booking berhasil dibuat!', [
              { text: 'OK', onPress: () => navigation.navigate('Booking') }
            ]);
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Branch Info */}
        {branch && (
          <View style={styles.branchCard}>
            <Ionicons name="location" size={20} color={Colors.primary} />
            <View style={styles.branchInfo}>
              <Text style={styles.branchName}>{branch.name}</Text>
              <Text style={styles.branchAddress}>{branch.address}</Text>
            </View>
          </View>
        )}

        {/* Service Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pilih Layanan *</Text>
          {services.map((svc) => (
            <TouchableOpacity
              key={svc.id}
              style={[
                styles.serviceOption,
                selectedService?.id === svc.id && styles.serviceOptionSelected,
              ]}
              onPress={() => setSelectedService(svc)}
            >
              <View style={styles.serviceRadio}>
                {selectedService?.id === svc.id ? (
                  <Ionicons name="radio-button-on" size={20} color={Colors.primary} />
                ) : (
                  <Ionicons name="radio-button-off" size={20} color={Colors.textSecondary} />
                )}
              </View>
              <View style={styles.serviceDetails}>
                <Text style={styles.serviceName}>{svc.name}</Text>
                <Text style={styles.serviceMeta}>{svc.duration}</Text>
              </View>
              <Text style={styles.servicePrice}>Rp {Number(svc.price).toLocaleString('id-ID')}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pilih Tanggal *</Text>
          <TextInput
            style={styles.dateInput}
            placeholder="DD/MM/YYYY"
            value={selectedDate}
            onChangeText={setSelectedDate}
            placeholderTextColor={Colors.textSecondary}
          />
        </View>

        {/* Time Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pilih Jam *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.timeSlots}>
              {timeSlots.map((time) => (
                <TouchableOpacity
                  key={time}
                  style={[
                    styles.timeSlot,
                    selectedTime === time && styles.timeSlotSelected,
                  ]}
                  onPress={() => setSelectedTime(time)}
                >
                  <Text style={[
                    styles.timeSlotText,
                    selectedTime === time && styles.timeSlotTextSelected,
                  ]}>
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Vehicle Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informasi Kendaraan *</Text>
          <TextInput
            style={styles.input}
            placeholder="Nomor Kendaraan (contoh: B 1234 ABC)"
            value={vehicleNumber}
            onChangeText={setVehicleNumber}
            placeholderTextColor={Colors.textSecondary}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.vehicleTypes}>
            {vehicleTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.vehicleTypeChip,
                  vehicleType === type && styles.vehicleTypeChipSelected,
                ]}
                onPress={() => setVehicleType(type)}
              >
                <Text style={[
                  styles.vehicleTypeChipText,
                  vehicleType === type && styles.vehicleTypeChipTextSelected,
                ]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Complaint */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Keluhan Kendaraan</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Jelaskan keluhan atau masalah pada kendaraan Anda..."
            value={complaint}
            onChangeText={setComplaint}
            placeholderTextColor={Colors.textSecondary}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Additional Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Catatan Tambahan</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Catatan tambahan untuk teknisi..."
            value={notes}
            onChangeText={setNotes}
            placeholderTextColor={Colors.textSecondary}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* Summary */}
        {selectedService && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Ringkasan Booking</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Layanan:</Text>
              <Text style={styles.summaryValue}>{selectedService.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Durasi:</Text>
              <Text style={styles.summaryValue}>{selectedService.duration}</Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryTotal]}>
              <Text style={[styles.summaryLabel, styles.summaryTotalLabel]}>Total Biaya:</Text>
              <Text style={[styles.summaryValue, styles.summaryTotalValue]}>
                Rp {Number(selectedService.price).toLocaleString('id-ID')}
              </Text>
            </View>
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Konfirmasi Booking</Text>
          <Ionicons name="checkmark-circle" size={24} color={Colors.textLight} />
        </TouchableOpacity>

        <View style={styles.bottomSpacing} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  branchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  branchInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  branchName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  branchAddress: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  section: {
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  serviceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  serviceOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  serviceRadio: {
    marginRight: Spacing.sm,
  },
  serviceDetails: {
    flex: 1,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  serviceMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  dateInput: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  timeSlots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  timeSlot: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  timeSlotSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  timeSlotText: {
    fontSize: 14,
    color: Colors.text,
  },
  timeSlotTextSelected: {
    color: Colors.textLight,
    fontWeight: '600',
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.sm,
  },
  textArea: {
    minHeight: 80,
  },
  vehicleTypes: {
    marginTop: Spacing.xs,
  },
  vehicleTypeChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: Spacing.sm,
  },
  vehicleTypeChipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  vehicleTypeChipText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  vehicleTypeChipTextSelected: {
    color: Colors.textLight,
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    color: Colors.text,
  },
  summaryTotal: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  summaryTotalLabel: {
    fontWeight: '600',
    color: Colors.text,
  },
  summaryTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  submitButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  submitButtonText: {
    color: Colors.textLight,
    fontSize: 16,
    fontWeight: '600',
    marginRight: Spacing.sm,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});
