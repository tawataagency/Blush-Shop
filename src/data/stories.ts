import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'heart'
  | 'droplets'
  | 'sun'
  | 'feather'
  | 'eye'
  | 'palette'
  | 'brush';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-lipstick',
    title: 'رژ مخملی',
    icon: 'heart',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'رژ لب مخملی Rose Velvet',
        caption: 'پوشش یکنواخت با بافت نرم و بدون ایجاد خشکی در سه کد رنگ پرطرفدار.',
        accentLabel: 'آرایش لب',
        targetProductId: 'blush-velvet-lipstick',
        gradientClass: 'from-[#632635] via-[#8F3A50] to-[#4A1C28]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب دقیق کد رنگ در صفحه کالا',
        caption: 'تست موجودی و مقایسه تناژهای ۰۱، ۰۲ و ۰۳ پیش از افزودن به سبد خرید.',
        accentLabel: 'تنوع رنگ',
        targetProductId: 'blush-velvet-lipstick',
        gradientClass: 'from-[#7A2E42] via-[#A84862] to-[#56202E]',
      },
    ],
  },
  {
    id: 'story-blush',
    title: 'رژگونه هلویی',
    icon: 'sparkles',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'درخشش ملایم با رژگونه ابریشمی',
        caption: 'تناژ هلویی گرم و صورتی گلبرگی با ترکیب‌پذیری سریع روی گونه.',
        accentLabel: 'آرایش صورت',
        targetProductId: 'blush-silk-compact',
        gradientClass: 'from-[#6B2D3B] via-[#9C465A] to-[#4E1F2A]',
      },
    ],
  },
  {
    id: 'story-serum',
    title: 'سرم ویتامین C',
    icon: 'droplets',
    slides: [
      {
        id: 'st-3-1',
        headline: 'شفافیت و آبرسانی صبحگاهی پوست',
        caption: 'سرم سبک ویتامین C و هیالورونیک اسید با جذب سریع در دو حجم ۳۰ و ۵۰ میلی‌لیتر.',
        accentLabel: 'روتین پوست',
        targetProductId: 'blush-hydra-vitc-serum',
        gradientClass: 'from-[#5D2A36] via-[#884752] to-[#4B2029]',
      },
    ],
  },
  {
    id: 'story-sunscreen',
    title: 'ضدآفتاب سبک',
    icon: 'sun',
    badge: 'ضروری',
    slides: [
      {
        id: 'st-4-1',
        headline: 'فلوئید بی‌رنگ مناسب هوای مرطوب',
        caption: 'ضدآفتاب بدون رد سفیدی و سنگینی برای استفاده روزانه در بندر انزلی.',
        accentLabel: 'محافظت روزانه',
        targetProductId: 'blush-sunscreen-aqua',
        gradientClass: 'from-[#4F2D36] via-[#7A4453] to-[#402028]',
      },
    ],
  },
  {
    id: 'story-argan',
    title: 'روغن آرگان',
    icon: 'feather',
    slides: [
      {
        id: 'st-5-1',
        headline: 'خداحافظی با وز و خشکی ساقه مو',
        caption: 'چند قطره روغن آرگان روی موی نم‌دار برای نرمی و شانه‌پذیری آسان.',
        accentLabel: 'مراقبت مو',
        targetProductId: 'blush-argan-elixir',
        gradientClass: 'from-[#62333D] via-[#8C4D58] to-[#4C232C]',
      },
    ],
  },
  {
    id: 'story-mascara',
    title: 'ریمل حجم‌دهنده',
    icon: 'eye',
    slides: [
      {
        id: 'st-6-1',
        headline: 'تفکیک و حالت‌دهی مژه‌ها',
        caption: 'ریمل مشکی عمیق با برس سیلیکونی انعطاف‌پذیر بدون ایجاد چسبندگی.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'blush-volume-mascara',
        gradientClass: 'from-[#592634] via-[#813A4D] to-[#431C26]',
      },
    ],
  },
  {
    id: 'story-palette',
    title: 'سایه رزگلد',
    icon: 'palette',
    slides: [
      {
        id: 'st-7-1',
        headline: '۸ رنگ کاربردی از نود تا رزگلد',
        caption: 'ترکیب سایه‌های مات پایه و شاین ملایم مناسب میکاپ روزانه و مهمانی.',
        accentLabel: 'پالت چشم',
        targetProductId: 'blush-nude-eyeshadow',
        gradientClass: 'from-[#6C2B3D] via-[#9E445D] to-[#501E2C]',
      },
    ],
  },
  {
    id: 'story-brushes',
    title: 'ست براش',
    icon: 'brush',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ابزار حرفه‌ای برای میکاپ تمیز',
        caption: 'ست براش ابریشمی همراه با اسفنج بیوتی بلندر با الیاف لطیف.',
        accentLabel: 'اکسسوری میکاپ',
        targetProductId: 'blush-pro-brush-set',
        gradientClass: 'from-[#682B3B] via-[#964258] to-[#4D1E2B]',
      },
    ],
  },
];
