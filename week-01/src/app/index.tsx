import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Color, Layout, Space, Type } from '@/constants/theme';

type DetailRowProps = {
  label: string;
  value: string;
  tabular?: boolean;
  last?: boolean;
};

export default function Index() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <Text style={styles.location}>Hồ sơ sinh viên</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.identity}>
          <Text style={styles.fieldLabel}>Họ và Tên</Text>
          <Text style={styles.name}>Trần Tây</Text>
        </View>

        <View style={styles.panel}>
          <DetailRow label="MSSV" value="124000095" tabular />
          <DetailRow label="Lớp" value="24AI111" />
          <DetailRow label="Trường" value="Đại Học Lạc Hồng" last />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailRow({ label, value, tabular = false, last = false }: DetailRowProps) {
  return (
    <View style={[styles.row, last && styles.lastRow]}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, tabular && styles.tabularValue]}>{value}</Text>
    </View>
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
  identity: {
    paddingBottom: Space.x8,
  },
  fieldLabel: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.textSecondary,
  },
  name: {
    fontFamily: Type.family,
    fontSize: Type.size.display,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.display,
    letterSpacing: Type.tracking.tight,
    color: Color.text,
    marginTop: Space.x2,
  },
  panel: {
    backgroundColor: Color.surface,
    borderWidth: Layout.borderWidth,
    borderColor: Color.borderSubtle,
    borderRadius: Layout.radius,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.x4,
    paddingVertical: Space.x5,
    paddingHorizontal: Space.x6,
    borderBottomWidth: Layout.borderWidth,
    borderBottomColor: Color.borderSubtle,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    width: Space.x16 + Space.x8,
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.textSecondary,
  },
  rowValue: {
    flex: 1,
    fontFamily: Type.family,
    fontSize: Type.size.value,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.value,
    color: Color.text,
  },
  tabularValue: {
    fontVariant: ['tabular-nums'],
  },
});
