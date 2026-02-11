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
import { Colors, Spacing, BorderRadius, EtiquetteCategories } from '../constants/Colors';

const { width } = Dimensions.get('window');

export default function EtiquetteScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedRule, setExpandedRule] = useState(null);

  const categories = [
    { key: 'all', label: 'Semua' },
    { key: 'general', label: 'Umum' },
    { key: 'waiting', label: 'Menunggu' },
    { key: 'service', label: 'Servis' },
    { key: 'payment', label: 'Pembayaran' },
    { key: 'feedback', label: 'Ulasan' },
  ];

  const etiquetteRules = [
    {
      id: '1',
      title: 'Datang Tepat Waktu',
      description: 'Harap datang 5-10 menit sebelum jadwal servis untuk processed dengan baik. Kehadiran tepat waktu membantu kami mengatur antrian dan memastikan servis kendaraan Anda dimulai sesuai jadwal.',
      category: 'waiting',
      priority: 1,
      icon: 'time-outline',
    },
    {
      id: '2',
      title: 'Siapkan Dokumen',
      description: 'Bawa STNK dan dokumen kendaraan yang diperlukan sebelum datang ke bengkel. Pastikan dokumen masih berlaku dan dalam kondisi baik.',
      category: 'service',
      priority: 2,
      icon: 'document-text-outline',
    },
    {
      id: '3',
      title: 'Patuhi Antrian',
      description: 'Sistem antrian dibuat untuk kenyamanan bersama. Mohon sabar menunggu giliran Anda. Kami akan berusaha memberikan pelayanan terbaik dalam waktu sesingkat mungkin.',
      category: 'waiting',
      priority: 3,
      icon: 'people-outline',
    },
    {
      id: '4',
      title: 'Bayar Tepat Waktu',
      description: 'Lakukan pembayaran segera setelah servis selesai. Pembayaran yang tepat waktu membantu kami menjaga kualitas layanan dan operasional bengkel.',
      category: 'payment',
      priority: 4,
      icon: 'card-outline',
    },
    {
      id: '5',
      title: 'Berikan Ulasan',
      description: 'Masukan Anda sangat berharga untuk meningkatkan pelayanan kami. Berikan penilaian dan ulasan setelah servis selesai.',
      category: 'feedback',
      priority: 5,
      icon: 'star-outline',
    },
    {
      id: '6',
      title: 'Jaga Ketenangan',
      description: 'Hindari membuat keributan atau mengganggu proses servis. Area bengkel adalah tempat kerja yang memerlukan konsentrasi.',
      category: 'general',
      priority: 6,
      icon: 'volume-mute-outline',
    },
    {
      id: '7',
      title: 'Parkir dengan Rapi',
      description: 'Parkirkan kendaraan di area yang telah ditentukan. Jangan menghalangi jalur masuk atau area kerja teknisi.',
      category: 'general',
      priority: 7,
      icon: 'car-outline',
    },
    {
      id: '8',
      title: 'Komunikasikan Kebutuhan',
      description: 'Sampaikan keluhan atau kebutuhan servis dengan jelas kepada teknisi atau customer service. Detail yang Anda berikan sangat membantu.',
      category: 'service',
      priority: 8,
      icon: 'chatbubble-outline',
    },
  ];

  const filteredRules = selectedCategory === 'all' 
    ? etiquetteRules 
    : etiquetteRules.filter(rule => rule.category === selectedCategory);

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

  const toggleExpand = (id) => {
    setExpandedRule(expandedRule === id ? null : id);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Panduan Etiket</Text>
        <Text style={styles.headerSubtitle}>
          {etiquetteRules.length} aturan etiket
        </Text>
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
            key={category.key}
            style={[
              styles.filterChip,
              selectedCategory === category.key && styles.filterChipActive,
            ]}
            onPress={() => setSelectedCategory(category.key)}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedCategory === category.key && styles.filterChipTextActive,
              ]}
            >
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Etiquette List */}
      <ScrollView
        style={styles.ruleList}
        contentContainerStyle={styles.ruleListContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredRules.map((rule) => (
          <TouchableOpacity
            key={rule.id}
            style={styles.ruleCard}
            onPress={() => toggleExpand(rule.id)}
            activeOpacity={0.7}
          >
            <View style={styles.ruleHeader}>
              <View style={[
                styles.ruleIcon,
                { backgroundColor: `${getCategoryColor(rule.category)}20` }
              ]}>
                <Ionicons name={rule.icon} size={24} color={getCategoryColor(rule.category)} />
              </View>
              <View style={styles.ruleInfo}>
                <Text style={styles.ruleTitle}>{rule.title}</Text>
                <View style={styles.ruleMeta}>
                  <View style={[
                    styles.categoryBadge,
                    { backgroundColor: `${getCategoryColor(rule.category)}20` }
                  ]}>
                    <Text style={[
                      styles.categoryBadgeText,
                      { color: getCategoryColor(rule.category) }
                    ]}>
                      {EtiquetteCategories[rule.category]}
                    </Text>
 {EtiquetteCategories                  </View>
                  <Text style={styles.priorityText}>Prioritas #{rule.priority}</Text>
                </View>
              </View>
              <Ionicons 
                name={expandedRule === rule.id ? 'chevron-up' : 'chevron-down'} 
                size={20} 
                color={Colors.textSecondary} 
              />
            </View>
            
            {expandedRule === rule.id && (
              <View style={styles.ruleDescription}>
                <Text style={styles.descriptionText}>{rule.description}</Text>
                <View style={styles.tipBox}>
                  <Ionicons name="bulb" size={16} color={Colors.warning} />
                  <Text style={styles.tipBoxText}>
                    {rule.category === 'waiting' && 'Tips: Jika terlambat, hubungi kami terlebih dahulu'}
                    {rule.category === 'service' && 'Tips: Foto kondisi kendaraan sebelum diserahkan'}
                    {rule.category === 'payment' && 'Tips: Kami menerima pembayaran digital'}
                    {rule.category === 'feedback' && 'Tips: Ulasan Anda membantu kami berkembang'}
                    {rule.category === 'general' && 'Tips: Patuhi semua panduan untuk kenyamanan bersama'}
                  </Text>
                </View>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Quick Tips Section */}
      <View style={styles.quickTips}>
        <View style={styles.quickTipsHeader}>
          <Ionicons name="sparkles" size={20} color={Colors.warning} />
          <Text style={styles.quickTipsTitle}>Tips Cepat</Text>
        </View>
        <View style={styles.quickTipsContent}>
          <View style={styles.quickTip}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.quickTipText}>Booking online untuk menghindari antrian</Text>
          </View>
          <View style={styles.quickTip}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.quickTipText}>Bawa kendaraan dalam kondisi bersih</Text>
          </View>
          <View style={styles.quickTip}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.quickTipText}>Siapkan pertanyaan untuk teknisi</Text>
          </View>
          <View style={styles.quickTip}>
            <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
            <Text style={styles.quickTipText}>Simpan struk servis dengan baik</Text>
          </View>
        </View>
      </View>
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
  ruleList: {
    flex: 1,
  },
  ruleListContent: {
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
  },
  ruleIcon: {
    width: 48,
    height: 48,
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
  ruleDescription: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  descriptionText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  tipBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF9E6',
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    marginTop: Spacing.md,
  },
  tipBoxText: {
    flex: 1,
    marginLeft: Spacing.sm,
    fontSize: 12,
    color: '#8B6914',
  },
  quickTips: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  quickTipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  quickTipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  quickTipsContent: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  quickTip: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  quickTipText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
    flex: 1,
  },
});
