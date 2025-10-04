import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getResponsiveSize } from '../../lib/responsive';

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const responsive = getResponsiveSize(width);

  const handleGetStarted = () => {
    router.push('/(tabs)/advisor');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
        bounces={true}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.content, { maxWidth: responsive.maxWidth, paddingHorizontal: responsive.paddingMedium }]}>
          <View style={styles.header}>
            <View style={[styles.logoContainer, { width: responsive.iconLarge + 40, height: responsive.iconLarge + 40 }]}>
              <Ionicons name="wallet" size={responsive.iconLarge} color="#4f7f8c" />
            </View>
            <Text style={[styles.title, { fontSize: responsive.titleSize }]}>FinCoach</Text>
            <Text style={[styles.subtitle, { fontSize: responsive.headingSize }]}>Your AI-powered financial advisor</Text>
            <Text style={[styles.description, { fontSize: responsive.bodySize }]}>
              Take control of your finances with intelligent insights and goal tracking.
            </Text>
          </View>

          <View style={styles.features}>
            <View style={[styles.feature, { width: responsive.isSmallScreen ? '48%' : '48%', padding: responsive.paddingMedium }]}>
              <Ionicons name="analytics" size={responsive.iconMedium} color="#4f7f8c" />
              <Text style={[styles.featureText, { fontSize: responsive.bodySize }]}>Smart Analysis</Text>
            </View>
            <View style={[styles.feature, { width: responsive.isSmallScreen ? '48%' : '48%', padding: responsive.paddingMedium }]}>
              <Ionicons name="trophy" size={responsive.iconMedium} color="#4f7f8c" />
              <Text style={[styles.featureText, { fontSize: responsive.bodySize }]}>Goal Tracking</Text>
            </View>
            <View style={[styles.feature, { width: responsive.isSmallScreen ? '48%' : '48%', padding: responsive.paddingMedium }]}>
              <Ionicons name="chatbubbles" size={responsive.iconMedium} color="#4f7f8c" />
              <Text style={[styles.featureText, { fontSize: responsive.bodySize }]}>AI Advisor</Text>
            </View>
            <View style={[styles.feature, { width: responsive.isSmallScreen ? '48%' : '48%', padding: responsive.paddingMedium }]}>
              <Ionicons name="shield-checkmark" size={responsive.iconMedium} color="#4f7f8c" />
              <Text style={[styles.featureText, { fontSize: responsive.bodySize }]}>Privacy First</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
            <Text style={[styles.getStartedText, { fontSize: responsive.headingSize }]}>Get Started</Text>
            <Ionicons name="arrow-forward" size={responsive.iconSmall} color="#ffffff" />
          </TouchableOpacity>

          <View style={styles.trustBadge}>
            <Ionicons name="shield-checkmark" size={16} color="#34C759" />
            <Text style={[styles.trustText, { fontSize: responsive.smallSize }]}>Privacy Protected • No Registration Required</Text>
          </View>

          <View style={styles.additionalContent}>
            <Text style={[styles.additionalTitle, { fontSize: responsive.headingSize }]}>Why Choose FinCoach?</Text>
            <View style={styles.benefitsList}>
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={responsive.iconSmall} color="#34C759" />
                <Text style={[styles.benefitText, { fontSize: responsive.bodySize }]}>AI-powered insights tailored to your goals</Text>
              </View>
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={responsive.iconSmall} color="#34C759" />
                <Text style={[styles.benefitText, { fontSize: responsive.bodySize }]}>Real-time financial analysis and forecasting</Text>
              </View>
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={responsive.iconSmall} color="#34C759" />
                <Text style={[styles.benefitText, { fontSize: responsive.bodySize }]}>Secure, private, and completely free</Text>
              </View>
              <View style={styles.benefitItem}>
                <Ionicons name="checkmark-circle" size={responsive.iconSmall} color="#34C759" />
                <Text style={[styles.benefitText, { fontSize: responsive.bodySize }]}>Works on any device, anywhere</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 20,
  },
  content: {
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoContainer: {
    borderRadius: 60,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#4f7f8c',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    fontWeight: 'bold',
    color: '#4f7f8c',
    marginBottom: 8,
  },
  subtitle: {
    color: '#a5c6d5',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    color: '#6b7680',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
    marginTop: 20,
  },
  feature: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2b2f33',
  },
  featureText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  getStartedButton: {
    backgroundColor: '#4f7f8c',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  getStartedText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(52, 199, 89, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    alignSelf: 'center',
  },
  trustText: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '500',
  },
  additionalContent: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  additionalTitle: {
    color: '#4f7f8c',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  benefitsList: {
    gap: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2b2f33',
    gap: 12,
  },
  benefitText: {
    color: '#ffffff',
    flex: 1,
    lineHeight: 22,
  },
});