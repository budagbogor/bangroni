import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, EtiquetteCategories } from '../constants/Colors';

export default function ManageEtiquetteScreen({ navigation }) {
  const [rules, setRules] = useState([
    { id: '1', title: 'Datang Tepat Waktu', description: 'Harap datang 5-10 menit sebelum jadwal servis', category: 'waiting', priority: 1, isActive: true },
    { id: '2', title: 'Siapkan Dokumen', description: 'Bawa STNK dan dokumen kendaraan yang diperlukan', category: 'service', priority: 2, isActive: true },
    { id: '3', title: 'Patuhi Antrian', description: 'Sistem antrian dibuat untuk kenyamanan bersama', category: 'waiting', priority: 3, isActive: true },
    { id: '4', title: 'Bayar Tepat Waktu', description: 'Lakukan pembayaran segera setelah servis selesai', category: 'payment', priority: 4, isActive: true },
    { id: '5', title: 'Berikan Ulasan', description: 'Masukan Anda sangat berharga untuk meningkatkan pelayanan kami', category: 'feedback', priority: 5, isActive: true },
    { id: '6', title: 'Jaga Ketenangan', description: 'Hindari membuat keributan yang mengganggu proses servis', category: 'general', priority: 6, isActive: true },
    { id: '7', title: 'Parkir dengan Rapi', description: 'Parkirkan kendaraan di area yang telah ditentukan', category: 'general', priority: 7, isActive: true },
    { id: '8', title: 'Komunikasikan Kebutuhan', description: 'Sampaikan keluhan atau kebutuhan servis dengan jelas', category: 'service', priority: 8, isActive: true },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'general', 'waiting', 'service', 'payment', 'feedback'];

  const filteredRules = selectedCategory === 'all' 
    ? rules 
    : rules.filter(rule => rule.category === selectedCategory);

  const toggleRuleStatus = (id) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, isActive: !rule.isActive } : rule
    ));
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Hapus Aturan',
      'Apakah Anda yakin ingin menghapus aturan etiket ini?',
      [
        { text: 'Batal', style: 'cancel' },
        { 
          text: 'Hapus', 
          style: 'destructive',
          onPress: () => setRules(rules.filter(rule => rule.id !== id))
        }
      ]
    );
  };

  const handleEdit = (rule) => {
    Alert.alert('Edit Aturan', `Edit: ${rule.title}`);
  };

  const handleAddNew = () => {
    Alert.alert('Tambah Aturan', 'Buka form tambah aturan baru?');
  };

  const getCategoryColor = (category) => {
    const colors = {
      general: Colors.primary,
      waiting: '#FF9500',
      service: Colors.secondary,
      payment: '#5856D6',
      feedback: '#FF3B30',
    };
    return colors[category] || Colors.primary;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      general: 'people-outline',
      waiting: 'time-outline',
      service: 'construct-outline',
      payment: 'card-outline',
      feedback: 'star-outline',
    };
    return icons[category] || 'book-outline';
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Kelola Etiket</Text>
          <Text style={styles.headerSubtitle}>{rules.length} aturan etiket</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddNew}>
          <Ionicons name="add" size={20} color={Colors.textLight} />
          <Text style={styles.addButtonText}>Tambah</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterChip,
              selectedCategory === category && styles.filterChipActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[
              styles.filterChipText,
              selectedCategory === category && styles.filterChipTextActive,
            ]}>
              {category === 'all' ? 'Semua' : EtiquetteCategories[category]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{rules.length}</Text>
          <Text style={styles.statLabel}>Total Aturan</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: Colors.success }]}>
            {rules.filter(r => r.isActive).length}
          </Text>
          <Text style={styles.statLabel}>Aktif</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: Colors.error }]}>
            {rules.filter(r => !r.isActive).length}
          </Text>
          <Text style={styles.statLabel}>Nonaktif</Text>
        </View>
      </View>

      {/* Rules List */}
      <View style={styles.rulesList}>
        {filteredRules.map((rule) => (
          <View key={rule.id} style={styles.ruleCard}>
            <View style={styles.ruleHeader}>
              <View style={[styles.ruleIcon, { backgroundColor: `${getCategoryColor(rule.category)}20` }]}>
                <Ionicons name={getCategoryIcon(rule.category)} size={20} color={getCategoryColor(rule.category)} />
              </View>
              <View style={styles.ruleInfo}>
                <Text style={styles.ruleTitle}>{rule.title}</Text>
                <View style={styles.ruleMeta}>
                  <View style={[styles.categoryBadge, { backgroundColor: `${getCategoryColor(rule.category)}20` }]}>
                    <Text style={[styles.categoryBadgeText, { color: getCategoryColor(rule.category) }]}>
                      {EtiquetteCategories[rule.category]}
                    </Text>
                  </View>
                  <Text style={styles.priorityText}>Prioritas #{rule.priority}</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={[
                  styles.statusToggle,
                  rule.isActive ? styles.statusToggleActive : styles.statusToggleInactive
                ]}
                onPress={() => toggleRuleStatus(rule.id)}
              >
                <Text style={[
                  styles.statusToggleText,
                  rule.isActive && styles.statusToggleTextActive
                ]}>
                  {rule.isActive ? 'Aktif' : 'Nonaktif'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.ruleDescription} numberOfLines={2}>
              {rule.description}
            </Text>

            <View style={styles.ruleActions}>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleEdit(rule)}>
                <Ionicons name="create-outline" size={16} color={Colors.primary} />
                <Text style={styles.actionButtonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={() => handleDelete(rule.id)}>
                <Ionicons name="trash-outline" size={16} color={Colors.error} />
                <Text style={[styles.actionButtonText, { color: Colors.error }]}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {/* Bulk Actions */}
      <View style={styles.bulkActions}>
        <TouchableOpacity style={styles.bulkActionButton}>
          <Ionicons name="refresh-outline" size={20} color={Colors.primary} />
          <Text style={styles.bulkActionText}>Reset Priority</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bulkActionButton}>
          <Ionicons name="download-outline" size={20} color={Colors.primary} />
          <Text style={styles.bulkActionText}>Export</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bulkActionButton}>
          <Ionicons name="copy-outline" size={20} color={Colors.primary} />
          <Text style={styles.bulkActionText}>Duplicate</Text>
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  addButtonText: {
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
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.background,
    marginRight: Spacing.sm,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterChipText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  filterChipTextActive: {
    color: Colors.textLight,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    marginHorizontal: Spacing.xs,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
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
  rulesList: {
    padding: Spacing.lg,
  },
  ruleCard: {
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
  ruleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  ruleIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ruleInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  ruleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  ruleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  priorityText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
  },
  statusToggle: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
  },
  statusToggleActive: {
    backgroundColor: Colors.success,
  },
  statusToggleInactive: {
    backgroundColor: Colors.border,
  },
  statusToggleText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  statusToggleTextActive: {
    color: Colors.textLight,
    fontWeight: '600',
  },
  ruleDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  ruleActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  actionButtonText: {
    fontSize: 14,
    color: Colors.primary,
    marginLeft: Spacing.xs,
  },
  bulkActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  bulkActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulkActionText: {
    fontSize: 14,
    color: Colors.primary,
    marginLeft: Spacing.xs,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});
