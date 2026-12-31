export type BilingualText = {
  en: string;
  ar: string;
};

export type NonItCapability = {
  id: string;
  icon: string;
  title: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  highlights: BilingualText[];
  image: string;
};

export type ManpowerCategory = {
  id: string;
  icon: string;
  title: BilingualText;
  shortDesc: BilingualText;
  roles: BilingualText[];
  image: string;
};

export type NonItProject = {
  id: string;
  category: 'civil' | 'mechanical' | 'electrical' | 'telecom';
  categoryLabel: BilingualText;
  title: BilingualText;
  location: BilingualText;
  status: BilingualText;
  year: string;
  scope: BilingualText;
  image: string;
};

export const COMPANY_PILLARS: { icon: string; label: BilingualText }[] = [
  { icon: 'fas fa-hard-hat', label: { en: 'Construction & Installation', ar: 'الإنشاءات والتركيبات' } },
  { icon: 'fas fa-tools', label: { en: 'Maintenance Services', ar: 'خدمات الصيانة' } },
  { icon: 'fas fa-building', label: { en: 'Multi-Discipline Expertise', ar: 'خبرة متعددة التخصصات' } },
  { icon: 'fas fa-shield-alt', label: { en: 'Safety First', ar: 'السلامة أولاً' } },
  { icon: 'fas fa-handshake', label: { en: 'Client Focused', ar: 'التركيز على العميل' } },
];

export const AT_A_GLANCE_STATS: { icon: string; value: string; label: BilingualText }[] = [
  {
    icon: 'far fa-calendar-check',
    value: '2023',
    label: { en: 'Established in Saudi Arabia', ar: 'تأسست في المملكة العربية السعودية' },
  },
  {
    icon: 'fas fa-users',
    value: '70+',
    label: {
      en: 'Consultants, engineers and delivery professionals',
      ar: 'مستشارون ومهندسون ومحترفو تنفيذ المشاريع',
    },
  },
  {
    icon: 'fas fa-cogs',
    value: '3',
    label: {
      en: 'Business lines: technology, engineering and manpower',
      ar: 'ثلاثة قطاعات: التقنية والهندسة والقوى العاملة',
    },
  },
  {
    icon: 'fas fa-landmark',
    value: '2030',
    label: { en: 'Aligned with Saudi Vision 2030', ar: 'متوافقة مع رؤية السعودية 2030' },
  },
];

export const COMMITMENT_POINTS: BilingualText[] = [
  { en: 'Quality & Excellence', ar: 'الجودة والتميز في التنفيذ' },
  { en: 'Innovation & Technology', ar: 'الابتكار والتقنيات الحديثة' },
  { en: 'Safety & Sustainability', ar: 'السلامة والاستدامة البيئية' },
];

