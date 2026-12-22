/**
 * =====================================================================
 * إعدادات متجر مكتبة النجاح وبيانات المنتجات
 * يمكنك تعديل اسم المتجر، أرقام التواصل، الأسعار، أو إضافة منتجات جديدة
 * من هذا الملف فقط دون الحاجة لتعديل أي ملف آخر.
 * =====================================================================
 */

export const STORE_CONFIG = {
  name: 'مكتبة النجاح',
  tagline: 'كل احتياجات الدراسة في مكان واحد',
  currency: 'ج.م',
  whatsappDisplay: '0100 123 4567',
  whatsappNumber: '201001234567',
  address: '١٤ شارع الجامعة، بجوار محطة مترو الدقي، الجيزة',
  workingHours: 'يومياً من ٩ صباحاً حتى ١٠ مساءً (الجمعة من ٢ ظهراً)',
  deliveryNote: 'الدفع عند الاستلام متاح داخل القاهرة الكبرى والجيزة والمحافظات',
  shippingFee: 35,
  freeShippingThreshold: 500,
  heroImage: '/src/assets/images/hero_school_supplies_1797956513002.jpg',
};

export type ProductCategory =
  | 'شنط مدرسية'
  | 'كشاكيل ودفاتر'
  | 'أقلام وألوان'
  | 'أدوات هندسية'
  | 'لانش بوكس وزمزميات';

export const PRODUCT_CATEGORIES: Array<'الكل' | ProductCategory> = [
  'الكل',
  'شنط مدرسية',
  'كشاكيل ودفاتر',
  'أقلام وألوان',
  'أدوات هندسية',
  'لانش بوكس وزمزميات',
];

export type ProductIconKey =
  | 'backpack-pro'
  | 'notebook-lined'
  | 'sticky-notes'
  | 'highlighters'
  | 'gel-pens'
  | 'calculator'
  | 'bottle';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  unit?: string;
  description: string;
  /** اكتب مسار صورة حقيقية هنا لاستبدال الرسم التوضيحي لاحقاً */
  image?: string;
  /** يُستخدم في حال عدم وجود صورة خارجية */
  iconKey?: ProductIconKey;
  badge?: string;
}

