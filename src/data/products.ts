import type { CategoryId } from './categories';

import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796560652745.jpg';
import hydraSerumImg from '../assets/images/product_hydra_serum_1796560653620.jpg';
import silkBlushImg from '../assets/images/product_silk_blush_1796560653139.jpg';
import arganHairOilImg from '../assets/images/product_argan_hair_oil_1796560653111.jpg';
import sunscreenFluidImg from '../assets/images/product_sunscreen_fluid_1796560652918.jpg';

import foundationMatteSvg from '../assets/images/product_foundation_matte.svg';
import mascaraVolumeSvg from '../assets/images/product_mascara_volume.svg';
import eyeshadowPaletteSvg from '../assets/images/product_eyeshadow_palette.svg';
import micellarCleanserSvg from '../assets/images/product_micellar_cleanser.svg';
import bodyLotionSvg from '../assets/images/product_body_lotion.svg';
import brushSetSvg from '../assets/images/product_brush_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'blush-velvet-lipstick',
    title: 'رژ لب جامد مخملی بلاش مدل Rose Velvet',
    englishModel: 'Rose Velvet Matte Lipstick',
    brandName: 'Blush Shop',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: velvetLipstickImg,
    gallery: [velvetLipstickImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 1,
    shortDescription:
      'رژ لب جامد با بافت کرمی-مخملی، رنگ‌دهی یکنواخت و حس سبکی روی لب برای استفاده روزانه و مهمانی.',
    fullDescription:
      'این محصول نمونه در ویترین بلاش شاپ برای نمایش انتخاب کد رنگ، جلوه و موجودی طراحی شده است. بافت نرم و مات مخملی بدون ایجاد خشکی روی لب می‌نشیند و در سه تناژ پرطرفدار رز، نود هلویی و زرشکی تیره ارائه شده است.',
    variants: [
      {
        id: 'lip-rose-01',
        label: 'کد ۰۱ · رز مخملی کلاسیک',
        colorName: 'رز مخملی (۰۱)',
        colorHex: '#9E384E',
        optionGroupLabel: 'کد رنگ و وزن',
        optionValue: 'Shade 01 · 3.8g Matte',
        price: 485000,
        originalPrice: 560000,
        stock: 14,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-nude-02',
        label: 'کد ۰۲ · نود گلبهی روزانه',
        colorName: 'نود گلبهی (۰۲)',
        colorHex: '#C97A7E',
        optionGroupLabel: 'کد رنگ و وزن',
        optionValue: 'Shade 02 · 3.8g Velvet',
        price: 485000,
        originalPrice: 560000,
        stock: 9,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-berry-03',
        label: 'کد ۰۳ · زرشکی شاین ملایم',
        colorName: 'زرشکی تیره (۰۳)',
        colorHex: '#6E2236',
        optionGroupLabel: 'کد رنگ و وزن',
        optionValue: 'Shade 03 · 3.8g Satin',
        price: 510000,
        stock: 0,
        image: velvetLipstickImg,
      },
    ],
    specs: [
      { label: 'نوع جلوه (فینیش)', value: 'مات مخملی نرم بدون چسبندگی' },
      { label: 'وزن خالص نمونه', value: '۳.۸ گرم' },
      { label: 'کد رنگ‌های تعریف‌شده', value: '۰۱ رز مخملی · ۰۲ نود گلبهی · ۰۳ زرشکی' },
      { label: 'کاربرد پیشنهادی', value: 'آرایش روزانه و گریم لب' },
    ],
    faqs: [
      {
        question: 'آیا پیش از استفاده به بالم لب نیاز است؟',
        answer: 'برای لب‌های خیلی خشک، استفاده از لایه نازکی بالم بی‌رنگ پیش از رژ لب مخملی جلوه یکدست‌تری ایجاد می‌کند.',
      },
      {
        question: 'مشخصات و کد رنگ‌های این صفحه واقعی هستند؟',
        answer: 'مشخصات، کد رنگ‌ها و موجودی ثبت‌شده در این صفحه به‌صورت نمونه برای پیش‌نمایش فروشگاه بلاش شاپ تنظیم شده‌اند.',
      },
    ],
  },
  {
    id: 'blush-silk-compact',
    title: 'رژگونه فشرده ابریشمی مدل Peach Glow به همراه براش',
    englishModel: 'Silk Touch Compact Blush',
    brandName: 'Blush Shop',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: silkBlushImg,
    gallery: [silkBlushImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 2,
    shortDescription:
      'رژگونه پودری ریزبافت با ترکیب‌پذیری آسان روی گونه و تناژ طبیعی هلویی-صورتی.',
    fullDescription:
      'رژگونه Silk Touch با پیگمنت قابل کنترل طراحی شده تا هم برای آرایش ملایم روزانه و هم برای میکاپ حرفه‌ای قابل لایه‌گذاری باشد. پودر نرم آن بدون ایجاد لک روی کرم‌پودر پخش می‌شود.',
    variants: [
      {
        id: 'blush-peach-10',
        label: 'تناژ ۱۰ · هلویی گرم طبیعی',
        colorName: 'هلویی گرم (۱۰)',
        colorHex: '#D98270',
        optionGroupLabel: 'تناژ و وزن',
        optionValue: 'Tone 10 · 8g Silky Matte',
        price: 620000,
        originalPrice: 710000,
        stock: 11,
        image: silkBlushImg,
      },
      {
        id: 'blush-petal-20',
        label: 'تناژ ۲۰ · صورتی گلبرگی',
        colorName: 'صورتی گلبرگی (۲۰)',
        colorHex: '#D46A84',
        optionGroupLabel: 'تناژ و وزن',
        optionValue: 'Tone 20 · 8g Soft Satin',
        price: 620000,
        stock: 6,
        image: silkBlushImg,
      },
    ],
    specs: [
      { label: 'نوع بافت', value: 'پودری فشرده ریزبافت (Silky Pressed)' },
      { label: 'جلوه روی پوست', value: 'طبیعی و مخملی با شاین بسیار لطیف' },
      { label: 'وزن نمونه', value: '۸ گرم به همراه آینه داخلی' },
      { label: 'سازگاری', value: 'انواع پوست نرمال تا مختلط' },
    ],
    faqs: [
      {
        question: 'بهترین براش برای زدن این رژگونه چیست؟',
        answer: 'استفاده از براش سرکج با موهای نرم و متراکم، پخش یکنواخت رنگ روی استخوان گونه را ساده‌تر می‌کند.',
      },
    ],
  },
  {
    id: 'blush-hydra-vitc-serum',
    title: 'سرم روشن‌کننده و آبرسان ویتامین C و هیالورونیک اسید',
    englishModel: 'Vital Glow Vitamin C Serum',
    brandName: 'Skincare Sample',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: hydraSerumImg,
    gallery: [hydraSerumImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'سرم مایع با جذب سریع برای کمک به شفافیت پوست، کاهش کدری و حفظ رطوبت روزانه.',
    fullDescription:
      'سرم Vital Glow در پیش‌نمایش بلاش شاپ به‌عنوان یک محصول روتین صبحگاهی معرفی شده است. بافت آبی-ژلی سبک آن سریع جذب می‌شود و پایه مناسبی زیر مرطوب‌کننده و ضدآفتاب است.',
    variants: [
      {
        id: 'serum-30ml',
        label: 'بطری قطره‌چکان ۳۰ میلی‌لیتر',
        colorName: 'طلایی شفاف (۳۰ml)',
        colorHex: '#D99B26',
        optionGroupLabel: 'حجم و بسته‌بندی',
        optionValue: '30ml Dropper Bottle',
        price: 890000,
        originalPrice: 1020000,
        stock: 15,
        image: hydraSerumImg,
      },
      {
        id: 'serum-50ml',
        label: 'بطری اقتصادی ۵۰ میلی‌لیتر',
        colorName: 'طلایی شفاف (۵۰ml)',
        colorHex: '#C28219',
        optionGroupLabel: 'حجم و بسته‌بندی',
        optionValue: '50ml Dropper Bottle',
        price: 1290000,
        stock: 5,
        image: hydraSerumImg,
      },
    ],
    specs: [
      { label: 'ترکیبات شاخص نمونه', value: 'ویتامین C پایدار + هیالورونیک اسید' },
      { label: 'بافت سرم', value: 'مایع سبک با جذب سریع و بدون حس چربی' },
      { label: 'مناسب نوع پوست', value: 'معمولی، خشک و مختلط' },
      { label: 'زمان مصرف پیشنهادی', value: 'روتین صبح پیش از کرم ضدآفتاب' },
    ],
    faqs: [
      {
        question: 'سرم ویتامین C را در چه مرحله‌ای از روتین استفاده کنیم؟',
        answer: 'معمولاً پس از شست‌وشوی صورت با شوینده ملایم و پیش از مرطوب‌کننده و ضدآفتاب استفاده می‌شود.',
      },
      {
        question: 'شرایط نگهداری بطری سرم چگونه است؟',
        answer: 'بطری شیشه‌ای مات باید دور از نور مستقیم خورشید و گرما نگهداری شود تا کیفیت محلول حفظ گردد.',
      },
    ],
  },
  {
    id: 'blush-sunscreen-aqua',
    title: 'فلوئید ضدآفتاب بی‌رنگ و ژل آبرسان سبک SPF50+',
    englishModel: 'Aqua Shield Daily Fluid SPF50+',
    brandName: 'Derma Care Sample',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: sunscreenFluidImg,
    gallery: [sunscreenFluidImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ضدآفتاب فلوئیدی بدون رد سفیدی، مقاوم در رطوبت و ایده‌آل برای آب‌وهوای مرطوب.',
    fullDescription:
      'برای اقلیم مرطوب و آفتابی بندر انزلی، استفاده از ضدآفتاب سبک که حس سنگینی و برق ناخوشایند ایجاد نکند اهمیت زیادی دارد. مدل نمونه Aqua Shield با بافت فلوئیدی سریع جذب می‌شود و زیر آرایش نمی‌ماسد.',
    variants: [
      {
        id: 'sun-fluid-50',
        label: 'فلوئید بی‌رنگ ۵۰ میلی‌لیتر (پوست مختلط و چرب)',
        colorName: 'بی‌رنگ مات (۵۰ml)',
        colorHex: '#8FBCD4',
        optionGroupLabel: 'نوع بافت و حجم',
        optionValue: '50ml · Invisible Fluid',
        price: 740000,
        originalPrice: 860000,
        stock: 18,
        image: sunscreenFluidImg,
      },
      {
        id: 'sun-aqua-gel',
        label: 'نسخه آبرسان پوست خشک ۵۰ میلی‌لیتر',
        colorName: 'آبرسان لطیف (۵۰ml)',
        colorHex: '#A7D0E4',
        optionGroupLabel: 'نوع بافت و حجم',
        optionValue: '50ml · Aqua Gel Cream',
        price: 780000,
        stock: 7,
        image: sunscreenFluidImg,
      },
    ],
    specs: [
      { label: 'فاکتور محافظت نمونه', value: 'SPF50+ (طیف گسترده UVA / UVB)' },
      { label: 'رد سفیدی', value: 'بدون رد سفیدی روی پوست' },
      { label: 'حجم تیوب', value: '۵۰ میلی‌لیتر' },
      { label: 'سازگاری با آرایش', value: 'قابل استفاده به‌عنوان لایه زیرساز کرم‌پودر' },
    ],
    faqs: [
      {
        question: 'آیا برای هوای مرطوب شمال مناسب است؟',
        answer: 'بله، بافت فلوئید سبک و بدون چربی سنگین برای مناطق با رطوبت بالا بسیار راحت‌تر روی پوست می‌نشیند.',
      },
    ],
  },
  {
    id: 'blush-argan-elixir',
    title: 'روغن آرگان ترمیم‌کننده و درخشان‌کننده ساقه مو',
    englishModel: 'Pure Argan Hair Elixir',
    brandName: 'Botanical Hair',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو',
    image: arganHairOilImg,
    gallery: [arganHairOilImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'اکسیر سبک ساقه مو برای کنترل وز ناشی از رطوبت، نرمی انتهای مو و درخشش طبیعی.',
    fullDescription:
      'روغن آرگان نمونه بلاش شاپ برای مراقبت از ساقه موهای خشک، رنگ‌شده یا آسیب‌دیده در برابر رطوبت هوا طراحی شده است. چند قطره روی موی نم‌دار پیش از سشوار، شانه‌پذیری را آسان‌تر می‌کند.',
    variants: [
      {
        id: 'argan-50',
        label: 'شیشه پمپی ۵۰ میلی‌لیتر',
        colorName: 'طلایی کهربایی (۵۰ml)',
        colorHex: '#9A5B13',
        optionGroupLabel: 'حجم بطری',
        optionValue: '50ml Pump Bottle',
        price: 680000,
        originalPrice: 790000,
        stock: 12,
        image: arganHairOilImg,
      },
      {
        id: 'argan-100',
        label: 'شیشه پمپی ۱۰۰ میلی‌لیتر',
        colorName: 'طلایی کهربایی (۱۰۰ml)',
        colorHex: '#7A450C',
        optionGroupLabel: 'حجم بطری',
        optionValue: '100ml Salon Size',
        price: 1150000,
        stock: 8,
        image: arganHairOilImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'روغن نرم‌کننده و ضدوز ساقه مو' },
      { label: 'بافت', value: 'روغن سبک با جذب سریع بدون چرب‌کردن بیش‌ازحد' },
      { label: 'نوع موی مناسب', value: 'موهای خشک، وز، فر و رنگ‌شده' },
      { label: 'روش مصرف', value: '۲ تا ۳ قطره روی ساقه و نوک موی نم‌دار' },
    ],
    faqs: [
      {
        question: 'آیا به ریشه مو هم زده می‌شود؟',
        answer: 'خیر، سرم و روغن آرگان فقط روی ساقه و نوک مو استفاده می‌شود تا ریشه مو سنگین نشود.',
      },
    ],
  },
  {
    id: 'blush-matte-foundation',
    title: 'کرم‌پودر مات مخملی با پوشش طبیعی روزانه',
    englishModel: 'Soft Matte Skin Foundation',
    brandName: 'Blush Shop',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    image: foundationMatteSvg,
    gallery: [foundationMatteSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کرم‌پودر سبک با پوشش متوسط قابل افزایش، بافت تنفس‌پذیر و نمای طبیعی روی پوست.',
    fullDescription:
      'مدل نمونه کرم‌پودر Soft Matte برای تکمیل آرایش روزانه و گریم سبک طراحی شده و در سه رنگ پایه روشن تا گندمی با پمپ بهداشتی نمایش داده شده است.',
    variants: [
      {
        id: 'found-n10',
        label: 'کد N10 · عاجی روشن خنثی',
        colorName: 'عاجی روشن (N10)',
        colorHex: '#F0D5BE',
        optionGroupLabel: 'کد رنگ و حجم',
        optionValue: 'N10 Ivory · 30ml',
        price: 820000,
        originalPrice: 920000,
        stock: 9,
        image: foundationMatteSvg,
      },
      {
        id: 'found-w20',
        label: 'کد W20 · بژ طبیعی گرم',
        colorName: 'بژ طبیعی (W20)',
        colorHex: '#E0B896',
        optionGroupLabel: 'کد رنگ و حجم',
        optionValue: 'W20 Warm Beige · 30ml',
        price: 820000,
        stock: 6,
        image: foundationMatteSvg,
      },
      {
        id: 'found-n30',
        label: 'کد N30 · گندمی متوسط',
        colorName: 'گندمی متوسط (N30)',
        colorHex: '#C99874',
        optionGroupLabel: 'کد رنگ و حجم',
        optionValue: 'N30 Sand · 30ml',
        price: 820000,
        stock: 4,
        image: foundationMatteSvg,
      },
    ],
    specs: [
      { label: 'میزان پوشش', value: 'متوسط رو به بالا (قابل لایه‌گذاری)' },
      { label: 'نوع جلوه', value: 'نیمه‌مات مخملی طبیعی' },
      { label: 'حجم شیشه', value: '۳۰ میلی‌لیتر با پمپ کنترل‌شده' },
    ],
    faqs: [
      {
        question: 'کرم‌پودر را با براش بزنیم یا اسفنج مرطوب؟',
        answer: 'اسفنج مرطوب جلوه طبیعی‌تر و سبک‌تری می‌دهد و براش متراکم پوشش بالاتری ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'blush-volume-mascara',
    title: 'ریمل حجم‌دهنده و بلندکننده مژه با برس سیلیکونی',
    englishModel: 'Lash Lift Volume Mascara',
    brandName: 'Blush Shop',
    categoryId: 'eyes',
    categoryLabel: 'آرایش چشم و ابرو',
    image: mascaraVolumeSvg,
    gallery: [mascaraVolumeSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ریمل مشکی عمیق با برس انعطاف‌پذیر برای تفکیک تارهای مژه بدون چسبندگی و ریزش زیر چشم.',
    fullDescription:
      'ریمل Lash Lift نمونه بلاش شاپ با برس سیلیکونی متراکم حتی مژه‌های کوتاه گوشه چشم را پوشش می‌دهد و به‌راحتی با میسلار واتر پاک می‌شود.',
    variants: [
      {
        id: 'mascara-black',
        label: 'مشکی عمیق · ۱۲ میلی‌لیتر',
        colorName: 'مشکی عمیق',
        colorHex: '#1C1114',
        optionGroupLabel: 'رنگ و حجم',
        optionValue: 'Deep Black · 12ml',
        price: 460000,
        originalPrice: 540000,
        stock: 22,
        image: mascaraVolumeSvg,
      },
    ],
    specs: [
      { label: 'رنگدانه', value: 'مشکی پیگمنت‌دار' },
      { label: 'نوع برس', value: 'برس سیلیکونی تفکیک‌کننده مژه' },
      { label: 'شست‌وشو', value: 'پاک‌شدن آسان با شوینده دوفاز یا میسلار واتر' },
    ],
    faqs: [
      {
        question: 'آیا این ریمل زیر چشم سیاهی می‌اندازد؟',
        answer: 'در طراحی فرمولاسیون نمونه روی خشک‌شدن سریع و جلوگیری از ریزش در طول روز تمرکز شده است.',
      },
    ],
  },
  {
    id: 'blush-nude-eyeshadow',
    title: 'پالت سایه چشم ۸ رنگ نود و رزگلد مات و شاین',
    englishModel: 'Rosewood Nude Eyeshadow Palette',
    brandName: 'Blush Shop',
    categoryId: 'eyes',
    categoryLabel: 'آرایش چشم و ابرو',
    image: eyeshadowPaletteSvg,
    gallery: [eyeshadowPaletteSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'پالت کاربردی ۸ رنگ شامل ۵ سایه مات پایه و ۳ شاین رزگلد برای آرایش چشم روزانه و مجلسی.',
    fullDescription:
      'ترکیب رنگ‌های نود گرم، بژ و رزگلد در پالت Rosewood Nude دست شما را برای اجرای اسموکی ملایم تا میکاپ لایت روزانه کاملاً باز می‌گذارد.',
    variants: [
      {
        id: 'eye-rosegold',
        label: 'هارمونی رزگلد و قهوه‌ای گرم',
        colorName: 'رزگلد گرم',
        colorHex: '#C97378',
        optionGroupLabel: 'تعداد رنگ و وزن',
        optionValue: '8 Shades · 9.6g',
        price: 790000,
        originalPrice: 910000,
        stock: 10,
        image: eyeshadowPaletteSvg,
      },
      {
        id: 'eye-nude',
        label: 'هارمونی نود کلاسیک و شامپاینی',
        colorName: 'نود شامپاینی',
        colorHex: '#D8A48F',
        optionGroupLabel: 'تعداد رنگ و وزن',
        optionValue: '8 Shades · 9.6g',
        price: 790000,
        stock: 7,
        image: eyeshadowPaletteSvg,
      },
    ],
    specs: [
      { label: 'تعداد رنگ', value: '۸ رنگ مکمل (۵ مات + ۳ شاین)' },
      { label: 'وزن مجموع', value: '۹.۶ گرم' },
      { label: 'مناسب برای', value: 'آرایش روزانه، عروس و کار میکاپ‌آرتیست‌ها' },
    ],
    faqs: [],
  },
  {
    id: 'blush-micellar-rose',
    title: 'میسلار واتر پاک‌کننده آرایش حاوی عصاره گل رز',
    englishModel: 'Rose Calm Micellar Water',
    brandName: 'Skincare Sample',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: micellarCleanserSvg,
    gallery: [micellarCleanserSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'محلول پاک‌کننده ملایم صورت و چشم بدون ایجاد سوزش، مناسب پاک‌سازی آرایش و آلودگی‌های روزانه.',
    fullDescription:
      'میسلار واتر Rose Calm با فرمول ملایم و فاقد الکل خشک‌کننده، آرایش روزانه صورت و چشم را بدون کشیدگی پوست پاک می‌کند.',
    variants: [
      {
        id: 'micellar-400',
        label: 'پوست حساس · ۴۰۰ میلی‌لیتر',
        colorName: 'گل رز (۴۰۰ml)',
        colorHex: '#D87C95',
        optionGroupLabel: 'حجم بطری',
        optionValue: '400ml · Sensitive Skin',
        price: 420000,
        originalPrice: 490000,
        stock: 20,
        image: micellarCleanserSvg,
      },
      {
        id: 'micellar-250',
        label: 'سایز سفری · ۲۵۰ میلی‌لیتر',
        colorName: 'گل رز (۲۵۰ml)',
        colorHex: '#E59BB0',
        optionGroupLabel: 'حجم بطری',
        optionValue: '250ml · Travel Size',
        price: 310000,
        stock: 13,
        image: micellarCleanserSvg,
      },
    ],
    specs: [
      { label: 'کاربرد', value: 'پاک‌کننده آرایش صورت، لب و دور چشم' },
      { label: 'نوع پوست', value: 'حساس، خشک و نرمال' },
      { label: 'نیاز به آبکشی', value: 'بهتر است در پایان روتین با ژل شست‌وشو تکمیل شود' },
    ],
    faqs: [],
  },
  {
    id: 'blush-body-lotion',
    title: 'لوسیون مرطوب‌کننده بدن با رایحه شکوفه و شی‌باتر',
    englishModel: 'Silk Blossom Body Lotion',
    brandName: 'Body Care Sample',
    categoryId: 'hygiene',
    categoryLabel: 'بهداشت فردی و روتین',
    image: bodyLotionSvg,
    gallery: [bodyLotionSvg],
    hasVariants: false,
    shortDescription:
      'لوسیون بدن با جذب سریع و رایحه گلی ملایم برای نرمی پوست بعد از استحمام.',
    fullDescription:
      'لوسیون Silk Blossom در دسته بهداشت فردی و روتین روزانه بلاش شاپ، با بافت سبک رطوبت پوست دست و بدن را بدون چسبندگی لباس تأمین می‌کند.',
    variants: [
      {
        id: 'lotion-250',
        label: 'بطری پمپی ۲۵۰ میلی‌لیتر',
        colorName: 'شکوفه صورتی',
        colorHex: '#E4A0B3',
        optionGroupLabel: 'حجم و رایحه',
        optionValue: '250ml · Soft Blossom',
        price: 440000,
        stock: 16,
        image: bodyLotionSvg,
      },
    ],
    specs: [
      { label: 'رایحه', value: 'گلی ملایم و تمیز' },
      { label: 'حجم', value: '۲۵۰ میلی‌لیتر با پمپ آسان' },
      { label: 'زمان استفاده', value: 'روزانه و بلافاصله بعد از حمام' },
    ],
    faqs: [],
  },
  {
    id: 'blush-pro-brush-set',
    title: 'ست براش میکاپ ابریشمی ۶ عددی به همراه اسفنج بیوتی بلندر',
    englishModel: 'Pro Silk Brush & Sponge Set',
    brandName: 'Blush Tools',
    categoryId: 'tools',
    categoryLabel: 'ابزار و اکسسوری میکاپ',
    image: brushSetSvg,
    gallery: [brushSetSvg],
    hasVariants: true,
    shortDescription:
      'مجموعه براش‌های متراکم با الیاف مصنوعی بسیار نرم مناسب کرم‌پودر، رژگونه، پودر فیکس و سایه.',
    fullDescription:
      'انتخاب ابزار مناسب کیفیت آرایش را دوچندان می‌کند. ست براش ابریشمی بلاش شاپ بدون ریزش مو و با دسته ارگونومیک برای استفاده شخصی و کیف کار میکاپ‌آرتیست‌ها طراحی شده است.',
    variants: [
      {
        id: 'brush-set-6',
        label: 'ست کامل ۶ براش + بیوتی بلندر',
        colorName: 'رزگلد و صورتی',
        colorHex: '#D86B85',
        optionGroupLabel: 'تعداد اقلام ست',
        optionValue: '6 Brushes + 1 Sponge',
        price: 760000,
        originalPrice: 880000,
        stock: 14,
        image: brushSetSvg,
      },
      {
        id: 'brush-set-4',
        label: 'ست پایه ۴ عددی کیف دستی',
        colorName: 'رزگلد ملایم',
        colorHex: '#E598AB',
        optionGroupLabel: 'تعداد اقلام ست',
        optionValue: '4 Essential Brushes',
        price: 530000,
        stock: 9,
        image: brushSetSvg,
      },
    ],
    specs: [
      { label: 'جنس الیاف', value: 'الیاف سنتتیک نرم بدون ریزش' },
      { label: 'کاربرد براش‌ها', value: 'پودر، رژگونه سرکج، کانتور و سایه چشم' },
      { label: 'شست‌وشو', value: 'قابل شست‌وشو با شامپو بچه یا کلینزر براش' },
    ],
    faqs: [
      {
        question: 'هر چند وقت یک‌بار باید براش‌ها شسته شوند؟',
        answer: 'اسفنج و براش کرم‌پودر بهتر است هفته‌ای یک تا دو بار شسته شوند تا هم بهداشتی بمانند و هم بافت کرم‌پودر تمیز بنشیند.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
