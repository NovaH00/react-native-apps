import { Tabs } from 'expo-router';

import { Color, Layout, Type } from '@/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Color.accent,
        tabBarInactiveTintColor: Color.textSecondary,
        tabBarStyle: {
          backgroundColor: Color.canvas,
          borderTopWidth: Layout.borderWidth,
          borderTopColor: Color.border,
        },
        tabBarIcon: () => null,
        tabBarIconStyle: {
          display: 'none',
        },
        tabBarLabelStyle: {
          fontFamily: Type.family,
          fontSize: Type.size.caption,
          fontWeight: Type.weight.bold,
          lineHeight: Type.lineHeight.caption,
        },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Sinh viên' }} />
      <Tabs.Screen name="events" options={{ title: 'Sự kiện' }} />
    </Tabs>
  );
}
