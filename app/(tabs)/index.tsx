import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D1E8CF', dark: '#064E3B' }} // Financial Green
      headerImage={
        <View style={styles.headerContent}>
           <ThemedText type="title" style={styles.headerTitle}>$4,250.00</ThemedText>
           <ThemedText style={styles.headerSubtitle}>Total Balance</ThemedText>
        </View>
      }>
      
      {/* 1. Quick Summary Cards */}
      <ThemedView style={styles.summaryContainer}>
        <ThemedView style={[styles.card, { backgroundColor: '#E1F5FE' }]}>
          <ThemedText type="defaultSemiBold" style={{ color: '#0288D1' }}>Salary</ThemedText>
          <ThemedText type="subtitle">$5,000</ThemedText>
        </ThemedView>
        
        <ThemedView style={[styles.card, { backgroundColor: '#FFEBEE' }]}>
          <ThemedText type="defaultSemiBold" style={{ color: '#D32F2F' }}>Spent</ThemedText>
          <ThemedText type="subtitle">$750</ThemedText>
        </ThemedView>
      </ThemedView>

      {/* 2. Breakdown Section */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Monthly Budget</ThemedText>
        
        <ThemedView style={styles.row}>
          <ThemedText>Rent & Utilities</ThemedText>
          <ThemedText type="defaultSemiBold">$1,200</ThemedText>
        </ThemedView>

        <ThemedView style={styles.row}>
          <ThemedText>Groceries</ThemedText>
          <ThemedText type="defaultSemiBold">$400</ThemedText>
        </ThemedView>

        <ThemedView style={styles.row}>
          <ThemedText>Entertainment</ThemedText>
          <ThemedText type="defaultSemiBold">$150</ThemedText>
        </ThemedView>
      </ThemedView>

      {/* 3. Action Button Suggestion */}
      <ThemedView style={styles.footerContainer}>
        <ThemedText style={styles.helpText}>
          Keep track of every dollar. You have **$2,500** remaining for the month.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerContent: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    paddingTop: 10,
  },
  headerSubtitle: {
    opacity: 0.7,
  },
  summaryContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginTop: -20, // Pull cards up over the header slightly
    backgroundColor: 'transparent',
  },
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionContainer: {
    padding: 20,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  footerContainer: {
    padding: 20,
    alignItems: 'center',
  },
  helpText: {
    textAlign: 'center',
    opacity: 0.6,
    fontSize: 14,
  },
});