export const ENGINEERING_CAPABILITIES: NonItCapability[] = [
  {
    id: 'civil-works',
    icon: 'fas fa-hard-hat',
    title: { en: 'Civil Works', ar: 'الأعمال المدنية' },
    shortDesc: { en: 'Foundations and paving works.', ar: 'أعمال الأساسات والرصف والخرسانة.' },
    fullDesc: {
      en: 'Excavation, grading, reinforced concrete foundations, drainage networks, roadworks, and finishing solutions engineered to Saudi standards.',
      ar: 'أعمال الحفر والتسوية والأساسات الخرسانية المسلحة وشبكات الصرف والطرق والتشطيبات وفق أعلى المعايير السعودية.',
    },
    highlights: [
      { en: 'Earthworks & Deep Foundations', ar: 'أعمال الحفر والأساسات العميقة' },
      { en: 'Roads, Paving & Site Utilities', ar: 'الطرق والرصف ومرافق المواقع' },
    ],
    image: '/images/non-it/svc-civil-v2.jpg',
  },
  {
    id: 'structural-works',
    icon: 'fas fa-drafting-compass',
    title: { en: 'Structural Works', ar: 'الأعمال الإنشائية' },
    shortDesc: { en: 'Fabrication and steel structures.', ar: 'التصنيع والهياكل المعدنية والخرسانية.' },
    fullDesc: {
      en: 'Structural steel fabrication, erection, industrial buildings, warehouses, pipe racks, and heavy reinforced structural framing.',
      ar: 'تصنيع وتركيب الهياكل الفولاذية والمباني الصناعية والمستودعات وحوامل الأنابيب والمنشآت الخرسانية الثقيلة.',
    },
    highlights: [
      { en: 'Steel Fabrication & Erection', ar: 'تصنيع وتركيب الهياكل الفولاذية' },
      { en: 'Industrial Warehouses & Racks', ar: 'المستودعات الصناعية وحوامل الأنابيب' },
    ],
    image: '/images/non-it/svc-structural-v2.jpg',
  },
  {
    id: 'mechanical-equipment',
    icon: 'fas fa-cog',
    title: { en: 'Mechanical Equipment', ar: 'المعدات الميكانيكية' },
    shortDesc: { en: 'Equipment installation.', ar: 'تركيب ومعايرة المعدات الصناعية.' },
    fullDesc: {
      en: 'Installation, alignment, rigging, testing, and commissioning of rotating and static industrial equipment across facilities.',
      ar: 'تركيب ومحاذاة ورفع واختبار وتشغيل المعدات الصناعية الثابتة والدوارة في مختلف المنشآت.',
    },
    highlights: [
      { en: 'Pumps, Compressors & Tanks', ar: 'المضخات والضواغط والخزانات' },
      { en: 'Commissioning & Preventive Maintenance', ar: 'التشغيل التجريبي والصيانة الوقائية' },
    ],
    image: '/images/non-it/svc-mechanical-v2.jpg',
  },
  {
    id: 'piping-works',
    icon: 'fas fa-project-diagram',
    title: { en: 'Piping Works', ar: 'أعمال الأنابيب' },
    shortDesc: { en: 'Process and utility piping.', ar: 'أنابيب العمليات والمرافق الصناعية.' },
    fullDesc: {
      en: 'Carbon steel, stainless steel, and HDPE piping fabrication, welding, hydro-testing, and spool installation for industrial networks.',
      ar: 'تصنيع ولحام واختبار الضغط وتركيب أنابيب الصلب الكربوني والفولاذ المقاوم للصدأ وخطوط المرافق الصناعية.',
    },
    highlights: [
      { en: 'Process & Utility Pipe Spools', ar: 'أنابيب العمليات والمرافق' },
      { en: 'NDT Inspection & Hydro-testing', ar: 'الفحوصات غير الإتلافية واختبار الضغط' },
    ],
    image: '/images/non-it/svc-piping-v2.jpg',
  },
  {
    id: 'electrical-works',
    icon: 'fas fa-bolt',
    title: { en: 'Electrical Works', ar: 'الأعمال الكهربائية' },
    shortDesc: { en: 'Substations and power systems.', ar: 'المحطات الفرعية وأنظمة الطاقة.' },
    fullDesc: {
      en: 'MV/LV switchgear, transformers, substations, cabling, grounding, lighting, and industrial power distribution systems.',
      ar: 'لوحات الجهد المتوسط والمنخفض والمحولات والمحطات الفرعية والكابلات وأنظمة التأريض والإنارة وتوزيع الطاقة.',
    },
    highlights: [
      { en: 'Substations & MV/LV Panels', ar: 'المحطات الفرعية ولوحات التوزيع' },
      { en: 'Industrial Cabling & Earthing', ar: 'الكابلات الصناعية وأنظمة التأريض' },
    ],
    image: '/images/non-it/svc-electrical-v2.jpg',
  },
  {
    id: 'instrumentation-control',
    icon: 'fas fa-tachometer-alt',
    title: { en: 'Instrumentation & Control', ar: 'الأجهزة الدقيقة والتحكم' },
    shortDesc: { en: 'Field devices and control systems.', ar: 'الأجهزة الميدانية وأنظمة التحكم الآلي.' },
    fullDesc: {
      en: 'Supply, loop checking, calibration, and installation of sensors, transmitters, SCADA/PLC cabinets, and industrial automation controls.',
      ar: 'توريد ومعايرة وفحص وتركيب الحساسات وأجهزة الإرسال وخزائن التحكم الآلي وأنظمة SCADA و PLC.',
    },
    highlights: [
      { en: 'Loop Checks & Calibration', ar: 'فحص الحلقات والمعايرة الدقيقة' },
      { en: 'PLC, DCS & SCADA Panels', ar: 'لوحات التحكم والأتمتة الصناعية' },
    ],
    image: '/images/non-it/svc-instrumentation-v2.jpg',
  },
  {
    id: 'mep-works',
    icon: 'fas fa-fan',
    title: { en: 'MEP Works', ar: 'الأعمال الكهروميكانيكية (MEP)' },
    shortDesc: { en: 'HVAC plumbing and fire protection.', ar: 'التكييف والسباكة ومكافحة الحريق.' },
    fullDesc: {
      en: 'Turnkey building mechanical, electrical, plumbing, chilled water, HVAC ducting, and NFPA-compliant firefighting installations.',
      ar: 'تنفيذ متكامل لأنظمة التكييف المركزي ومجاري الهواء والسباكة والمياه المبردة وأنظمة مكافحة الحريق المعتمدة.',
    },
    highlights: [
      { en: 'HVAC & Chilled Water Systems', ar: 'أنظمة التكييف والمياه المبردة' },
      { en: 'Plumbing & Fire Protection', ar: 'السباكة وأنظمة السلامة من الحريق' },
    ],
    image: '/images/non-it/svc-mep-v2.jpg',
  },
  {
    id: 'telecom-infrastructure',
    icon: 'fas fa-broadcast-tower',
    title: { en: 'Telecom Infrastructure', ar: 'البنية التحتية للاتصالات' },
    shortDesc: { en: 'Towers and fibre works.', ar: 'الأبراج وشبكات الألياف البصرية.' },
    fullDesc: {
      en: 'Telecom tower erection, OSP fiber optic trenching and splicing, structured cabling, CCTV, and enterprise site connectivity.',
      ar: 'تركيب أبراج الاتصالات وتمديد ولحام الألياف البصرية والكابلات الهيكلية وأنظمة المراقبة والربط الشبكي.',
    },
    highlights: [
      { en: 'Towers & 5G Site Readiness', ar: 'الأبراج وتجهيز مواقع الاتصالات' },
      { en: 'Fiber Optic Trenching & Splicing', ar: 'تمديد ولحام الألياف البصرية' },
    ],
    image: '/images/non-it/svc-telecom-v2.jpg',
  },
];

