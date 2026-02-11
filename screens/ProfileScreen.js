import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';

export default function ProfileScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const userProfile = {
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+62 812 3456 7890',
    memberSince: '2024',
    totalBookings: 12,
    totalSpent: 'Rp 3.500.000',
  };

  const menuItems = [
    {
      title: 'Informasi Pribadi',
      icon: 'person-outline',
      screen: 'PersonalInfo',
      description: 'Kelola data diri Anda',
    },
    {
      title: 'Kendaraan Saya',
      icon: 'car-outline',
      screen: 'MyVehicles',
      description: 'Kelola kendaraan terdaftar',
    },
    {
      title: 'Riwayat Booking',
      icon: 'time-outline',
      screen: 'BookingHistory',
      description: 'Lihat riwayat servis',
    },
    {
      title: 'Pembayaran',
      icon: 'card-outline',
      screen: 'PaymentMethods',
      description: 'Kelola metode pembayaran',
    },
    {
      title: 'Notifikasi',
      icon: 'notifications-outline',
      screen: 'Notifications',
      description: 'Pengaturan notifikasi',
      hasSwitch: true,
      switchValue: notifications,
      onSwitchChange: setNotifications,
    },
    {
      title: 'Keamanan',
      icon: 'shield-checkmark-outline',
      screen: 'Security',
      description: 'Ubah password & PIN',
    },
    {
      title: 'Bantuan',
      icon: 'help-circle-outline',
      screen: 'Help',
      description: 'FAQ & Hubungi kami',
    },
    {
      title: 'Tentang',
      icon: 'information-circle-outline',
      screen: 'About',
      description: 'Versi aplikasi & info',
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Konfirmasi Keluar',
      'Apakah Anda yakin ingin keluar dari aplikasi?',
      [
        { text: 'Batal', style: 'cancel' },
        { 
          text: 'Keluar', 
          style: 'destructive',
          onPress: () => navigation.replace('Login')
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <TouchableOpacity style={styles.editAvatarButton}>
            <Ionicons name="camera" size={16} color={Colors.textLight} />
          </TouchableOpacity>
        </View>
        <Text style={styles.userName}>{userProfile.name}</Text>
        <Text style={styles.userEmail}>{userProfile.email}</Text>
        <View style={styles.memberBadge}>
          <Ionicons name="star" size={14} color="#FF9500" fill="#FF9500" />
          <Text style={styles.memberText}>Member sejak {userProfile.memberSince}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.totalBookings}</Text>
          <Text style={styles.statLabel}>Booking</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.totalSpent}</Text>
          <Text style={styles.statLabel}>Total Belanja</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionCard}>
          <Ionicons name="document-text-outline" size={24} color={Colors.primary} />
          <Text style={styles.quickActionText}>Invoice</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionCard}>
          <Ionicons name="gift-outline" size={24} color={Colors.secondary} />
          <Text style={styles.quickActionText}>Promo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionCard}>
          <Ionicons name="people-outline" size={24} color='#FF9500' />
          <Text style={styles.quickActionText}>Referral</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionCard}>
          <Ionicons name="heart-outline" size={24} color='#FF3B30' />
          <Text style={styles.quickActionText}>Favorit</Text>
        </TouchableOpacity>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pengaturan</Text>
        <View style={styles.menuList}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => {
                if (item.screen === 'Notifications') {
                  setNotifications(!notifications);
                } else {
                  // Navigation would go here
                }
              }}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon} size={20} color={Colors.primary} />
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuDescription}>{item.description}</Text>
                </View>
              </View>
              <View style={styles.menuItemRight}>
                {item.hasSwitch ? (
                  <Switch
                    value={item.switchValue}
                    onValueChange={item.onSwitchChange}
                    trackColor={{ false: Colors.border, true: Colors.primary }}
                    thumbColor={Colors.textLight}
                  />
                ) : (
                  <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* App Info */}
      <View style={styles.appInfo}>
        <Text style={styles.appVersion}>Etiket Bengkel v1.0.0</Text>
        <Text style={styles.appCopyright}>© 2025 MobEng. All rights reserved.</Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color={Colors.error} />
        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.textLight,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.round,
    padding: Spacing.sm,
    borderWidth: 3,
    borderColor: Colors.surface,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: Spacing.md,
  },
  userEmail: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    borderRadius: BorderRadius.round,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    marginTop: Spacing.sm,
  },
  memberText: {
    fontSize: 12,
    color: '#8B6914',
    marginLeft: Spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.lg,
    marginTop: -Spacing.md,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '22%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.sm,
    shadowColor: Colors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 10,
    color: Colors.text,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  menuList: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    marginLeft: Spacing.md,
  },
  menuTitle: {
    fontSize: 16,
    color: Colors.text,
  },
  menuDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  menuItemRight: {
    marginLeft: Spacing.sm,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  appVersion: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  appCopyright: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF0F0',
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  logoutText: {
    color: Colors.error,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});