/**
 * قائمة المنتجات (Array واحدة واضحة وسهلة التعديل)
 * لإضافة منتج جديد: انسخ أي عنصر، غيّر الـ id والاسم والسعر والتصنيف.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'bag-comfort-blue',
    name: 'شنطة ظهر مدرسية مريحة — أزرق هادئ',
    category: 'شنط مدرسية',
    price: 650,
    unit: 'قطعة',
    description: 'خامة قماش متينة مقاومة لرذاذ الماء، ببطانة ظهر مريحة وجيبين جانبيين للزمزمية.',
    image: '/src/assets/images/prod_backpack_blue_1797956512861.jpg',
    badge: 'الأكثر طلباً',
  },
  {
    id: 'notebooks-spiral-set',
    name: 'طقم كشاكيل سلك ٨٠ ورقة (٤ قطع)',
    category: 'كشاكيل ودفاتر',
    price: 185,
    unit: 'طقم ٤ كشاكيل',
    description: 'ورق أبيض ناعم بوزن ٨٠ جم يمنع تسرب الحبر، مع أغلفة مقوى بألوان هادئة.',
    image: '/src/assets/images/prod_notebooks_stack_1797956513647.jpg',
    badge: 'توفير',
  },
  {
    id: 'pens-and-colors-bundle',
    name: 'مجموعة أقلام جل وألوان خشبية (١٢ قطعة)',
    category: 'أقلام وألوان',
    price: 145,
    unit: 'مجموعة',
    description: 'تضم أقلام كتابة سريعة الجفاف مع أقلام تلوين خشبية عالية التغطية وحامل مكتبي.',
    image: '/src/assets/images/prod_pens_colors_1797956514487.jpg',
  },
  {
    id: 'geometry-metal-set',
    name: 'طقم أدوات هندسية معدني كامل (٧ قطع)',
    category: 'أدوات هندسية',
    price: 160,
    unit: 'علبة معدنية',
    description: 'برجل ألمنيوم دقيق، منقلة ومثلثات أكريليك شفافة، ومسطرة ١٨ سم داخل علبة حافظة.',
    image: '/src/assets/images/prod_geometry_set_1797956514924.jpg',
  },
  {
    id: 'lunchbox-bottle-combo',
    name: 'طقم لانش بوكس محكم وزمزمية حرارية',
    category: 'لانش بوكس وزمزميات',
    price: 340,
    unit: 'طقم قطعتين',
    description: 'لانش بوكس مقسم مانع للتسرب وآمن للاستخدام الغذائي مع زمزمية عازلة للحرارة.',
    image: '/src/assets/images/prod_lunchbox_bottle_1797956515159.jpg',
    badge: 'جديد',
  },
  {
    id: 'bag-laptop-multi',
    name: 'شنطة لابتوب وكتب متعددة الجيوب — كحلي',
    category: 'شنط مدرسية',
    price: 790,
    unit: 'قطعة',
    description: 'مناسبة للثانوية والجامعة، تتسع للابتوب ١٥.٦ بوصة مع جيوب منظمة للمفكرات والأقلام.',
    iconKey: 'backpack-pro',
  },
  {
    id: 'notebook-university-160',
    name: 'دفتر محاضرات جامعي ١٦٠ ورقة مسطر',
    category: 'كشاكيل ودفاتر',
    price: 115,
    unit: 'قطعة',
    description: 'تسطير واضح بمسافات مريحة للكتابة، بغلاف صلب وفواصل داخلية لتنظيم المواد.',
    iconKey: 'notebook-lined',
  },
  {
    id: 'sticky-notes-pack',
    name: 'مجموعة نوت بوك لاصق ملون (٤٠٠ ورقة)',
    category: 'كشاكيل ودفاتر',
    price: 65,
    unit: 'عبوة ٤ مقاسات',
    description: 'أوراق ملاحظات لاصقة قوية الثبات لتلخيص الدروس وتحديد صفحات المذاكرة المهمة.',
    iconKey: 'sticky-notes',
  },
  {
    id: 'highlighters-pastel-6',
    name: 'علبة أقلام هايلايتر بألوان هادئة (٦ ألوان)',
    category: 'أقلام وألوان',
    price: 95,
    unit: 'عبوة ٦ أقلام',
    description: 'ألوان مريحة للعين لا تُخفي النص المكتوب تحته، برأس مشطوف لخط عريض أو رفيع.',
    iconKey: 'highlighters',
  },
  {
    id: 'gel-pens-blue-10',
    name: 'طقم أقلام جاف أزرق للكتابة السريعة (١٠ أقلام)',
    category: 'أقلام وألوان',
    price: 75,
    unit: 'علبة ١٠ أقلام',
    description: 'سن ٠.٧ مم انسيابي ومقبض مطاطي مريح للكتابة الطويلة أثناء الامتحانات.',
    iconKey: 'gel-pens',
  },
  {
    id: 'scientific-calculator',
    name: 'آلة حاسبة علمية للمرحلة الإعدادية والثانوية',
    category: 'أدوات هندسية',
    price: 480,
    unit: 'قطعة بغطاء صلب',
    description: 'شاشة عرض واضحة من سطرين مع ٢٤٠ وظيفة رياضية وهندسية معتمدة للامتحانات.',
    iconKey: 'calculator',
  },
  {
    id: 'water-bottle-700ml',
    name: 'زمزمية مياه رياضية خالية من BPA (٧٠٠ مل)',
    category: 'لانش بوكس وزمزميات',
    price: 140,
    unit: 'قطعة',
    description: 'خفيفة الوزن بسدادة محكمة الفتح بيد واحدة ومقبض حمل عملي للشنطة المدرسية.',
    iconKey: 'bottle',
  },
];
