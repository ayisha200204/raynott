export type NavItem = {
  label: string;
  path?: string;
  children?: { label: string; path: string }[];
};

export const navigation: NavItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'About Us',
    children: [
      { label: 'Overview', path: '/about' },
      { label: 'Vision & Mission', path: '/about#vision' },
      { label: 'Leadership Message', path: '/about#message' },
      { label: 'Management', path: '/about#management' },
    ],
  },
  {
    label: 'Academics',
    children: [
      { label: 'Programmes', path: '/academics' },
      { label: 'Curriculum', path: '/academics#curriculum' },
      { label: 'Assessment', path: '/academics#assessment' },
    ],
  },
  { label: 'Admissions', path: '/admissions' },
  {
    label: 'Campus',
    children: [
      { label: 'Infrastructure', path: '/campus' },
      { label: 'Facilities', path: '/campus#facilities' },
    ],
  },
  {
    label: 'Student Life',
    children: [
      { label: 'Activities', path: '/student-life' },
      { label: 'Sports & Events', path: '/student-life#events' },
      { label: 'Gallery', path: '/gallery' },
    ],
  },
  {
    label: 'Updates',
    children: [{ label: 'News & Updates', path: '/news' }],
  },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];