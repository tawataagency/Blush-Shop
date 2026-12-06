export type CategoryId =
  | 'all'
  | 'makeup'
  | 'eyes'
  | 'skincare'
  | 'haircare'
  | 'hygiene'
  | 'tools';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اقلام نمونه آرایشی، بهداشتی و مراقبت پوست و مو در بلاش شاپ',
  },
  {
    id: 'makeup',
    title: 'آرایش صورت و لب',
    shortTitle: 'صورت و لب',
    description: 'رژ لب مخملی، رژگونه ابریشمی و کرم‌پودرهای سبک روزانه',
  },
  {
    id: 'eyes',
    title: 'آرایش چشم و ابرو',
    shortTitle: 'چشم و ابرو',
    description: 'ریمل حجم‌دهنده و پالت‌های سایه چشم با تناژ نود و رزگلد',
  },
  {
    id: 'skincare',
    title: 'مراقبت از پوست',
    shortTitle: 'پوست',
    description: 'سرم ویتامین C، ضدآفتاب فلوئید و پاک‌کننده‌های ملایم روزانه',
  },
  {
    id: 'haircare',
    title: 'مراقبت از مو',
    shortTitle: 'مو',
    description: 'روغن آرگان و محصولات مغذی برای نرمی و درخشش موها',
  },
  {
    id: 'hygiene',
    title: 'بهداشت فردی و روتین',
    shortTitle: 'بهداشت فردی',
    description: 'لوسیون مرطوب‌کننده بدن و مراقبت لطیف بعد از استحمام',
  },
  {
    id: 'tools',
    title: 'ابزار و اکسسوری میکاپ',
    shortTitle: 'ابزار آرایشی',
    description: 'ست براش‌های نرم آرایشی و اسفنج بیوتی بلندر',
  },
];
