import { Course, CourseOffering, Day, TimeSlot } from './types';

// ─── Standard Time Slots (University of Lahore — Sem 6) ───
export const STANDARD_TIME_SLOTS: TimeSlot[] = [
  { id: 'slot-0', start: '08:00', end: '09:15' },
  { id: 'slot-1', start: '09:30', end: '10:45' },
  { id: 'slot-2', start: '11:00', end: '12:15' },
  { id: 'slot-3', start: '12:30', end: '13:45' },
  { id: 'slot-4', start: '14:00', end: '15:15' },
  { id: 'slot-5', start: '15:30', end: '16:45' },
];

// ─── Semester 6 Courses ───
export const COURSES: Course[] = [
  { id: 'os',       name: 'Operating Systems',             shortName: 'OS',       code: 'CS-604',  creditHours: 3, isLab: false },
  { id: 'os-lab',   name: 'Operating Systems Lab',         shortName: 'OS Lab',   code: 'CS-604L', creditHours: 1, isLab: true, parentCourseId: 'os' },
  { id: 'cn',       name: 'Computer Networks',             shortName: 'CN',       code: 'CS-601',  creditHours: 3, isLab: false },
  { id: 'cn-lab',   name: 'Computer Networks Lab',         shortName: 'CN Lab',   code: 'CS-601L', creditHours: 1, isLab: true, parentCourseId: 'cn' },
  { id: 'web',      name: 'Web Engineering',               shortName: 'Web',      code: 'CS-602',  creditHours: 3, isLab: false },
  { id: 'web-lab',  name: 'Web Engineering Lab',           shortName: 'Web Lab',  code: 'CS-602L', creditHours: 1, isLab: true, parentCourseId: 'web' },
  { id: 'tmbw',     name: 'Technical & Business Writing',  shortName: 'T&BW',     code: 'HU-605',  creditHours: 3, isLab: false },
  { id: 'advse',    name: 'Advanced Software Engineering', shortName: 'Adv.SE',   code: 'CS-603',  creditHours: 3, isLab: false },
  { id: 'spm',      name: 'Software Project Management',   shortName: 'SPM',      code: 'CS-606',  creditHours: 3, isLab: false },
];

