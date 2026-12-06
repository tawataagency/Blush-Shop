import type { CategoryId } from './categories';

import heroBeautyImg from '../assets/images/hero_blush_beauty_1796560652678.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796560652745.jpg';
import hydraSerumImg from '../assets/images/product_hydra_serum_1796560653620.jpg';
import silkBlushImg from '../assets/images/product_silk_blush_1796560653139.jpg';
import arganHairOilImg from '../assets/images/product_argan_hair_oil_1796560653111.jpg';
import sunscreenFluidImg from '../assets/images/product_sunscreen_fluid_1796560652918.jpg';
import eyeshadowPaletteSvg from '../assets/images/product_eyeshadow_palette.svg';
import brushSetSvg from '../assets/images/product_brush_set.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-beauty-collection',
    eyebrow: 'بلاش شاپ · بندر انزلی',
    title: 'روتین زیبایی و آرایش روزانه',
    subtitle:
      'رژ لب‌های مخملی، رژگونه‌های ابریشمی و سرم‌های مراقبت پوست با رنگ‌بندی متنوع و انتخاب شفاف',
    ctaLabel: 'مشاهده رژ لب مخملی',
    targetProductId: 'blush-velvet-lipstick',
    image: heroBeautyImg,
    gradientBg: 'from-[#632937] via-[#893B4E] to-[#B75A70]',
  },
  {
    id: 'slide-skincare-glow',
    eyebrow: 'مراقبت تخصصی از پوست',
    title: 'درخشش طبیعی با سرم ویتامین C',
    subtitle:
      'فرمولاسیون سبک و آبرسان روزانه همراه با ضدآفتاب فلوئیدی متناسب با اقلیم مرطوب شمال',
    ctaLabel: 'بررسی سرم‌های پوستی',
    targetProductId: 'blush-hydra-vitc-serum',
    image: hydraSerumImg,
    gradientBg: 'from-[#5B2735] via-[#7F394A] to-[#A65A69]',
  },
  {
    id: 'slide-hair-care',
    eyebrow: 'مراقبت از مو و ضدوز',
    title: 'احیا و لطافت موها با روغن آرگان',
    subtitle:
      'نرمی ساقه مو، کنترل وز در رطوبت هوا و درخشش طبیعی در روتین روزانه بعد از استحمام',
    ctaLabel: 'مشاهده محصولات مو',
    targetCategory: 'haircare',
    image: arganHairOilImg,
    gradientBg: 'from-[#5A2936] via-[#7A3B4C] to-[#A86272]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-makeup',
    tag: 'آرایش صورت و لب',
    title: 'رژ لب و رژگونه ابریشمی',
    subtitle: 'رنگ‌های گرم و مخملی',
    categoryId: 'makeup',
    image: silkBlushImg,
    surfaceGradient: 'from-[#7A2D42] via-[#9C4058] to-[#BE4864]',
  },
  {
    id: 'quad-skincare',
    tag: 'مراقبت از پوست',
    title: 'ضدآفتاب و آبرسان سبک',
    subtitle: 'بدون رد سفیدی و سنگینی',
    categoryId: 'skincare',
    image: sunscreenFluidImg,
    surfaceGradient: 'from-[#6D3542] via-[#8D4858] to-[#B56576]',
  },
  {
    id: 'quad-eyes',
    tag: 'آرایش چشم',
    title: 'پالت سایه نود و ریمل',
    subtitle: 'هارمونی رزگلد و مشکی عمیق',
    categoryId: 'eyes',
    image: eyeshadowPaletteSvg,
    surfaceGradient: 'from-[#5C2A36] via-[#853D50] to-[#AD526A]',
  },
  {
    id: 'quad-tools',
    tag: 'اکسسوری میکاپ',
    title: 'ست براش و بیوتی بلندر',
    subtitle: 'پخش یکنواخت کرم‌پودر و پودر',
    categoryId: 'tools',
    image: brushSetSvg,
    surfaceGradient: 'from-[#733143] via-[#96475C] to-[#BA647A]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-loreal', name: "L'Oréal Paris", subtitle: 'آرایش صورت و مراقبت مو' },
  { id: 'b-ordinary', name: 'The Ordinary', subtitle: 'سرم‌های تخصصی پوست' },
  { id: 'b-bioderma', name: 'Bioderma', subtitle: 'میسلار واتر و پاک‌کننده' },
  { id: 'b-cerave', name: 'CeraVe', subtitle: 'آبرسان و شوینده ملایم' },
  { id: 'b-maybelline', name: 'Maybelline', subtitle: 'ریمل و رژ لب روزانه' },
  { id: 'b-garnier', name: 'Garnier', subtitle: 'مراقبت پوست و مو' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-laroche', name: 'La Roche-Posay', subtitle: 'ضدآفتاب فلوئیدی سبک' },
  { id: 'b-kiko', name: 'KIKO Milano', subtitle: 'رژگونه و سایه چشم' },
  { id: 'b-essence', name: 'Essence', subtitle: 'محصولات آرایشی دخترانه' },
  { id: 'b-flormar', name: 'Flormar', subtitle: 'تنوع رنگ آرایش لب و صورت' },
  { id: 'b-gisou', name: 'Gisou', subtitle: 'روغن و اکسیر درخشان‌کننده مو' },
  { id: 'b-nivea', name: 'Nivea', subtitle: 'بهداشت فردی و لوسیون بدن' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-makeup',
    title: 'آرایش صورت و لب با تناژ طبیعی',
    subtitle: 'رژ لب مخملی، رژگونه هلویی و کرم‌پودر سبک',
    categoryId: 'makeup',
    image: velvetLipstickImg,
  },
  {
    id: 'spot-skincare',
    title: 'روتین مراقبت از پوست و ضدآفتاب',
    subtitle: 'سرم ویتامین C، میسلار واتر و فلوئید محافظ آفتاب',
    categoryId: 'skincare',
    image: hydraSerumImg,
  },
];
