import heroBeautyImg from '../assets/images/hero_blush_beauty_1796560652678.jpg';
import hydraSerumImg from '../assets/images/product_hydra_serum_1796560653620.jpg';
import silkBlushImg from '../assets/images/product_silk_blush_1796560653139.jpg';
import arganHairOilImg from '../assets/images/product_argan_hair_oil_1796560653111.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-humid-routine',
    title: 'چیدن روتین مراقبت از پوست سبک برای هوای مرطوب بندر انزلی',
    excerpt:
      'چگونه در شهرهای ساحلی و مرطوب پوست را بدون احساس سنگینی آبرسانی و در برابر آفتاب محافظت کنیم؟',
    content: [
      'در شهرهای ساحلی مانند بندر انزلی، رطوبت بالای هوا باعث می‌شود کرم‌های خیلی چرب و سنگین روی پوست احساس سنگینی یا برق اضافه ایجاد کنند.',
      'بهترین روتین روزانه در این شرایط شامل یک شوینده ملایم، سرم آبرسان بر پایه آب مثل هیالورونیک اسید و یک ضدآفتاب فلوئیدی بی‌رنگ با جذب سریع است.',
      'شب‌ها نیز پاک‌کردن کامل آرایش و ضدآفتاب با میسلار واتر و سپس شست‌وشوی ملایم، از بسته شدن منافذ جلوگیری می‌کند.',
    ],
    author: 'تحریریه بلاش شاپ',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroBeautyImg,
    featured: true,
  },
  {
    id: 'art-vitc-hyaluronic',
    title: 'تفاوت سرم ویتامین C و هیالورونیک اسید در روتین صبح و شب',
    excerpt: 'شناخت نقش هر سرم در شفافیت، رطوبت‌رسانی و ترکیب درست آن‌ها بدون حساسیت.',
    content: [
      'هیالورونیک اسید یک آبرسان است که رطوبت را در لایه سطحی پوست نگه می‌دارد و با بیشتر محصولات روتین سازگار است.',
      'سرم ویتامین C بیشتر در روتین صبح برای کمک به شفافیت پوست و تقویت محافظت آنتی‌اکسیدانی پیش از ضدآفتاب استفاده می‌شود.',
    ],
    author: 'بخش مراقبت پوست بلاش شاپ',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: hydraSerumImg,
  },
  {
    id: 'art-blush-undertone',
    title: 'انتخاب تناژ رژگونه و رژ لب متناسب با ته‌رنگ طبیعی پوست',
    excerpt: 'تشخیص ته‌رنگ گرم، خنثی یا سرد و انتخاب رنگ‌های هلویی، رز یا نود هماهنگ با چهره.',
    content: [
      'اگر ته‌رنگ پوست شما گرم است، رژگونه‌های هلویی، مرجانی و رژ لب‌های نود کاراملی جلوه شاداب‌تری ایجاد می‌کنند.',
      'برای ته‌رنگ‌های سرد و خنثی، رنگ‌های صورتی گلبرگی، رز مخملی و تناژهای بری جلوه‌ای طبیعی و متعادل به چهره می‌دهند.',
    ],
    author: 'مشاور زیبایی بلاش شاپ',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: silkBlushImg,
  },
  {
    id: 'art-argan-haircare',
    title: 'مراقبت از موهای خشک و کنترل وز در رطوبت بالا با روغن آرگان',
    excerpt: 'روش صحیح استفاده از روغن و سرم مو بدون چرب‌شدن ریشه یا سنگینی ساقه.',
    content: [
      'برای گرفتن نتیجه بهتر از روغن آرگان، تنها دو تا سه قطره را بین کف دست گرم کرده و فقط روی نیمه پایینی و نوک موهای نم‌دار بزنید تا لایه‌ای لطیف از رطوبت روی تار مو ایجاد شود.',
    ],
    author: 'تحریریه بلاش شاپ',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: arganHairOilImg,
  },
];