export const MANPOWER_CATEGORIES: ManpowerCategory[] = [
  {
    id: 'skilled-technical',
    icon: 'fas fa-user-cog',
    title: { en: 'Skilled Technical Manpower', ar: 'قوى عاملة فنية متخصصة' },
    shortDesc: {
      en: 'Certified engineers, supervisors, and technicians ready for rapid mobilization across KSA.',
      ar: 'مهندسون ومشرفون وفنيون معتمدون جاهزون للانتشار السريع في جميع مناطق المملكة.',
    },
    roles: [
      { en: 'Civil, Mechanical & Electrical Engineers', ar: 'مهندسو مدني وميكانيك وكهرباء' },
      { en: 'QC Inspectors & Planning Engineers', ar: 'مفتشو جودة ومهندسو تخطيط' },
    ],
    image: '/images/non-it/hero-engineering.jpg',
  },
  {
    id: 'civil-workforce',
    icon: 'fas fa-hard-hat',
    title: { en: 'Civil & Construction Workforce', ar: 'فرق الأعمال المدنية والإنشائية' },
    shortDesc: {
      en: 'Experienced masons, carpenters, steel fixers, concrete finishers, and general site crews.',
      ar: 'بناؤون ونجارون وحدادون وفنيو خرسانة وفرق عمل ميدانية ذات خبرة عالية.',
    },
    roles: [
      { en: 'Shuttering Carpenters & Steel Fixers', ar: 'نجارو مسلح وحدادون' },
      { en: 'Masons, Scaffolders & Riggers', ar: 'بناؤون وسقالون وعمال رفع' },
    ],
    image: '/images/non-it/svc-civil-v2.jpg',
  },
  {
    id: 'mep-crews',
    icon: 'fas fa-wrench',
    title: { en: 'MEP & Maintenance Crews', ar: 'فرق الكهروميكانيك والصيانة' },
    shortDesc: {
      en: 'Dedicated technicians for building HVAC, plumbing, electrical panels, and preventive care.',
      ar: 'فنيون متفرغون لأعمال التكييف والسباكة واللوحات الكهربائية والصيانة الوقائية.',
    },
    roles: [
      { en: 'HVAC Technicians & Electricians', ar: 'فنيو تكييف وكهربائيون' },
      { en: 'Plumbers & Fire System Techs', ar: 'سباكون وفنيو أنظمة الحريق' },
    ],
    image: '/images/non-it/svc-mep-v2.jpg',
  },
  {
    id: 'industrial-teams',
    icon: 'fas fa-industry',
    title: { en: 'Industrial & Shutdown Teams', ar: 'فرق الصيانة الصناعية والتوقفات' },
    shortDesc: {
      en: 'Certified welders, pipe fitters, millwrights, and instrumentation crews for industrial turnarounds.',
      ar: 'لحامون وفنيو أنابيب وميكانيكيون وفنيو أجهزة دقيقة لأعمال التوقفات والصيانة الصناعية.',
    },
    roles: [
      { en: '6G Welders & Pipe Fitters', ar: 'لحامون معتمدون وفنيو أنابيب' },
      { en: 'Millwrights & Instrument Techs', ar: 'فنيو ميكانيك وأجهزة دقيقة' },
    ],
    image: '/images/non-it/svc-piping-v2.jpg',
  },
  {
    id: 'facilities-management',
    icon: 'fas fa-building',
    title: { en: 'Facilities Management', ar: 'إدارة وتشغيل المرافق' },
    shortDesc: {
      en: 'Hard and soft facility operations keeping commercial, residential, and industrial assets reliable.',
      ar: 'عمليات تشغيل وصيانة المرافق للحفاظ على كفاءة الأصول التجارية والسكنية والصناعية.',
    },
    roles: [
      { en: '24/7 Operations & Support Teams', ar: 'فرق تشغيل ودعم على مدار الساعة' },
      { en: 'Asset Inspection & Preventive Plans', ar: 'فحص الأصول وخطط الصيانة الوقائية' },
    ],
    image: '/images/non-it/svc-structural-v2.jpg',
  },
  {
    id: 'hse-supervision',
    icon: 'fas fa-shield-alt',
    title: { en: 'HSE & Quality Supervision', ar: 'الإشراف على السلامة والجودة' },
    shortDesc: {
      en: 'NEBOSH/OSHA-certified safety officers and QA/QC leads ensuring zero-incident execution.',
      ar: 'مسؤولو سلامة معتمدون ومشرفو جودة لضمان تنفيذ المشاريع بأعلى معايير الأمان.',
    },
    roles: [
      { en: 'Safety Officers & Permit Coordinators', ar: 'مسؤولو سلامة ومنسقو تصاريح العمل' },
      { en: 'QA/QC Documentation & Audits', ar: 'توثيق وتدقيق الجودة' },
    ],
    image: '/images/non-it/svc-electrical-v2.jpg',
  },
];

