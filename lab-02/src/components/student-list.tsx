import { StyleSheet, Text, View } from 'react-native';

import { Color, Layout, Space, Type } from '@/constants/theme';
import {
  studentsByAcademicScore,
  studentsByConductScore,
  type Student,
} from '@/data/students';

export function StudentList() {
  return (
    <View style={styles.lists}>
      <StudentRanking
        title="Theo điểm học tập"
        note="Điểm rèn luyện làm tiêu chí phụ."
        students={studentsByAcademicScore}
        getScore={(student) => student.academicScore.toFixed(1)}
      />

      <StudentRanking
        title="Theo điểm rèn luyện"
        note="Điểm học tập làm tiêu chí phụ."
        students={studentsByConductScore}
        getScore={(student) => String(student.conductScore)}
      />
    </View>
  );
}

function StudentRanking({
  title,
  note,
  students,
  getScore,
}: {
  title: string;
  note: string;
  students: Student[];
  getScore: (student: Student) => string;
}) {
  return (
    <View style={styles.listBlock}>
      <View style={styles.listHead}>
        <Text style={styles.listTitle}>{title}</Text>
        <Text style={styles.listOrder}>Giảm dần</Text>
      </View>
      <Text style={styles.note}>{note}</Text>

      <View style={styles.panel}>
        {students.map((student, index) => (
          <View
            key={student.studentId}
            style={[styles.studentRow, index === students.length - 1 && styles.lastRow]}>
            <Text style={styles.rank}>{String(index + 1).padStart(2, '0')}</Text>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.studentMeta}>
                {student.studentId} · {student.className}
              </Text>
            </View>
            <Text style={styles.score}>{getScore(student)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  lists: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Space.x5,
  },
  listBlock: {
    flexBasis: 300,
    flexGrow: 1,
    minWidth: 0,
  },
  listHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: Space.x3,
    marginBottom: Space.x2,
  },
  listTitle: {
    fontFamily: Type.family,
    fontSize: Type.size.value,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.value,
    color: Color.text,
  },
  listOrder: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.textMuted,
  },
  note: {
    maxWidth: Layout.proseWidth,
    marginBottom: Space.x4,
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.body,
    color: Color.textSecondary,
  },
  panel: {
    backgroundColor: Color.surface,
    borderWidth: Layout.borderWidth,
    borderColor: Color.borderSubtle,
    borderRadius: Layout.radius,
  },
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.x3,
    paddingVertical: Space.x4,
    paddingHorizontal: Space.x5,
    borderBottomWidth: Layout.borderWidth,
    borderBottomColor: Color.borderSubtle,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rank: {
    width: Space.x6,
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.body,
    color: Color.textMuted,
    fontVariant: ['tabular-nums'],
  },
  studentInfo: {
    flex: 1,
    gap: Space.x1,
  },
  studentName: {
    fontFamily: Type.family,
    fontSize: Type.size.body,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.body,
    color: Color.text,
  },
  studentMeta: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  score: {
    minWidth: Space.x10,
    textAlign: 'right',
    fontFamily: Type.family,
    fontSize: Type.size.value,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.value,
    color: Color.text,
    fontVariant: ['tabular-nums'],
  },
});
