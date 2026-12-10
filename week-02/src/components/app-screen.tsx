import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Color, Layout, Space, Type } from '@/constants/theme';

type AppScreenProps = {
  title: string;
  children: ReactNode;
};

export function AppScreen({ title, children }: AppScreenProps) {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <Text style={styles.location}>{title}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Color.canvas,
  },
  header: {
    borderBottomWidth: Layout.borderWidth,
    borderBottomColor: Color.border,
    backgroundColor: Color.canvas,
  },
  headerInner: {
    width: '100%',
    maxWidth: Layout.contentWidth,
    alignSelf: 'center',
    paddingHorizontal: Space.x6,
    paddingVertical: Space.x5,
  },
  location: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.caption,
    letterSpacing: Type.tracking.wide,
    color: Color.accent,
  },
  content: {
    width: '100%',
    maxWidth: Layout.contentWidth,
    alignSelf: 'center',
    paddingHorizontal: Space.x6,
    paddingTop: Space.x8,
    paddingBottom: Space.x16,
  },
});
