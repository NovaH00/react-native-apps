export type Student = {
  studentId: string;
  name: string;
  className: string;
  academicScore: number;
  conductScore: number;
};

export const students: Student[] = [
  {
    studentId: '124000095',
    name: 'Trần Tây',
    className: '24AI111',
    academicScore: 9.2,
    conductScore: 95,
  },
  {
    studentId: '124000101',
    name: 'Nguyễn Minh Anh',
    className: '24AI111',
    academicScore: 9.0,
    conductScore: 92,
  },
  {
    studentId: '124000112',
    name: 'Lê Quốc Bảo',
    className: '24AI111',
    academicScore: 8.8,
    conductScore: 90,
  },
  {
    studentId: '124000118',
    name: 'Phạm Thu Hà',
    className: '24AI112',
    academicScore: 8.6,
    conductScore: 94,
  },
  {
    studentId: '124000123',
    name: 'Võ Hoàng Nam',
    className: '24AI112',
    academicScore: 8.6,
    conductScore: 88,
  },
  {
    studentId: '124000130',
    name: 'Đỗ Khánh Linh',
    className: '24AI113',
    academicScore: 8.4,
    conductScore: 91,
  },
];

export const studentsByAcademicScore = [...students].sort(
  (a, b) =>
    b.academicScore - a.academicScore ||
    b.conductScore - a.conductScore ||
    a.name.localeCompare(b.name),
);

export const studentsByConductScore = [...students].sort(
  (a, b) =>
    b.conductScore - a.conductScore ||
    b.academicScore - a.academicScore ||
    a.name.localeCompare(b.name),
);
