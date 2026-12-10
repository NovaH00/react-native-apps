import { AppScreen } from '@/components/app-screen';
import { StudentList } from '@/components/student-list';

export default function StudentsScreen() {
  return (
    <AppScreen title="Danh sách sinh viên">
      <StudentList />
    </AppScreen>
  );
}
