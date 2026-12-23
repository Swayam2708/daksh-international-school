export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Academics', href: '#academics', id: 'academics' },
  { label: 'Admissions', href: '#admissions', id: 'admissions' },
  { label: 'Facilities', href: '#facilities', id: 'facilities' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const INTRO_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Academic Excellence',
    description:
      'A globally benchmarked curriculum designed to nurture deep conceptual clarity, analytical thinking, and intellectual curiosity.',
  },
  {
    number: '02',
    title: 'Holistic Development',
    description:
      'Balanced emphasis on academics, performing arts, leadership, athletics, and character building for well-rounded growth.',
  },
  {
    number: '03',
    title: 'Future-Ready Learning',
    description:
      'Technology-enabled classrooms, experiential STEM labs, and global citizenship programs preparing students for tomorrow.',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'faculty',
    title: 'Experienced Faculty',
    description:
      'Dedicated mentors and subject specialists committed to inspiring every learner with warmth, rigor, and personalized guidance.',
    iconName: 'GraduationCap',
  },
  {
    id: 'infrastructure',
    title: 'Modern Infrastructure',
    description:
      'Thoughtfully designed architectural spaces, sunlit corridors, and green landscaped grounds that foster calm and focus.',
    iconName: 'Building2',
  },
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    description:
      'Interactive digital displays, collaborative seating, and multimedia learning tools that make every lesson engaging.',
    iconName: 'MonitorPlay',
  },
  {
    id: 'sports',
    title: 'Sports & Activities',
    description:
      'Championship-grade athletic tracks, team sports, music, debate, and visual arts programs that build resilience and teamwork.',
    iconName: 'Trophy',
  },
  {
    id: 'attention',
    title: 'Individual Attention',
    description:
      'Optimal student-teacher ratios ensuring every child’s unique strengths, pace, and aspirations are recognized and supported.',
    iconName: 'Users',
  },
  {
    id: 'holistic',
    title: 'Holistic Education',
    description:
      'Rooted in timeless values of integrity, empathy, and service alongside modern global competencies.',
    iconName: 'Sparkles',
  },
];

export const ACADEMIC_PROGRAMS = [
  {
    id: 'primary',
    stage: 'Grades I – V',
    title: 'Primary Education',
    image: '/images/program-primary.jpg',
    description:
      'Sparking wonder and foundational mastery in literacy, numeracy, inquiry-based science, and creative expression.',
    highlights: [
      'Inquiry-driven foundational literacy & numeracy',
      'Hands-on discovery, art, music, and storytelling',
      'Social-emotional learning in a nurturing environment',
    ],
  },
  {
    id: 'middle',
    stage: 'Grades VI – VIII',
    title: 'Middle School',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    description:
      'Transitioning learners toward independent inquiry, interdisciplinary STEM projects, coding, and critical communication.',
    highlights: [
      'Interdisciplinary STEM & robotics exploration',
      'Structured debate, languages, and leadership clubs',
      'Analytical problem-solving and project-based mastery',
    ],
  },
  {
    id: 'senior',
    stage: 'Grades IX – XII',
    title: 'Senior Secondary',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    description:
      'Rigorous academic specialization, research mentorship, and university readiness across Science, Commerce, and Humanities.',
    highlights: [
      'Specialized streams with dedicated lab & research mentorship',
      'Career counseling & global university preparation',
      'Board examination excellence & competitive readiness',
    ],
  },
];

export const FACILITIES = [
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    category: 'Digital Learning',
    image: '/images/smart-classroom.jpg',
    description:
      'Ergonomic, sunlit learning studios equipped with interactive 4K boards and acoustic comfort.',
    span: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'science-lab',
    title: 'Science Laboratories',
    category: 'Experiential STEM',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    description:
      'Dedicated Physics, Chemistry, and Biology labs built to international safety standards.',
    span: 'lg:col-span-5 lg:row-span-1',
  },
  {
    id: 'library',
    title: 'Library',
    category: 'Knowledge Commons',
    image: '/images/school-library.jpg',
    description:
      'A serene architectural reading sanctuary housing curated print collections and digital archives.',
    span: 'lg:col-span-5 lg:row-span-1',
  },
  {
    id: 'computer-lab',
    title: 'Computer Laboratory',
    category: 'Innovation & AI',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    description:
      'High-speed workstations for coding, data literacy, robotics, and creative digital design.',
    span: 'lg:col-span-4 lg:row-span-1',
  },
  {
    id: 'sports-ground',
    title: 'Sports Ground',
    category: 'Athletics & Wellness',
    image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80',
    description:
      'Expansive green fields, running tracks, and multi-sport courts for year-round physical vitality.',
    span: 'lg:col-span-4 lg:row-span-1',
  },
  {
    id: 'transportation',
    title: 'Transportation',
    category: 'Safe Commute',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
    description:
      'GPS-enabled, climate-controlled fleet with trained attendants covering major city routes.',
    span: 'lg:col-span-4 lg:row-span-1',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Campus',
  'Events',
  'Activities',
  'Sports',
  'Celebrations',
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Main Academic Courtyard & Plaza',
    category: 'Campus',
    image: '/images/intro-campus.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'g2',
    title: 'Annual Cultural & Academic Showcase',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g3',
    title: 'Interactive Classroom Collaboration',
    category: 'Activities',
    image: '/images/program-primary.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'g4',
    title: 'Inter-House Athletics Meet',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'g5',
    title: 'Academic Honors & Graduation Day',
    category: 'Celebrations',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'g6',
    title: 'Smart Learning Studio',
    category: 'Campus',
    image: '/images/smart-classroom.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g7',
    title: 'STEM & Robotics Workshop',
    category: 'Activities',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'g8',
    title: 'Science Discovery Session',
    category: 'Activities',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'g9',
    title: 'Architectural Reading Commons',
    category: 'Campus',
    image: '/images/school-library.jpg',
    aspect: 'aspect-[4/3]',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    parentName: 'Parent Name Placeholder (Demo)',
    studentClass: 'Parent of Grade IV Student',
    initials: 'AR',
    rating: 5,
    quote:
      'Daksh International School has transformed how our child approaches learning. The teachers balance academic rigor with genuine care, and every morning begins with excitement.',
  },
  {
    id: 't2',
    parentName: 'Parent Name Placeholder (Demo)',
    studentClass: 'Parent of Grade VIII Student',
    initials: 'SK',
    rating: 5,
    quote:
      'The smart classrooms, science labs, and emphasis on public speaking have given our son remarkable confidence. We deeply appreciate the transparent communication from faculty.',
  },
  {
    id: 't3',
    parentName: 'Parent Name Placeholder (Demo)',
    studentClass: 'Parent of Grade XI Student',
    initials: 'PM',
    rating: 5,
    quote:
      'Choosing Daksh International School for senior secondary was the best decision for our daughter’s future. The mentorship and university guidance are truly world-class.',
  },
];

export const CONTACT_PLACEHOLDERS = {
  address: '[School Campus Address Placeholder — City, State, PIN Code]',
  phone: '[+91 00000 00000 — Admissions Office Placeholder]',
  email: '[admissions@dakshinternationalschool.edu — Placeholder]',
  hours: 'Monday – Saturday: 8:30 AM – 4:00 PM',
};
