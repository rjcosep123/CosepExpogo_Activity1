import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#EFEFEF', dark: '#2C2C2C' }}
      headerImage={
        <Image
          source={require('@/assets/images/prof.png')}
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">My Projects</ThemedText>
      </ThemedView>
      <ThemedText style={styles.introText}>
        Here are some of the projects I’ve worked on during my journey as a IT Student. 
        Each one reflects my growth and practice with different tools and frameworks.
      </ThemedText>

      {/* Project 1 */}
      <Collapsible title="COMGEN Login Page">
        <ThemedText style={styles.projectText}>
          A simple login page I created during my first year as practice. 
          It was built using <ThemedText type="defaultSemiBold">HTML, CSS, and JavaScript</ThemedText>. 
          This project helped me build my foundation in web development and UI design.
        </ThemedText>
        <Image
          source={require('@/assets/images/comgen.png')}
          style={styles.projectImage}
        />
      </Collapsible>

      {/* Project 2 */}
      <Collapsible title="Trailblazer: Dormitory Reservation System">
        <ThemedText style={styles.projectText}>
          Developed in my second year, this is a <ThemedText type="defaultSemiBold">Dormitory Reservation System</ThemedText> 
          built with the <ThemedText type="defaultSemiBold">Laravel framework</ThemedText>. 
          It introduced me to full-stack development concepts such as authentication, 
          database management, and user interaction in a real-world style project.
        </ThemedText>
        <Image
          source={require('@/assets/images/trailblazer.png')}
          style={styles.projectImage}
        />
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    width: 430,
    height: 300,
    resizeMode: 'contain',
    alignSelf: 'center',
    opacity: 0.9, // slight transparency for background feel
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  introText: {
    marginBottom: 16,
    fontSize: 16,
    lineHeight: 22,
  },
  projectText: {
    marginBottom: 12,
    fontSize: 15,
    lineHeight: 21,
  },
  projectImage: {
    width: 260,
    height: 150,
    borderRadius: 12,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 15,
  },
});
