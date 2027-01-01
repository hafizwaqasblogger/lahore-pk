/* ==========================================================================
   Lahore.pk — Rich Structured City Data (Urdu, English, Punjabi)
   Combining best sections from samundri.pk, dgkhan.pk, wahcantt.com, kamalia.pk
   ========================================================================== */

window.LAHORE_DATA = {
  prayerTimes: [
    { key: "fajr", label: { ur: "فجر", en: "Fajr", pa: "فجر" }, time: "05:32 AM" },
    { key: "sunrise", label: { ur: "طلوعِ آفتاب", en: "Sunrise", pa: "سورج چڑھنا" }, time: "07:01 AM" },
    { key: "dhuhr", label: { ur: "ظہر", en: "Dhuhr", pa: "ظہر" }, time: "12:08 PM" },
    { key: "asr", label: { ur: "عصر", en: "Asr", pa: "عصر" }, time: "03:04 PM" },
    { key: "maghrib", label: { ur: "مغرب", en: "Maghrib", pa: "مغرب" }, time: "05:14 PM" },
    { key: "isha", label: { ur: "عشاء", en: "Isha", pa: "عشاء" }, time: "06:42 PM" }
  ],

  goldRates: [
    { label: { ur: "24 قیراط (1 تولہ)", en: "24K Gold (1 Tola)", pa: "24 قیراط (1 تولہ)" }, value: "PKR 292,400" },
    { label: { ur: "24 قیراط (10 گرام)", en: "24K Gold (10 Gram)", pa: "24 قیراط (10 گرام)" }, value: "PKR 250,685" },
    { label: { ur: "22 قیراط (1 تولہ)", en: "22K Gold (1 Tola)", pa: "22 قیراط (1 تولہ)" }, value: "PKR 268,030" },
    { label: { ur: "چاندی (1 تولہ)", en: "Silver (1 Tola)", pa: "چاندی (1 تولہ)" }, value: "PKR 3,340" },
    { label: { ur: "مقامی مارکیٹ", en: "Market Hub", pa: "وڈا بازار" }, value: "Rang Mahal" }
  ],

  currencyRates: [
    { label: { ur: "امریکی ڈالر (USD)", en: "US Dollar (USD)", pa: "امریکی ڈالر (USD)" }, value: "PKR 278.50" },
    { label: { ur: "یورو (EUR)", en: "Euro (EUR)", pa: "یورو (EUR)" }, value: "PKR 291.20" },
    { label: { ur: "برطانوی پاؤنڈ (GBP)", en: "British Pound (GBP)", pa: "برطانوی پاؤنڈ (GBP)" }, value: "PKR 349.80" },
    { label: { ur: "سعودی ریال (SAR)", en: "Saudi Riyal (SAR)", pa: "سعودی ریال (SAR)" }, value: "PKR 74.25" },
    { label: { ur: "اماراتی درہم (AED)", en: "UAE Dirham (AED)", pa: "اماراتی درہم (AED)" }, value: "PKR 75.85" }
  ],

  gates: [
    { num: 1, ur: "دہلی دروازہ", en: "Delhi Gate", pa: "دہلی دروازہ" },
    { num: 2, ur: "روشنائی دروازہ", en: "Roshnai Gate", pa: "روشنائی دروازہ" },
    { num: 3, ur: "بھاٹی دروازہ", en: "Bhati Gate", pa: "بھاٹی دروازہ" },
    { num: 4, ur: "لوہاری دروازہ", en: "Lohari Gate", pa: "لوہاری دروازہ" },
    { num: 5, ur: "شاہ عالمی دروازہ", en: "Shah Alam Gate", pa: "شاہ عالمی دروازہ" },
    { num: 6, ur: "موچی دروازہ", en: "Mochi Gate", pa: "موچی دروازہ" },
    { num: 7, ur: "اکبری دروازہ", en: "Akbari Gate", pa: "اکبری دروازہ" },
    { num: 8, ur: "کشمیری دروازہ", en: "Kashmiri Gate", pa: "کشمیری دروازہ" },
    { num: 9, ur: "شیرانوالہ دروازہ", en: "Sheranwala Gate", pa: "شیرانوالہ دروازہ" },
    { num: 10, ur: "ٹیکسالی دروازہ", en: "Taxali Gate", pa: "ٹیکسالی دروازہ" },
    { num: 11, ur: "یکی دروازہ", en: "Yakki Gate", pa: "یکی دروازہ" },
    { num: 12, ur: "خضری دروازہ", en: "Khizri Gate", pa: "خضری دروازہ" },
    { num: 13, ur: "موری دروازہ", en: "Mori Gate", pa: "موری دروازہ" }
  ],

  businessCategories: [
    { id: "all", ur: "سب", en: "All", pa: "سبھ" },
    { id: "food", ur: "کھانے اور ریستوران", en: "Food & Dining", pa: "کھانے تے ہوٹل" },
    { id: "shopping", ur: "مارکیٹیں و شاپنگ", en: "Markets & Shopping", pa: "بازار تے شاپنگ" },
    { id: "it", ur: "آئی ٹی اور ٹیک", en: "IT & Tech", pa: "آئی ٹی تے ٹیک" },
    { id: "property", ur: "پراپرٹی و تعمیرات", en: "Real Estate", pa: "پراپرٹی" },
    { id: "transport", ur: "ٹرانسپورٹ", en: "Transport", pa: "ٹرانسپورٹ" }
  ],

  businesses: [
    {
      id: "biz-1",
      category: "food",
      rating: "4.8",
      phone: "+92-42-37664444",
      image: "assets/images/food-street.jpg",
      name: { ur: "حویلی ریسٹورنٹ — فوڈ اسٹریٹ", en: "Haveli Restaurant — Food Street", pa: "حویلی ریسٹورنٹ — فوڈ اسٹریٹ" },
      area: { ur: "فورٹ روڈ فوڈ اسٹریٹ، اندرون لاہور", en: "Fort Road Food Street, Walled City", pa: "فوڈ اسٹریٹ، اندرون لہور" },
      desc: {
        ur: "بادشاہی مسجد کے خوبصورت نظارے کے ساتھ روایتی لاہوری اور باربی کیو کھانوں کی مشہور روف ٹاپ جگہ۔",
        en: "Iconic rooftop dining offering authentic Lahori cuisine and BBQ with sweeping views of Badshahi Mosque.",
        pa: "بادشاہی مسیت دے سوہنے نظارے نال اصلی لہوری کھانیاں دی مشہور چھت۔"
      }
    },
    {
      id: "biz-2",
      category: "shopping",
      rating: "4.7",
      phone: "+92-42-35758200",
      image: "assets/images/shalimar-gardens.jpg",
      name: { ur: "لبرٹی مارکیٹ لاہور", en: "Liberty Market Lahore", pa: "لبرٹی مارکیٹ لہور" },
      area: { ur: "گلبرگ III، لاہور", en: "Gulberg III, Lahore", pa: "گلبرگ III، لہور" },
      desc: {
        ur: "ملبوسات، زیورات، چوڑیوں اور روایتی دستکاری کی خریداری کے لیے لاہور کا سب سے معروف تجارتی مرکز۔",
        en: "Lahore's beloved shopping hub renowned for fashion, bridal wear, jewelry, and traditional crafts.",
        pa: "کپڑے، گہنے تے روایتی شیواں دی خریداری دا مشہور بازار۔"
      }
    },
    {
      id: "biz-3",
      category: "it",
      rating: "4.9",
      phone: "+92-42-35972000",
      image: "assets/images/orange-line.jpg",
      name: { ur: "ارفع سافٹ ویئر ٹیکنالوجی پارک", en: "Arfa Software Technology Park", pa: "ارفع سافٹ ویئر ٹیکنالوجی پارک" },
      area: { ur: "فیروزپور روڈ، لاہور", en: "Ferozepur Road, Lahore", pa: "فیروزپور روڈ، لہور" },
      desc: {
        ur: "پاکستان کے سب سے بڑے آئی ٹی ٹاورز میں سے ایک، جہاں درجنوں سافٹ ویئر ہاؤسز اور اسٹارٹ اپس موجود ہیں۔",
        en: "One of Pakistan's premier technology hubs hosting leading software houses, startups, and incubators.",
        pa: "پاکستان دا وڈا آئی ٹی ٹاور جتھے کئی ٹیک کمپنیاں کم کردیاں نیں۔"
      }
    },
    {
      id: "biz-4",
      category: "food",
      rating: "4.7",
      phone: "+92-42-37221190",
      image: "assets/images/hero-lahore.jpg",
      name: { ur: "بٹ کڑاہی — لکشمی چوک", en: "Butt Karahi — Lakshmi Chowk", pa: "بٹ کڑاہی — لکشمی چوک" },
      area: { ur: "لکشمی چوک، میکلوڈ روڈ", en: "Lakshmi Chowk, McLeod Road", pa: "لکشمی چوک، لہور" },
      desc: {
        ur: "دیسی گھی میں تیار کردہ دیسی مرغ اور مٹن کڑاہی کے لیے اندرون اور بیرونِ ملک مشہور لاہوری برانڈ۔",
        en: "Famous across Pakistan for sizzling desi ghee chicken and mutton karahi served late into the night.",
        pa: "دیسی گھی وچ بنی کڑاہی لئی دنیا بھر وچ مشہور لہوری ناں۔"
      }
    },
    {
      id: "biz-5",
      category: "transport",
      rating: "4.8",
      phone: "+92-42-111-111-624",
      image: "assets/images/orange-line.jpg",
      name: { ur: "اورنج لائن میٹرو ٹرین سروس", en: "Orange Line Metro Train", pa: "اورنج لائن میٹرو ٹرین" },
      area: { ur: "ڈیرہ گجراں تا علی ٹاؤن (26 اسٹیشنز)", en: "Dera Gujran to Ali Town (26 Stations)", pa: "ڈیرہ گجراں توں علی ٹاؤن" },
      desc: {
        ur: "لاہور کی جدید اور تیز رفتار الیکٹرک میٹرو ٹرین جو شہر کے اہم تجارتی اور تعلیمی مراکز کو جوڑتی ہے۔",
        en: "Lahore's automated electric rapid transit line connecting 26 key neighborhoods smoothly across the city.",
        pa: "لہور دی جدید بجلی آلی ٹرین جہڑی شہر دے وڈے علاقے جوڑدی اے۔"
      }
    },
    {
      id: "biz-6",
      category: "property",
      rating: "4.6",
      phone: "+92-42-111-342-547",
      image: "assets/images/shalimar-gardens.jpg",
      name: { ur: "ڈی ایچ اے و بحریہ رئیل اسٹیٹ ڈیسک", en: "DHA & Bahria Property Hub", pa: "ڈی ایچ اے تے بحریہ پراپرٹی" },
      area: { ur: "ڈی ایچ اے فیز 5 اور 6، لاہور", en: "DHA Phases 5 & 6, Lahore", pa: "ڈی ایچ اے فیز 5 تے 6، لہور" },
      desc: {
        ur: "جدید رہائشی سوسائٹیوں، کمرشل پلاٹس اور گھروں کی خرید و فروخت کے لیے تصدیق شدہ پراپرٹی معلومات۔",
        en: "Verified real estate market info for residential plots, commercial plazas, and rentals in South Lahore.",
        pa: "نویاں رہائشی سوسائٹیاں تے پلاٹاں دی خرید و فروخت دی جانکاری۔"
      }
    }
  ],

  heritagePlaces: [
    {
      id: "her-1",
      tag: { ur: "مغل شاہکار", en: "Mughal Masterpiece", pa: "مغل شاہکار" },
      image: "assets/images/hero-lahore.jpg",
      name: { ur: "بادشاہی مسجد اور شاہی قلعہ", en: "Badshahi Mosque & Lahore Fort", pa: "بادشاہی مسیت تے شاہی قلعہ" },
      area: { ur: "حضوری باغ، اندرون لاہور", en: "Hazuri Bagh, Walled City", pa: "حضوری باغ، اندرون لہور" },
      desc: {
        ur: "1673ء میں تعمیر ہونے والی عظیم الشان سرخ پتھر کی مسجد اور یونیسکو عالمی ورثہ شاہی قلعہ لاہور کی شناخت ہیں۔",
        en: "Built in 1673, the grand red-sandstone mosque stands opposite the UNESCO-listed Lahore Fort across Hazuri Bagh.",
        pa: "1673 وچ بنی سرخ پتھر دی وڈی مسیت تے شاہی قلعہ لہور دی پہچان نیں۔"
      }
    },
    {
      id: "her-2",
      tag: { ur: "یونیسکو ورثہ", en: "UNESCO Heritage", pa: "عالمی ورثہ" },
      image: "assets/images/shalimar-gardens.jpg",
      name: { ur: "شالیمار باغ", en: "Shalimar Gardens", pa: "شالیمار باغ" },
      area: { ur: "جی ٹی روڈ، باغبانپورہ", en: "GT Road, Baghbanpura", pa: "جی ٹی روڈ، باغبانپورہ" },
      desc: {
        ur: "شہنشاہ شاہ جہاں کا تعمیر کردہ تین درجوں والا مغل باغ، جو اپنے سنگِ مرمر کے فواروں اور بارہ دریوں کے لیے مشہور ہے۔",
        en: "Three-tiered Persian-style Mughal garden built by Emperor Shah Jahan featuring 410 marble fountains and pavilions.",
        pa: "شاہ جہاں دا بنایا مغل باغ جہڑا اپنے فواریاں تے خوبصورتی لئی مشہور اے۔"
      }
    },
    {
      id: "her-3",
      tag: { ur: "ثقافت اور ذائقہ", en: "Culture & Cuisine", pa: "ثقافت تے کھانا" },
      image: "assets/images/food-street.jpg",
      name: { ur: "فورٹ روڈ فوڈ اسٹریٹ", en: "Fort Road Food Street", pa: "فورٹ روڈ فوڈ اسٹریٹ" },
      area: { ur: "ٹیکسالی گیٹ، لاہور", en: "Taxali Gate, Lahore", pa: "ٹیکسالی گیٹ، لہور" },
      desc: {
        ur: "رنگ برنگے جھروکوں، روشن لالٹینوں اور روایتی لاہوری کھانوں کا جادوئی سنگم جو ہر سیاح کی اولین پسند ہے۔",
        en: "Restored havelis with colorful wooden jharokhas, glowing lanterns, and rooftop views of historic Lahore.",
        pa: "رنگین جھروکیاں تے روایتی کھانیاں دا جادوئی بازار۔"
      }
    }
  ],

  education: [
    {
      id: "edu-1",
      type: { ur: "سرکاری یونیورسٹی", en: "Public University", pa: "سرکاری یونیورسٹی" },
      name: { ur: "پنجاب یونیورسٹی (PU)", en: "University of the Punjab", pa: "پنجاب یونیورسٹی" },
      area: { ur: "کینال روڈ (نیو کیمپس)", en: "Canal Road (New Campus)", pa: "کینال روڈ، لہور" },
      phone: "+92-42-99231102",
      desc: {
        ur: "1882ء میں قائم پاکستان کی قدیم ترین اور سب سے بڑی جامعہ، جہاں سائنس، قانون اور فنون کی اعلیٰ تعلیم دی جاتی ہے۔",
        en: "Established in 1882, Pakistan's oldest and largest public university offering diverse undergraduate and research programs.",
        pa: "1882 وچ بنی پاکستان دی سبھ توں پرانی تے وڈی یونیورسٹی۔"
      }
    },
    {
      id: "edu-2",
      type: { ur: "انجینئرنگ یونیورسٹی", en: "Engineering & Tech", pa: "انجینئرنگ یونیورسٹی" },
      name: { ur: "یو ای ٹی لاہور (UET)", en: "UET Lahore", pa: "یو ای ٹی لہور" },
      area: { ur: "جی ٹی روڈ، لاہور", en: "GT Road, Lahore", pa: "جی ٹی روڈ، لہور" },
      phone: "+92-42-99029227",
      desc: {
        ur: "ملک کا معروف ترین انجینئرنگ اور ٹیکنالوجی کا ادارہ جو جدید لیبارٹریوں اور تحقیق کے لیے جانا جاتا ہے۔",
        en: "Flagship engineering and technology university known nationwide for civil, electrical, and computer sciences.",
        pa: "ملک دا مشہور انجینئرنگ تے ٹیکنالوجی تعلیمی ادارہ۔"
      }
    },
    {
      id: "edu-3",
      type: { ur: "بزنس و ٹیکنالوجی", en: "Private University", pa: "پرائیویٹ یونیورسٹی" },
      name: { ur: "لمز یونیورسٹی (LUMS)", en: "LUMS Lahore", pa: "لمز یونیورسٹی" },
      area: { ur: "ڈی ایچ اے، لاہور", en: "DHA Phase 5, Lahore", pa: "ڈی ایچ اے، لہور" },
      phone: "+92-42-35608000",
      desc: {
        ur: "بزنس، قانون، کمپیوٹر سائنس اور سوشل سائنسز کی بین الاقوامی معیار کی معروف یونیورسٹی۔",
        en: "Internationally recognized private research university excelling in business, law, economics, and computer science.",
        pa: "بزنس، قانون تے کمپیوٹر سائنس دی وڈی یونیورسٹی۔"
      }
    }
  ],

  hospitals: [
    {
      id: "hlth-1",
      type: { ur: "سرکاری ہسپتال", en: "Public Hospital", pa: "سرکاری ہسپتال" },
      name: { ur: "میو ہسپتال لاہور", en: "Mayo Hospital Lahore", pa: "میو ہسپتال لہور" },
      area: { ur: "نیلا گنبد، انارکلی", en: "Nila Gumbad, Anarkali", pa: "انارکلی، لہور" },
      phone: "+92-42-99211129",
      desc: {
        ur: "1871ء میں قائم پاکستان کے قدیم اور بڑے ترین ہسپتالوں میں سے ایک، 24 گھنٹے ایمرجنسی سروس۔",
        en: "Historic flagship teaching hospital founded in 1871 offering 24/7 emergency and specialized care.",
        pa: "1871 دا بنیا وڈا ہسپتال جتھے 24 گھنٹے ایمرجنسی کھلدی اے۔"
      }
    },
    {
      id: "hlth-2",
      type: { ur: "کینسر سینٹر", en: "Specialized Center", pa: "کینسر ہسپتال" },
      name: { ur: "شوکت خانم میموریل ہسپتال", en: "Shaukat Khanum Memorial Hospital", pa: "شوکت خانم ہسپتال" },
      area: { ur: "جوہر ٹاؤن، لاہور", en: "Johar Town, Lahore", pa: "جوہر ٹاؤن، لہور" },
      phone: "+92-42-35905000",
      desc: {
        ur: "جدید کینسر تشخیص، تحقیق اور فلاحی علاج کا عالمی معیار کا ہسپتال۔",
        en: "World-class cancer research and charitable treatment hospital serving patients across the region.",
        pa: "کینسر دے علاج تے تحقیق دا عالمی معیار دا ہسپتال۔"
      }
    },
    {
      id: "hlth-3",
      type: { ur: "بچوں کا ہسپتال", en: "Pediatrics", pa: "بالاں دا ہسپتال" },
      name: { ur: "چلڈرن ہسپتال لاہور", en: "The Children's Hospital", pa: "چلڈرن ہسپتال لہور" },
      area: { ur: "فیروزپور روڈ، لاہور", en: "Ferozepur Road, Lahore", pa: "فیروزپور روڈ، لہور" },
      phone: "+92-42-99230901",
      desc: {
        ur: "جنوبی ایشیا کے بڑے بچوں کے ہسپتالوں میں شمار، تمام جدید پیڈیاٹرک وارڈز کے ساتھ۔",
        en: "One of South Asia's largest dedicated pediatric hospitals offering specialized child healthcare.",
        pa: "بچیاں دے علاج دا پاکستان دا سبھ توں وڈا ہسپتال۔"
      }
    }
  ],

  govtServices: [
    {
      id: "srv-1",
      name: { ur: "ضلعی انتظامیہ لاہور", en: "District Administration Lahore", pa: "ضلع انتظامیہ لہور" },
      desc: { ur: "پرائس کنٹرول، ڈی سی آفس نوٹیفکیشن اور شہری شکایات", en: "Price control, DC notices & citizen portal", pa: "ریٹ لسٹ تے شہری شکایت پورٹل" },
      url: "https://lahore.punjab.gov.pk/"
    },
    {
      id: "srv-2",
      name: { ur: "لیسکو (LESCO) بجلی بل", en: "LESCO Electricity Bills", pa: "لیسکو بجلی بل" },
      desc: { ur: "آن لائن بل چیک کریں اور شکایت درج کروائیں", en: "Check online duplicate bills & register complaints", pa: "آن لائن بجلی بل ویکھو تے ڈاؤن لوڈ کرو" },
      url: "https://www.lesco.gov.pk/"
    },
    {
      id: "srv-3",
      name: { ur: "نادرا شناختی کارڈ سروس", en: "NADRA Pak-Identity", pa: "نادرا شناختی کارڈ" },
      desc: { ur: "CNIC تجدید، ب فارم اور فیملی رجسٹریشن", en: "Online CNIC renewal, B-Form & FRC", pa: "شناختی کارڈ تے ب فارم آن لائن" },
      url: "https://id.nadra.gov.pk/"
    },
    {
      id: "srv-4",
      name: { ur: "ڈرائیونگ لائسنس پنجاب (DLIMS)", en: "Driving License (DLIMS)", pa: "ڈرائیونگ لائسنس" },
      desc: { ur: "لرنر پرمٹ اور لائسنس ویریفکیشن آن لائن", en: "Learner permits & online license verification", pa: "لرنر پرمٹ تے لائسنس چیک کرو" },
      url: "https://dlims.punjab.gov.pk/"
    },
    {
      id: "srv-5",
      name: { ur: "لاہور ٹریفک پولیس", en: "City Traffic Police Lahore", pa: "ٹریفک پولیس لہور" },
      desc: { ur: "ای چالان، ٹریفک الرٹس اور روڈ گائیڈ", en: "E-Challan lookup, traffic alerts & road updates", pa: "ای چالان تے ٹریفک اپ ڈیٹ" },
      url: "https://echallan.psca.gop.pk/"
    },
    {
      id: "srv-6",
      name: { ur: "واسا لاہور (WASA)", en: "WASA Lahore", pa: "واسا لہور" },
      desc: { ur: "پانی اور سیوریج بلز اور ہیلپ لائن 1334", en: "Water/sewerage bills & helpline 1334", pa: "پانی دے بل تے ہیلپ لائن 1334" },
      url: "https://wasa.punjab.gov.pk/"
    }
  ],

  news: [
    {
      id: "news-1",
      date: "01 Jan 2027",
      tag: { ur: "شہر و ترقی", en: "City & Dev", pa: "شہر دی ترقی" },
      image: "assets/images/orange-line.jpg",
      title: {
        ur: "لاہور میں اسمارٹ ٹرانسپورٹ اور گرین بس روٹس کی توسیع کا اعلان",
        en: "Expansion of Smart Transport and Green Bus Routes Announced in Lahore",
        pa: "لہور وچ نویاں گرین بساں تے اسمارٹ ٹرانسپورٹ دے روٹ ودھان دا اعلان"
      },
      summary: {
        ur: "شہریوں کو جدید سفری سہولیات فراہم کرنے کے لیے مختلف ٹاؤنز سے میٹرو اور اورنج لائن تک نئے فیڈر روٹس شروع کیے جا رہے ہیں۔",
        en: "New electric feeder bus routes will connect residential towns directly with Orange Line and Metro stations.",
        pa: "شہر دے نوے علاقیاں نوں اورنج لائن نال جوڑن لئی نویاں بساں چلن گیاں۔"
      }
    },
    {
      id: "news-2",
      date: "29 Dec 2026",
      tag: { ur: "ثقافت و میلے", en: "Culture & Events", pa: "میلے تے ثقافت" },
      image: "assets/images/hero-lahore.jpg",
      title: {
        ur: "اندرون لاہور میں موسمِ سرما کا ورثہ فیسٹیول اور نائٹ ٹورز",
        en: "Winter Heritage Festival and Illuminated Night Tours in Walled City",
        pa: "اندرون لہور وچ سردیاں دا ثقافتی میلہ تے رات دی سیر"
      },
      summary: {
        ur: "شاہی قلعہ، وزیر خان مسجد اور دہلی گیٹ میں روایتی موسیقی، فوٹوگرافی اور فوڈ ٹورز کا خصوصی اہتمام۔",
        en: "Guided lantern-lit walks covering Lahore Fort, Wazir Khan Mosque, and Delhi Gate draw thousands of visitors.",
        pa: "شاہی قلعے تے دہلی دروازے وچ موسیقی تے کھانیاں دے خاص پروگرام۔"
      }
    },
    {
      id: "news-3",
      date: "27 Dec 2026",
      tag: { ur: "کھانے و سیاحت", en: "Food & Travel", pa: "کھانے تے سیر" },
      image: "assets/images/food-street.jpg",
      title: {
        ur: "فوڈ اسٹریٹ اور لبرٹی میں سیاحوں کے لیے نئے سہولتی کاؤنٹر قائم",
        en: "New Tourist Facilitation Desks Launched at Food Street & Liberty",
        pa: "فوڈ اسٹریٹ تے لبرٹی وچ سیاحاں لئی نوے رہنمائی کاؤنٹر"
      },
      summary: {
        ur: "مقامی اور غیر ملکی سیاحوں کے لیے مفت سٹی گائیڈ، وائی فائی اور محفوظ پارکنگ کی سہولیات بہتر کر دی گئیں۔",
        en: "Visitors now get multilingual city maps, guidance, and improved pedestrian walkways around major food hubs.",
        pa: "سیاحاں نوں مفت نقشے، مدد تے چنگی پارکنگ دی سہولت دتی جاوے گی۔"
      }
    }
  ],

  classifieds: [
    {
      id: "cls-1",
      type: { ur: "پراپرٹی (کرایہ)", en: "Property (Rent)", pa: "پراپرٹی (کرایہ)" },
      price: "PKR 65,000 / month",
      area: { ur: "ماڈل ٹاؤن، لاہور", en: "Model Town, Lahore", pa: "ماڈل ٹاؤن، لہور" },
      title: { ur: "5 مرلہ جدید پورشن کرایہ کے لیے دستیاب", en: "5 Marla Modern Portion for Rent", pa: "5 مرلہ سوہنا پورشن کرایہ لئی" },
      phone: "+92-300-4112200"
    },
    {
      id: "cls-2",
      type: { ur: "نوکری", en: "Job", pa: "نوکری" },
      price: "PKR 90,000 - 140,000",
      area: { ur: "گلبرگ III، لاہور", en: "Gulberg III, Lahore", pa: "گلبرگ III، لہور" },
      title: { ur: "ڈیجیٹل مارکیٹنگ اور SEO ایکسپرٹ درکار", en: "Digital Marketing & SEO Specialist Needed", pa: "ڈیجیٹل مارکیٹنگ تے SEO ایکسپرٹ دی لوڑ" },
      phone: "+92-321-5554321"
    },
    {
      id: "cls-3",
      type: { ur: "پراپرٹی (فروخت)", en: "Property (Sale)", pa: "پراپرٹی (ویچنا)" },
      price: "PKR 1.85 Crore",
      area: { ur: "بحریہ ٹاؤن، لاہور", en: "Bahria Town, Lahore", pa: "بحریہ ٹاؤن، لہور" },
      title: { ur: "10 مرلہ کارنر رہائشی پلاٹ برائے فروخت", en: "10 Marla Corner Residential Plot for Sale", pa: "10 مرلہ کارنر پلاٹ برائے فروخت" },
      phone: "+92-333-8877661"
    }
  ],

  emergency: [
    { name: { ur: "ریسکیو 1122", en: "Rescue 1122", pa: "ریسکیو 1122" }, desc: { ur: "ایمبولینس و فائر بریگیڈ", en: "Ambulance & Fire", pa: "ایمبولینس تے فائر" }, num: "1122" },
    { name: { ur: "پولیس ایمرجنسی", en: "Police Emergency", pa: "پولیس ایمرجنسی" }, desc: { ur: "فوری پولیس مدد", en: "Instant Police Help", pa: "فوری پولیس مدد" }, num: "15" },
    { name: { ur: "ایدھی ایمبولینس", en: "Edhi Ambulance", pa: "ایدھی ایمبولینس" }, desc: { ur: "24 گھنٹے فلاحی سروس", en: "24/7 Emergency Service", pa: "24 گھنٹے خدمت" }, num: "115" },
    { name: { ur: "لاہور ٹریفک پولیس", en: "Traffic Police", pa: "ٹریفک پولیس" }, desc: { ur: "ٹریفک جام و روڈ ہیلپ", en: "Road Help & Alerts", pa: "سڑک دی مدد" }, num: "1915" },
    { name: { ur: "واسا شکایت", en: "WASA Helpline", pa: "واسا ہیلپ لائن" }, desc: { ur: "پانی اور سیوریج", en: "Water & Sewerage", pa: "پانی تے نکاسی" }, num: "1334" },
    { name: { ur: "سائبر کرائم FIA", en: "FIA Cyber Crime", pa: "ایف آئی اے سائبر" }, desc: { ur: "آن لائن شکایات", en: "Online Fraud Reports", pa: "آن لائن شکایت" }, num: "1991" },
    { name: { ur: "لیسکو کمپلینٹ", en: "LESCO Support", pa: "لیسکو مدد" }, desc: { ur: "بجلی بندش شکایت", en: "Power Outage Help", pa: "بجلی دی شکایت" }, num: "118" },
    { name: { ur: "ویمن سیفٹی ہیلپ لائن", en: "Women Safety", pa: "خواتین سیفٹی" }, desc: { ur: "پنجاب محفوظ اتھارٹی", en: "Punjab Protection", pa: "تحفظ ہیلپ لائن" }, num: "1043" }
  ]
};
