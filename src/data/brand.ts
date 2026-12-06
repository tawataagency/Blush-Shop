export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  blush: string;
  blushElevated: string;
  roseGold: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  cityLabel: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'blushshop',
  persianName: 'بلاش شاپ',
  latinName: 'Blush Shop',
  cityLabel: 'بندر انزلی',
  domainTitle: 'محصولات آرایشی، بهداشتی و مراقبت از پوست و مو',
  slogan: 'زیبایی روزانه و مراقبت لطیف، به انتخاب تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی بلاش شاپ مستقر در بندر انزلی؛ گردآوری محصولات آرایشی، بهداشتی و مراقبت از پوست و مو برای بانوان، میکاپ‌آرتیست‌ها و علاقه‌مندان به روتین زیبایی روزانه.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها، کد رنگ‌ها و موجودی صرفاً نمایشی و نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/935255487_18064861985799977_6076294045270619844_n_ef8dc4d8.jpg`,
  palette: {
    primary: '#be4864',
    primaryHover: '#a63a54',
    primarySoft: 'rgba(190, 72, 100, 0.13)',
    secondary: '#1f6e5d',
    background: '#fff9fa',
    surface: '#ffffff',
    surfaceAlt: '#fdf1f3',
    blush: '#f6d2d8',
    blushElevated: '#fbe9ec',
    roseGold: '#c88a7c',
    text: '#3b2125',
    muted: '#7a555c',
    border: '#f0d5da',
    dark: '#4a242b',
    darkElevated: '#5e3039',
  },
  searchKeywords: [
    'رژ لب مخملی',
    'رژگونه ابریشمی',
    'سرم ویتامین سی',
    'ضدآفتاب فلوئید',
    'روغن آرگان مو',
    'ست براش میکاپ',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-blush', palette.blush);
  root.style.setProperty('--brand-blush-elevated', palette.blushElevated);
  root.style.setProperty('--brand-rose-gold', palette.roseGold);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
