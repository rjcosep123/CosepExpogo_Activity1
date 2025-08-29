import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/joshua.png')}
          style={styles.reactLogo}
        />
      }>
      
      {/* Greeting */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText style={styles.greetingText}>Hello!</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Name */}
      <ThemedView style={styles.nameContainer}>
        <ThemedText style={styles.introText}>
          I'm
        </ThemedText>
        <ThemedText style={styles.nameText}>
          Robert Joshua Cosep
        </ThemedText>
      </ThemedView>

      {/* Bio */}
      <ThemedView style={styles.bioContainer}>
        <ThemedText style={styles.bioText}>
          A proud student of the{" "}
          <ThemedText style={styles.highlightText}>
            University of Science and Technology of Southern Philippines (USTP)
          </ThemedText>
          , currently in my 3rd year of{" "}
          <ThemedText style={styles.highlightText}>
            Information Technology
          </ThemedText>
          . Passionate about technology, eager to learn, and aspiring to become
          a skilled IT professional in the future.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 250,
    width: 400,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30, // more space at the top
    marginBottom: 15,
    gap: 6,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF6347',
  },
  nameContainer: {
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 10, // prevents text cut at top
  },
  introText: {
    fontSize: 18,
    color: '#CCCCCC',
    marginBottom: 4,
  },
  nameText: {
    fontSize: 34, // slightly larger
    lineHeight: 42, // makes sure top/bottom aren’t cut
    fontWeight: '800',
    color: '#FF6347',
    textAlign: 'center',
  },
  bioContainer: {
    paddingHorizontal: 24,
    marginTop: 10,
    alignItems: 'center',
  },
  bioText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    color: '#EDEDED',
  },
  highlightText: {
    fontWeight: '700',
    color: '#FF6347',
  },
});