export const NON_IT_PROJECTS: NonItProject[] = [
  {
    id: 'riyadh-industrial-warehouse',
    category: 'civil',
    categoryLabel: { en: 'Civil & Structural', ar: 'المدنية والإنشائية' },
    title: { en: 'Riyadh Logistics & Steel Warehouse', ar: 'مستودع وهياكل لوجستية في الرياض' },
    location: { en: 'Riyadh, KSA', ar: 'الرياض، المملكة العربية السعودية' },
    status: { en: 'Completed', ar: 'مكتمل' },
    year: '2025',
    scope: {
      en: 'Reinforced concrete foundations, structural steel framing, industrial flooring, and site utility paving.',
      ar: 'أساسات خرسانية مسلحة وهياكل فولاذية وأرضيات صناعية ورصف مرافق الموقع.',
    },
    image: '/images/non-it/svc-structural-v2.jpg',
  },
  {
    id: 'eastern-process-piping',
    category: 'mechanical',
    categoryLabel: { en: 'Mechanical & Piping', ar: 'الميكانيك والأنابيب' },
    title: { en: 'Industrial Utility Piping & Pump Skid', ar: 'شبكة أنابيب المرافق ووحدات الضخ' },
    location: { en: 'Jubail, KSA', ar: 'الجبيل، المملكة العربية السعودية' },
    status: { en: 'Completed', ar: 'مكتمل' },
    year: '2025',
    scope: {
      en: 'Stainless and carbon steel spool fabrication, hydro-testing, and mechanical equipment alignment.',
      ar: 'تصنيع أنابيب الصلب الكربوني والمقاوم للصدأ واختبار الضغط ومحاذاة المعدات الميكانيكية.',
    },
    image: '/images/non-it/svc-piping-v2.jpg',
  },
  {
    id: 'commercial-mep-fitout',
    category: 'electrical',
    categoryLabel: { en: 'Electrical & MEP', ar: 'الكهرباء و MEP' },
    title: { en: 'Commercial Tower MEP & HVAC Upgrade', ar: 'ترقية أنظمة التكييف و MEP لبرج تجاري' },
    location: { en: 'Riyadh, KSA', ar: 'الرياض، المملكة العربية السعودية' },
    status: { en: 'In Progress', ar: 'قيد التنفيذ' },
    year: '2026',
    scope: {
      en: 'Turnkey chilled water piping, galvanized HVAC ductwork, fire protection, and LV panel integration.',
      ar: 'تنفيذ متكامل لأنابيب المياه المبردة ومجاري الهواء ومكافحة الحريق وربط لوحات الجهد المنخفض.',
    },
    image: '/images/non-it/svc-mep-v2.jpg',
  },
  {
    id: 'substation-power-upgrade',
    category: 'electrical',
    categoryLabel: { en: 'Electrical & MEP', ar: 'الكهرباء و MEP' },
    title: { en: 'Medium-Voltage Substation & Cabling', ar: 'محطة فرعية متوسطة الجهد وتمديد كابلات' },
    location: { en: 'Dammam, KSA', ar: 'الدمام، المملكة العربية السعودية' },
    status: { en: 'Completed', ar: 'مكتمل' },
    year: '2024',
    scope: {
      en: 'Transformer installation, MV/LV switchgear testing, earthing grids, and industrial lighting.',
      ar: 'تركيب المحولات واختبار لوحات الجهد المتوسط والمنخفض وشبكات التأريض والإنارة الصناعية.',
    },
    image: '/images/non-it/svc-electrical-v2.jpg',
  },
  {
    id: 'fiber-corridor-rollout',
    category: 'telecom',
    categoryLabel: { en: 'Telecom & Manpower', ar: 'الاتصالات والقوى العاملة' },
    title: { en: 'Regional Telecom Tower & Fiber Deployment', ar: 'مشروع أبراج الاتصالات والألياف البصرية' },
    location: { en: 'Central Region, KSA', ar: 'المنطقة الوسطى، السعودية' },
    status: { en: 'In Progress', ar: 'قيد التنفيذ' },
    year: '2026',
    scope: {
      en: 'Tower civil foundations, steel mast erection, fiber optic trenching, splicing, and field crews.',
      ar: 'أساسات الأبراج وتركيب الهياكل وتمديد ولحام الألياف البصرية مع توفير فرق ميدانية متخصصة.',
    },
    image: '/images/non-it/svc-telecom-v2.jpg',
  },
  {
    id: 'site-earthworks-package',
    category: 'civil',
    categoryLabel: { en: 'Civil & Structural', ar: 'المدنية والإنشائية' },
    title: { en: 'Infrastructure Excavation & Roadworks', ar: 'حفريات البنية التحتية وأعمال الطرق' },
    location: { en: 'Jeddah, KSA', ar: 'جدة، المملكة العربية السعودية' },
    status: { en: 'Completed', ar: 'مكتمل' },
    year: '2024',
    scope: {
      en: 'Bulk earthworks, stormwater drainage, asphalt paving, and site mobilization support.',
      ar: 'أعمال الحفر والردم وشبكات تصريف مياه الأمطار ورصف الأسفلت ودعم تجهيز الموقع.',
    },
    image: '/images/non-it/svc-civil-v2.jpg',
  },
];