// ─── All Course Offerings (section × teacher × schedule) ───
// Labs always span standard pairs: {0,1}=08:00–10:45  {2,3}=11:00–13:45  {4,5}=14:00–16:45
export const OFFERINGS: CourseOffering[] = [

  // ══════════════════════════════════════════════════════════
  //  BSCS-6A
  // ══════════════════════════════════════════════════════════

  { id: 'web-6a', courseId: 'web', teacher: 'Abdul Ghaffar', section: 'BSCS-6A',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 0, room: 'CS-004' },
      { day: 'Tuesday' as Day, slotIndex: 2, room: 'CS-002' },
    ] },
  { id: 'web-lab-6a', courseId: 'web-lab', teacher: 'Abdul Ghaffar', section: 'BSCS-6A',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 4, room: 'LAB-CS-003' },
      { day: 'Monday' as Day, slotIndex: 5, room: 'LAB-CS-003' },
    ] },
  { id: 'tmbw-6a', courseId: 'tmbw', teacher: 'Hamna', section: 'BSCS-6A',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 1, room: 'CS-204' },
      { day: 'Wednesday' as Day, slotIndex: 2, room: 'LB3-06' },
    ] },
  { id: 'advse-6a', courseId: 'advse', teacher: 'Dr. Atif Ikram', section: 'BSCS-6A',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'CS-004' },
      { day: 'Tuesday' as Day, slotIndex: 5, room: 'CS-005' },
    ] },
  { id: 'cn-6a', courseId: 'cn', teacher: 'Nadeem Akhtar', section: 'BSCS-6A',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'CS-002' },
      { day: 'Wednesday' as Day, slotIndex: 3, room: 'LB3-02' },
    ] },
  { id: 'cn-lab-6a', courseId: 'cn-lab', teacher: 'Arslan Latif', section: 'BSCS-6A',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LAB-CS-001' },
      { day: 'Thursday' as Day, slotIndex: 3, room: 'LAB-CS-001' },
    ] },
  { id: 'os-6a', courseId: 'os', teacher: 'Naveed Ahmad', section: 'BSCS-6A',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'CS-005' },
      { day: 'Wednesday' as Day, slotIndex: 4, room: 'CS-005' },
    ] },
  { id: 'os-lab-6a', courseId: 'os-lab', teacher: 'Hussnain Ayoub', section: 'BSCS-6A',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 4, room: 'LAB-CS-305' },
      { day: 'Thursday' as Day, slotIndex: 5, room: 'LAB-CS-305' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6B
  // ══════════════════════════════════════════════════════════

  { id: 'advse-6b', courseId: 'advse', teacher: 'Shehla Saeed', section: 'BSCS-6B',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 0, room: 'CS-001' },
      { day: 'Thursday' as Day, slotIndex: 1, room: 'LB3-102' },
    ] },
  { id: 'web-6b', courseId: 'web', teacher: 'Abdul Ghaffar', section: 'BSCS-6B',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'CS-001' },
      { day: 'Tuesday' as Day, slotIndex: 0, room: 'CS-004' },
    ] },
  { id: 'web-lab-6b', courseId: 'web-lab', teacher: 'Abdul Ghaffar', section: 'BSCS-6B',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'LAB-CS-003' },
      { day: 'Tuesday' as Day, slotIndex: 5, room: 'LAB-CS-003' },
    ] },
  { id: 'cn-6b', courseId: 'cn', teacher: 'M. Shahzad', section: 'BSCS-6B',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'LB3-03' },
      { day: 'Wednesday' as Day, slotIndex: 3, room: 'LB3-07' },
    ] },
  { id: 'cn-lab-6b', courseId: 'cn-lab', teacher: 'M. Shahzad', section: 'BSCS-6B',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LAB-CS-306' },
      { day: 'Thursday' as Day, slotIndex: 3, room: 'LAB-CS-306' },
    ] },
  { id: 'tmbw-6b', courseId: 'tmbw', teacher: 'Ali Anwar', section: 'BSCS-6B',
    schedule: [
      { day: 'Wednesday' as Day, slotIndex: 0, room: 'CS-204' },
      { day: 'Friday' as Day, slotIndex: 2, room: 'CS-204' },
    ] },
  { id: 'os-6b', courseId: 'os', teacher: 'Naveed Ahmad', section: 'BSCS-6B',
    schedule: [
      { day: 'Wednesday' as Day, slotIndex: 1, room: 'CS-005' },
      { day: 'Thursday' as Day, slotIndex: 4, room: 'CS-005' },
    ] },
  { id: 'os-lab-6b', courseId: 'os-lab', teacher: 'Hussnain Ayoub', section: 'BSCS-6B',
    schedule: [
      { day: 'Friday' as Day, slotIndex: 0, room: 'LAB-CS-004' },
      { day: 'Friday' as Day, slotIndex: 1, room: 'LAB-CS-004' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6C
  // ══════════════════════════════════════════════════════════

  { id: 'os-6c', courseId: 'os', teacher: 'Tayyaba', section: 'BSCS-6C',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 1, room: 'LB3-106' },
      { day: 'Thursday' as Day, slotIndex: 4, room: 'CS-004' },
    ] },
  { id: 'os-lab-6c', courseId: 'os-lab', teacher: 'Tayyaba', section: 'BSCS-6C',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 0, room: 'LAB-CS-004' },
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'LAB-CS-004' },
    ] },
  { id: 'cn-6c', courseId: 'cn', teacher: 'M. Shahzad', section: 'BSCS-6C',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'LB3-08' },
      { day: 'Thursday' as Day, slotIndex: 5, room: 'LB3-06' },
    ] },
  { id: 'cn-lab-6c', courseId: 'cn-lab', teacher: 'M. Shahzad', section: 'BSCS-6C',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'LAB-AHS-301' },
      { day: 'Tuesday' as Day, slotIndex: 5, room: 'LAB-AHS-301' },
    ] },
  { id: 'tmbw-6c', courseId: 'tmbw', teacher: 'Ra\'ana', section: 'BSCS-6C',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 4, room: 'CS-207' },
      { day: 'Wednesday' as Day, slotIndex: 2, room: 'LB3-08' },
    ] },
  { id: 'web-6c', courseId: 'web', teacher: 'M. Zaman', section: 'BSCS-6C',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 5, room: 'CS-005' },
      { day: 'Tuesday' as Day, slotIndex: 3, room: 'LB3-102' },
    ] },
  { id: 'web-lab-6c', courseId: 'web-lab', teacher: 'M. Zaman', section: 'BSCS-6C',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LAB-AHS-301' },
      { day: 'Thursday' as Day, slotIndex: 3, room: 'LAB-AHS-301' },
    ] },
  { id: 'advse-6c', courseId: 'advse', teacher: 'Rabab', section: 'BSCS-6C',
    schedule: [
      { day: 'Wednesday' as Day, slotIndex: 1, room: 'ITC-CS-306' },
      { day: 'Thursday' as Day, slotIndex: 0, room: 'ITC-CS-309' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6D
  // ══════════════════════════════════════════════════════════

  { id: 'os-6d', courseId: 'os', teacher: 'Arooba', section: 'BSCS-6D',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 1, room: 'LB3-03' },
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'EE2-406' },
    ] },
  { id: 'os-lab-6d', courseId: 'os-lab', teacher: 'Arooba', section: 'BSCS-6D',
    schedule: [
      { day: 'Wednesday' as Day, slotIndex: 4, room: 'LAB-CS-003' },
      { day: 'Wednesday' as Day, slotIndex: 5, room: 'LAB-CS-003' },
    ] },
  { id: 'cn-6d', courseId: 'cn', teacher: 'Nadeem Akhtar', section: 'BSCS-6D',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'LB3-106' },
      { day: 'Thursday' as Day, slotIndex: 5, room: 'CS-003' },
    ] },
  { id: 'cn-lab-6d', courseId: 'cn-lab', teacher: 'Arslan Latif', section: 'BSCS-6D',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'LAB-CS-306' },
      { day: 'Tuesday' as Day, slotIndex: 5, room: 'LAB-CS-306' },
    ] },
  { id: 'tmbw-6d', courseId: 'tmbw', teacher: 'Hamna', section: 'BSCS-6D',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 4, room: 'EE2-319' },
      { day: 'Wednesday' as Day, slotIndex: 3, room: 'LB3-102' },
    ] },
  { id: 'web-6d', courseId: 'web', teacher: 'Salman Irfan', section: 'BSCS-6D',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 5, room: 'LB3-02' },
      { day: 'Tuesday' as Day, slotIndex: 2, room: 'LB3-105' },
    ] },
  { id: 'web-lab-6d', courseId: 'web-lab', teacher: 'Salman Irfan', section: 'BSCS-6D',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 0, room: 'LAB-CS-306' },
      { day: 'Thursday' as Day, slotIndex: 1, room: 'LAB-CS-306' },
    ] },
  { id: 'advse-6d', courseId: 'advse', teacher: 'Shehla Saeed', section: 'BSCS-6D',
    schedule: [
      { day: 'Wednesday' as Day, slotIndex: 1, room: 'LB3-106' },
      { day: 'Thursday' as Day, slotIndex: 4, room: 'CS-001' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6E  (no Web — has SPM instead)
  // ══════════════════════════════════════════════════════════

  { id: 'advse-6e', courseId: 'advse', teacher: 'Shehla Saeed', section: 'BSCS-6E',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 1, room: 'CS-001' },
      { day: 'Wednesday' as Day, slotIndex: 2, room: 'CS-207' },
    ] },
  { id: 'os-6e', courseId: 'os', teacher: 'Arooba', section: 'BSCS-6E',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 3, room: 'CS-001' },
      { day: 'Tuesday' as Day, slotIndex: 2, room: 'LB3-02' },
    ] },
  { id: 'os-lab-6e', courseId: 'os-lab', teacher: 'Arooba', section: 'BSCS-6E',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 0, room: 'LAB-CS-002' },
      { day: 'Thursday' as Day, slotIndex: 1, room: 'LAB-CS-002' },
    ] },
  { id: 'cn-6e', courseId: 'cn', teacher: 'Raheela Batool', section: 'BSCS-6E',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 4, room: 'LB3-105' },
      { day: 'Thursday' as Day, slotIndex: 5, room: 'LB3-03' },
    ] },
  { id: 'cn-lab-6e', courseId: 'cn-lab', teacher: 'Raheela Batool', section: 'BSCS-6E',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'LAB-CS-301' },
      { day: 'Tuesday' as Day, slotIndex: 5, room: 'LAB-CS-301' },
    ] },
  { id: 'tmbw-6e', courseId: 'tmbw', teacher: 'Ali Anwar', section: 'BSCS-6E',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'CS-204' },
      { day: 'Thursday' as Day, slotIndex: 2, room: 'CS-206' },
    ] },
  { id: 'spm-6e', courseId: 'spm', teacher: 'Sadia Khalid', section: 'BSCS-6E',
    schedule: [
      { day: 'Wednesday' as Day, slotIndex: 3, room: 'CS-205' },
      { day: 'Thursday' as Day, slotIndex: 3, room: 'LB3-08' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6F  (no Web — has SPM instead)
  // ══════════════════════════════════════════════════════════

  { id: 'advse-6f', courseId: 'advse', teacher: 'Dr. Atif Ikram', section: 'BSCS-6F',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 1, room: 'CS-004' },
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'CS-001' },
    ] },
  { id: 'tmbw-6f', courseId: 'tmbw', teacher: 'Ra\'ana', section: 'BSCS-6F',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'CS-207' },
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LB3-03' },
    ] },
  { id: 'cn-6f', courseId: 'cn', teacher: 'M Zaman', section: 'BSCS-6F',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 3, room: 'CS-003' },
      { day: 'Thursday' as Day, slotIndex: 5, room: 'CS-206' },
    ] },
  { id: 'cn-lab-6f', courseId: 'cn-lab', teacher: 'M Zaman', section: 'BSCS-6F',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 0, room: 'LAB-AHS-301' },
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'LAB-AHS-301' },
    ] },
  { id: 'os-6f', courseId: 'os', teacher: 'Tayyaba', section: 'BSCS-6F',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 4, room: 'LB3-07' },
      { day: 'Tuesday' as Day, slotIndex: 3, room: 'LB3-03' },
    ] },
  { id: 'os-lab-6f', courseId: 'os-lab', teacher: 'Tayyaba', section: 'BSCS-6F',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 0, room: 'LAB-CS-004' },
      { day: 'Thursday' as Day, slotIndex: 1, room: 'LAB-CS-004' },
    ] },
  { id: 'spm-6f', courseId: 'spm', teacher: 'Rabiya Ali', section: 'BSCS-6F',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 5, room: 'LB3-07' },
      { day: 'Thursday' as Day, slotIndex: 4, room: 'LB3-01' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6G  (no Web — has SPM instead)
  // ══════════════════════════════════════════════════════════

  { id: 'tmbw-6g', courseId: 'tmbw', teacher: 'Marva Noor', section: 'BSCS-6G',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 1, room: 'CS-201' },
      { day: 'Tuesday' as Day, slotIndex: 0, room: 'LB3-102' },
    ] },
  { id: 'os-6g', courseId: 'os', teacher: 'M. Ali Ilyas', section: 'BSCS-6G',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 2, room: 'LB3-108' },
      { day: 'Thursday' as Day, slotIndex: 5, room: 'LB3-107' },
    ] },
  { id: 'os-lab-6g', courseId: 'os-lab', teacher: 'Hussnain Ayoub', section: 'BSCS-6G',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'LAB-CS-003' },
      { day: 'Monday' as Day, slotIndex: 3, room: 'LAB-CS-003' },
    ] },
  { id: 'advse-6g', courseId: 'advse', teacher: 'Dr. Atif Ikram', section: 'BSCS-6G',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 5, room: 'CS-004' },
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'CS-005' },
    ] },
  { id: 'cn-6g', courseId: 'cn', teacher: 'Nadeem Akhtar', section: 'BSCS-6G',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 3, room: 'LB3-07' },
      { day: 'Thursday' as Day, slotIndex: 3, room: 'CS-003' },
    ] },
  { id: 'cn-lab-6g', courseId: 'cn-lab', teacher: 'Arslan Latif', section: 'BSCS-6G',
    schedule: [
      { day: 'Friday' as Day, slotIndex: 0, room: 'LAB-CS-306' },
      { day: 'Friday' as Day, slotIndex: 1, room: 'LAB-CS-306' },
    ] },
  { id: 'spm-6g', courseId: 'spm', teacher: 'Sadia Khalid', section: 'BSCS-6G',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LB3-08' },
      { day: 'Friday' as Day, slotIndex: 4, room: 'CS-207' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6H  (no Web — has SPM instead)
  // ══════════════════════════════════════════════════════════

  { id: 'cn-lab-6h', courseId: 'cn-lab', teacher: 'Faiez', section: 'BSCS-6H',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'LAB-CS-303' },
      { day: 'Monday' as Day, slotIndex: 3, room: 'LAB-CS-303' },
    ] },
  { id: 'os-lab-6h', courseId: 'os-lab', teacher: 'Hussnain Ayoub', section: 'BSCS-6H',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 4, room: 'LAB-CS-004' },
      { day: 'Monday' as Day, slotIndex: 5, room: 'LAB-CS-004' },
    ] },
  { id: 'spm-6h', courseId: 'spm', teacher: 'Amna Shoukat', section: 'BSCS-6H',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 0, room: 'ITC-CS-308' },
      { day: 'Thursday' as Day, slotIndex: 0, room: 'LB3-102' },
    ] },
  { id: 'os-6h', courseId: 'os', teacher: 'M. Ali Ilyas', section: 'BSCS-6H',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'CS-207' },
      { day: 'Thursday' as Day, slotIndex: 3, room: 'CS-207' },
    ] },
  { id: 'cn-6h', courseId: 'cn', teacher: 'Faiez', section: 'BSCS-6H',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 2, room: 'LB3-106' },
      { day: 'Thursday' as Day, slotIndex: 5, room: 'LB3-108' },
    ] },
  { id: 'tmbw-6h', courseId: 'tmbw', teacher: 'Ali Anwar', section: 'BSCS-6H',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'CS-207' },
      { day: 'Thursday' as Day, slotIndex: 4, room: 'CS-206' },
    ] },
  { id: 'advse-6h', courseId: 'advse', teacher: 'M. Ali Ilyas', section: 'BSCS-6H',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 5, room: 'CS-207' },
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LB3-108' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6I  (no Web — has SPM instead, labs on Saturday)
  // ══════════════════════════════════════════════════════════

  { id: 'advse-6i', courseId: 'advse', teacher: 'Saman Asad', section: 'BSCS-6I',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 0, room: 'CS-001' },
      { day: 'Friday' as Day, slotIndex: 1, room: 'LB3-105' },
    ] },
  { id: 'tmbw-6i', courseId: 'tmbw', teacher: 'Ali Anwar', section: 'BSCS-6I',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 2, room: 'CS-201' },
      { day: 'Friday' as Day, slotIndex: 0, room: 'CS-207' },
    ] },
  { id: 'spm-6i', courseId: 'spm', teacher: 'Rabiya Ali', section: 'BSCS-6I',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'LB3-08' },
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LB3-05' },
    ] },
  { id: 'cn-6i', courseId: 'cn', teacher: 'Sana Saeed', section: 'BSCS-6I',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 3, room: 'CS-002' },
      { day: 'Friday' as Day, slotIndex: 4, room: 'CS-004' },
    ] },
  { id: 'cn-lab-6i', courseId: 'cn-lab', teacher: 'Sana Saeed', section: 'BSCS-6I',
    schedule: [
      { day: 'Saturday' as Day, slotIndex: 0, room: 'LAB-CS-301' },
      { day: 'Saturday' as Day, slotIndex: 1, room: 'LAB-CS-301' },
    ] },
  { id: 'os-6i', courseId: 'os', teacher: 'Junaid Asghar', section: 'BSCS-6I',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 5, room: 'CS-005' },
      { day: 'Friday' as Day, slotIndex: 5, room: 'LB3-102' },
    ] },
  { id: 'os-lab-6i', courseId: 'os-lab', teacher: 'Junaid Asghar', section: 'BSCS-6I',
    schedule: [
      { day: 'Saturday' as Day, slotIndex: 2, room: 'LAB-CS-002' },
      { day: 'Saturday' as Day, slotIndex: 3, room: 'LAB-CS-002' },
    ] },

  // ══════════════════════════════════════════════════════════
  //  BSCS-6J  (no Web — has SPM instead)
  // ══════════════════════════════════════════════════════════

  { id: 'spm-6j', courseId: 'spm', teacher: 'Amna Shoukat', section: 'BSCS-6J',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 0, room: 'CS-002' },
      { day: 'Tuesday' as Day, slotIndex: 1, room: 'ITC-CS-305' },
    ] },
  { id: 'cn-6j', courseId: 'cn', teacher: 'Shoaib Ahmad', section: 'BSCS-6J',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 0, room: 'CS-204' },
      { day: 'Friday' as Day, slotIndex: 0, room: 'LB3-105' },
    ] },
  { id: 'cn-lab-6j', courseId: 'cn-lab', teacher: 'Shoaib Ahmad', section: 'BSCS-6J',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 2, room: 'LAB-CS-004' },
      { day: 'Monday' as Day, slotIndex: 3, room: 'LAB-CS-004' },
    ] },
  { id: 'tmbw-6j', courseId: 'tmbw', teacher: 'Marva Noor', section: 'BSCS-6J',
    schedule: [
      { day: 'Monday' as Day, slotIndex: 4, room: 'CS-001' },
      { day: 'Thursday' as Day, slotIndex: 4, room: 'ITC-CS-306' },
    ] },
  { id: 'advse-6j', courseId: 'advse', teacher: 'Saman Asad', section: 'BSCS-6J',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 2, room: 'LB3-102' },
      { day: 'Friday' as Day, slotIndex: 5, room: 'LB3-08' },
    ] },
  { id: 'os-6j', courseId: 'os', teacher: 'Fatima Ahmad', section: 'BSCS-6J',
    schedule: [
      { day: 'Tuesday' as Day, slotIndex: 4, room: 'CS-206' },
      { day: 'Friday' as Day, slotIndex: 1, room: 'CS-004' },
    ] },
  { id: 'os-lab-6j', courseId: 'os-lab', teacher: 'Fatima Ahmad', section: 'BSCS-6J',
    schedule: [
      { day: 'Thursday' as Day, slotIndex: 2, room: 'LAB-CS-002' },
      { day: 'Thursday' as Day, slotIndex: 3, room: 'LAB-CS-002' },
    ] },
];

// ─── Helpers ───

export function getCourse(courseId: string): Course | undefined {
  return COURSES.find((c) => c.id === courseId);
}

export function getOfferingsForCourse(courseId: string): CourseOffering[] {
  return OFFERINGS.filter((o) => o.courseId === courseId);
}

export function getOffering(offeringId: string): CourseOffering | undefined {
  return OFFERINGS.find((o) => o.id === offeringId);
}

export function getLectureCourses(): Course[] {
  return COURSES.filter((c) => !c.isLab);
}

export function getLabForCourse(courseId: string): Course | undefined {
  return COURSES.find((c) => c.isLab && c.parentCourseId === courseId);
}

export function formatSlotTime(slotIndex: number): string {
  const slot = STANDARD_TIME_SLOTS[slotIndex];
  if (!slot) return '';
  const fmt = (t: string) => {
    const [h, m] = t.split(':');
    const hr = parseInt(h);
    return `${hr > 12 ? hr - 12 : hr}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
  };
  return `${fmt(slot.start)}`;
}

export function formatDayShort(day: string): string {
  return day.slice(0, 3);
}
