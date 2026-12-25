const WHATSAPP_NUMBER = '971561036792';

const TRANSLATIONS = {
  en: {
    'meta.title': 'AGRINEX | Growing a Greener Tomorrow',
    'meta.description': 'Agrinex - Your partner in agricultural solutions, plants, farm supplies and wholesale agriculture.',
    'lang.toggle': 'العربية',
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.products': 'Products',
    'nav.collection': 'Collection',
    'nav.services': 'Services',
    'nav.faq': 'Questions',
    'nav.contact': 'Contact',
    'nav.cta': 'Get In Touch ↗',
    'hero.eyebrow': 'Welcome to Agrinex',
    'hero.title': 'Growing A Greener Tomorrow.',
    'hero.subtitle': 'Your trusted partner in agriculture. Discover quality agricultural solutions, reliable supply and a commitment to sustainable growth.',
    'hero.ctaPrimary': 'Explore Our Products ↗',
    'hero.ctaSecondary': 'Contact Our Team',
    'about.eyebrow': 'Who We Are',
    'about.badgeTitle': 'UAE Focused',
    'about.badgeSub': 'Quality Agricultural & Nursery Supply',
    'about.title': 'Rooted In Nature. Growing With Purpose.',
    'about.p1': 'Agrinex is built around a simple vision: making quality agricultural solutions accessible and helping businesses grow through trusted partnerships.',
    'about.p2': 'From agricultural products to farm supply solutions, we believe in quality, transparency and long-term relationships.',
    'about.cta': 'Discover Agrinex ↗',
    'stats.farms': 'Partner Farms',
    'stats.products': 'Agri Products',
    'stats.experience': 'Years Experience',
    'stats.supply': 'On-Time Supply',
    'products.eyebrow': 'What We Offer',
    'products.title': 'Our Products',
    'products.subtitle': 'Explore our agricultural product categories and discover solutions for your business.',
    'products.c1.title': 'Plants & Saplings',
    'products.c1.desc': 'Quality planting solutions for agricultural and landscaping projects.',
    'products.c2.title': 'Farm Supplies',
    'products.c2.desc': 'Essential products and resources to support modern farming.',
    'products.c3.title': 'Greenhouse Solutions',
    'products.c3.desc': 'Explore solutions designed to support efficient cultivation.',
    'products.c4.title': 'Wholesale Supply',
    'products.c4.desc': 'Agricultural sourcing and supply for business customers.',
    'collection.eyebrow': 'OUR COLLECTION',
    'collection.title': 'The right tree for every vision.',
    'collection.subtitle': 'Explore our Ghaf tree selection, from young saplings to mature statement specimens.',
    'collection.g1.tag': 'GRADE 01',
    'collection.g1.title': 'Field-Grade Ghaf Saplings',
    'collection.g1.desc': 'A practical choice for large-scale planting, restoration and landscape projects.',
    'collection.g1.b1': '0.8m – 1.5m height',
    'collection.g1.b2': 'Bulk quantities',
    'collection.g1.b3': 'Project supply',
    'collection.g1.cta': 'Enquire about this grade →',
    'collection.g2.tag': 'GRADE 02',
    'collection.g2.title': 'Semi-Mature Architectural Ghaf',
    'collection.g2.desc': 'For developments seeking established greenery and a stronger visual presence.',
    'collection.g2.b1': '2.0m – 3.5m height',
    'collection.g2.b2': 'Landscape projects',
    'collection.g2.b3': 'Established structure',
    'collection.g2.cta': 'Enquire about this grade →',
    'collection.g3.tag': 'GRADE 03',
    'collection.g3.title': 'Mature Specimen Ghaf',
    'collection.g3.desc': 'Distinctive specimen trees for premium landscapes, estates and landmark projects.',
    'collection.g3.b1': '4.0m – 6.5m+',
    'collection.g3.b2': 'Premium projects',
    'collection.g3.b3': 'Statement planting',
    'collection.g3.cta': 'Enquire about this grade →',
    'collection.g4.tag': 'PROJECT SUPPLY',
    'collection.g4.title': 'Mega-Project Bulk Contracts',
    'collection.g4.desc': 'Wholesale coordination for developers, contractors and large landscape requirements.',
    'collection.g4.b1': 'Custom quantities',
    'collection.g4.b2': 'Project coordination',
    'collection.g4.b3': 'GCC enquiries',
    'collection.g4.cta': 'Discuss your project →',
    'services.eyebrow': 'Our Expertise',
    'services.title': 'Solutions That Help You Grow',
    'services.subtitle': 'Building stronger agricultural partnerships through reliable service and a commitment to quality.',
    'services.s1.num': '01 / SOURCING',
    'services.s1.title': 'Product Sourcing',
    'services.s1.desc': 'Helping businesses find agricultural products to match their requirements.',
    'services.s2.num': '02 / SUPPLY',
    'services.s2.title': 'Wholesale Supply',
    'services.s2.desc': 'Supporting business customers with organized agricultural supply solutions.',
    'services.s3.num': '03 / PARTNERSHIP',
    'services.s3.title': 'Business Support',
    'services.s3.desc': 'Building lasting relationships through communication and dependable service.',
    'faq.eyebrow': 'QUESTIONS',
    'faq.title': 'Before you plant.',
    'faq.q1': 'Do you sell retail, or wholesale only?',
    'faq.a1': 'AGRINEX is a wholesale-first nursery serving projects, contractors and estates. Contact us for your quantity and grade requirements.',
    'faq.q2': 'Which countries do you export to?',
    'faq.a2': 'We coordinate wholesale enquiries and supply requirements across the UAE and wider GCC markets depending on phytosanitary and logistics regulations.',
    'faq.q3': 'How do I get prices?',
    'faq.a3': 'Share your target grade, tree height, estimated quantity, and project location through the enquiry form or WhatsApp for a tailored quotation.',
    'faq.q4': 'Can I visit the nursery and choose my trees?',
    'faq.a4': 'Yes—site and nursery inspections can be scheduled by appointment for project teams, landscape architects, and procurement leads.',
    'quote.text': '“A canopy for generations. A legacy rooted in the Gulf.”',
    'quote.sub': 'AGRINEX • Growing native. Growing forward.',
    'banner.eyebrow': "Let's Grow Together",
    'banner.title': 'Better Agriculture.<br>Better Tomorrow.',
    'banner.subtitle': "Looking for a reliable agricultural partner? Let's discuss your requirements and explore how Agrinex can help.",
    'banner.cta': 'Start A Conversation ↗',
    'contact.eyebrow': 'Get In Touch',
    'contact.title': "Let's Talk Agriculture.",
    'contact.subtitle': 'Have a project, wholesale enquiry or product requirement? Send us a message. Our team would be happy to hear from you.',
    'contact.companyLabel': 'Company:',
    'contact.companyVal': 'Agrinex',
    'contact.locationLabel': 'Location:',
    'contact.locationVal': 'United Arab Emirates',
    'contact.emailLabel': 'Email:',
    'contact.phoneLabel': 'Phone:',
    'form.title': 'Send An Enquiry',
    'form.name': 'Your Name',
    'form.email': 'Email Address',
    'form.phone': 'Phone Number',
    'form.interestDefault': 'Select Your Interest',
    'form.interestOther': 'Other Enquiry',
    'form.message': 'Tell us about your requirements...',
    'form.submit': 'Send Enquiry via WhatsApp ↗',
    'footer.desc': 'Wholesale plants, trees and nursery supply for projects across the Gulf.',
    'footer.explore': 'EXPLORE',
    'footer.story': 'Our Story',
    'footer.collection': 'The Collection',
    'footer.gallery': 'Gallery',
    'footer.quote': 'Get a Quote',
    'footer.contactTitle': 'CONTACT',
    'footer.wholesale': 'Wholesale enquiries welcome',
    'footer.rights': 'Growing greener possibilities.',
    'footer.top': 'Back to top ↑',
    'toast.selected': 'Selected: '
  },
  ar: {
    'meta.title': 'أجرينيكس | نحو غدٍ أكثر خضرة',
    'meta.description': 'أجرينيكس - شريكك في الحلول الزراعية والنباتات ومستلزمات المزارع والتوريد الزراعي بالجملة.',
    'lang.toggle': 'EN',
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.products': 'المنتجات',
    'nav.collection': 'المجموعة',
    'nav.services': 'الخدمات',
    'nav.faq': 'الأسئلة',
    'nav.contact': 'تواصل معنا',
    'nav.cta': 'تواصل الآن ↗',
    'hero.eyebrow': 'مرحباً بكم في أجرينيكس',
    'hero.title': 'نزرع غداً أكثر خضرة.',
    'hero.subtitle': 'شريكك الموثوق في الزراعة. اكتشف حلولاً زراعية عالية الجودة وتوريداً موثوقاً والتزاماً بالنمو المستدام.',
    'hero.ctaPrimary': 'استكشف منتجاتنا ↗',
    'hero.ctaSecondary': 'تواصل مع فريقنا',
    'about.eyebrow': 'من نحن',
    'about.badgeTitle': 'في الإمارات',
    'about.badgeSub': 'توريد زراعي ومشاتل عالية الجودة',
    'about.title': 'متجذرون في الطبيعة. ننمو بهدف.',
    'about.p1': 'تأسست أجرينيكس برؤية واضحة: جعل الحلول الزراعية الموثوقة في متناول الجميع ومساعدة الشركات على النمو عبر شراكات طويلة الأمد.',
    'about.p2': 'من المنتجات الزراعية إلى مستلزمات المزارع، نؤمن بالجودة والشفافية والاعتمادية.',
    'about.cta': 'اكتشف أجرينيكس ↗',
    'stats.farms': 'مزارع شريكة',
    'stats.products': 'منتج زراعي',
    'stats.experience': 'سنوات خبرة',
    'stats.supply': 'التزام بالتوريد',
    'products.eyebrow': 'ماذا نقدم',
    'products.title': 'منتجاتنا',
    'products.subtitle': 'تصفح فئات المنتجات الزراعية واكتشف الحلول المناسبة لأعمالك.',
    'products.c1.title': 'النباتات والأشتال',
    'products.c1.desc': 'حلول زراعة عالية الجودة للمشاريع الزراعية وتنسيق المواقع.',
    'products.c2.title': 'مستلزمات المزارع',
    'products.c2.desc': 'منتجات وموارد أساسية لدعم الزراعة الحديثة.',
    'products.c3.title': 'حلول البيوت المحمية',
    'products.c3.desc': 'حلول مصممة لدعم الإنتاج الزراعي بكفاءة عالية.',
    'products.c4.title': 'التوريد بالجملة',
    'products.c4.desc': 'توريد وإمداد زراعي منظم لعملاء القطاع التجاري.',
    'collection.eyebrow': 'مجموعتنا',
    'collection.title': 'الشجرة المناسبة لكل رؤية.',
    'collection.subtitle': 'استكشف تشكيلتنا من أشجار الغاف، من الأشتال الفتية إلى الأشجار الناضجة المميزة.',
    'collection.g1.tag': 'الفئة 01',
    'collection.g1.title': 'أشتال غاف للمشاريع الحقلية',
    'collection.g1.desc': 'خيار عملي لمشاريع التشجير واسعة النطاق وإعادة التأهيل وتنسيق المواقع.',
    'collection.g1.b1': 'ارتفاع 0.8 م – 1.5 م',
    'collection.g1.b2': 'كميات بالجملة',
    'collection.g1.b3': 'توريد للمشاريع',
    'collection.g1.cta': 'استفسر عن هذه الفئة ←',
    'collection.g2.tag': 'الفئة 02',
    'collection.g2.title': 'أشجار غاف معمارية شبه ناضجة',
    'collection.g2.desc': 'للمشاريع التي تبحث عن مساحات خضراء راسخة وحضور بصري أقوى.',
    'collection.g2.b1': 'ارتفاع 2.0 م – 3.5 م',
    'collection.g2.b2': 'مشاريع تنسيق المواقع',
    'collection.g2.b3': 'هيكل نمو متماسك',
    'collection.g2.cta': 'استفسر عن هذه الفئة ←',
    'collection.g3.tag': 'الفئة 03',
    'collection.g3.title': 'أشجار غاف ناضجة مميزة',
    'collection.g3.desc': 'أشجار مميزة للمشاريع الفاخرة والمزارع الخاصة والمعالم البارزة.',
    'collection.g3.b1': 'ارتفاع 4.0 م – 6.5 م+',
    'collection.g3.b2': 'مشاريع فاخرة',
    'collection.g3.b3': 'زراعة لافتة للنظر',
    'collection.g3.cta': 'استفسر عن هذه الفئة ←',
    'collection.g4.tag': 'توريد المشاريع',
    'collection.g4.title': 'عقود الجملة للمشاريع الكبرى',
    'collection.g4.desc': 'تنسيق توريد بالجملة للمطورين والمقاولين ومتطلبات التشجير الكبرى.',
    'collection.g4.b1': 'كميات مخصصة',
    'collection.g4.b2': 'تنسيق مع إدارة المشاريع',
    'collection.g4.b3': 'استفسارات دول الخليج',
    'collection.g4.cta': 'ناقش مشروعك ←',
    'services.eyebrow': 'خبراتنا',
    'services.title': 'حلول تساعدك على النمو',
    'services.subtitle': 'نبني شراكات زراعية أقوى من خلال خدمة موثوقة والتزام حقيقي بالجودة.',
    'services.s1.num': '01 / التوريد',
    'services.s1.title': 'توفير المنتجات',
    'services.s1.desc': 'نساعد الشركات في العثور على المنتجات الزراعية المطابقة لمواصفاتها.',
    'services.s2.num': '02 / الجملة',
    'services.s2.title': 'التوريد بالجملة',
    'services.s2.desc': 'دعم العملاء التجاريين بحلول إمداد زراعي منظمة.',
    'services.s3.num': '03 / الشراكة',
    'services.s3.title': 'دعم الأعمال',
    'services.s3.desc': 'بناء علاقات مستدامة عبر التواصل الفعّال والخدمة الموثوقة.',
    'faq.eyebrow': 'الأسئلة الشائعة',
    'faq.title': 'قبل أن تبدأ الزراعة.',
    'faq.q1': 'هل تبيعون بالتجزئة أم بالجملة فقط؟',
    'faq.a1': 'أجرينيكس مشتل يركز على البيع بالجملة للمشاريع والمقاولين والمزارع الخاصة. تواصل معنا لمناقشة الكميات والفئات المطلوبة.',
    'faq.q2': 'إلى أي دول تقومون بالتصدير؟',
    'faq.a2': 'ننسق استفسارات الجملة والتوريد داخل دولة الإمارات وأسواق دول الخليج وفق أنظمة الحجر الزراعي واللوجستيات.',
    'faq.q3': 'كيف يمكنني الحصول على الأسعار؟',
    'faq.a3': 'شاركنا الفئة المطلوبة وارتفاع الشجرة والكمية التقديرية وموقع المشروع عبر نموذج الاستفسار أو واتساب للحصول على عرض سعر مخصص.',
    'faq.q4': 'هل يمكنني زيارة المشتل واختيار الأشجار بنفسي؟',
    'faq.a4': 'نعم، يمكن جدولة زيارات المشتل والمعاينة الميدانية بموعد مسبق لفرق المشاريع ومهندسي اللاندسكيب ومسؤولي المشتريات.',
    'quote.text': '«ظلٌ للأجيال. إرثٌ متجذر في الخليج.»',
    'quote.sub': 'أجرينيكس • نزرع الأصالة. ننمو نحو المستقبل.',
    'banner.eyebrow': 'لننمو معاً',
    'banner.title': 'زراعة أفضل.<br>غدٍ أفضل.',
    'banner.subtitle': 'تبحث عن شريك زراعي موثوق؟ دعنا نناقش احتياجاتك ونستكشف كيف يمكن لأجرينيكس مساعدتك.',
    'banner.cta': 'ابدأ محادثة ↗',
    'contact.eyebrow': 'تواصل معنا',
    'contact.title': 'لنتحدث عن الزراعة.',
    'contact.subtitle': 'هل لديك مشروع أو استفسار عن الجملة أو متطلبات منتجات؟ أرسل لنا رسالة وسيسعد فريقنا بالتواصل معك.',
    'contact.companyLabel': 'الشركة:',
    'contact.companyVal': 'أجرينيكس',
    'contact.locationLabel': 'الموقع:',
    'contact.locationVal': 'الإمارات العربية المتحدة',
    'contact.emailLabel': 'البريد الإلكتروني:',
    'contact.phoneLabel': 'الهاتف:',
    'form.title': 'إرسال استفسار',
    'form.name': 'الاسم الكامل',
    'form.email': 'البريد الإلكتروني',
    'form.phone': 'رقم الهاتف',
    'form.interestDefault': 'اختر مجال اهتمامك',
    'form.interestOther': 'استفسار آخر',
    'form.message': 'أخبرنا عن متطلباتك...',
    'form.submit': 'إرسال الاستفسار عبر واتساب ↗',
    'footer.desc': 'توريد النباتات والأشجار والمشاتل بالجملة للمشاريع في جميع أنحاء الخليج.',
    'footer.explore': 'استكشف',
    'footer.story': 'قصتنا',
    'footer.collection': 'المجموعة',
    'footer.gallery': 'المعرض',
    'footer.quote': 'احصل على عرض سعر',
    'footer.contactTitle': 'تواصل معنا',
    'footer.wholesale': 'نرحب باستفسارات الجملة',
    'footer.rights': 'نزرع إمكانيات أكثر خضرة.',
    'footer.top': 'العودة للأعلى ↑',
    'toast.selected': 'تم الاختيار: '
  }
};

let currentLang = 'en';
try {
  currentLang = localStorage.getItem('agrinex_lang') || 'en';
} catch (err) {
  currentLang = 'en';
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
}

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : 'en';
  try {
    localStorage.setItem('agrinex_lang', currentLang);
  } catch (err) {}

  const dict = TRANSLATIONS[currentLang];
  const isArabic = currentLang === 'ar';

  document.documentElement.lang = currentLang;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    if (key === 'meta.title') {
      document.title = dict[key];
    } else if (key === 'meta.description') {
      el.setAttribute('content', dict[key]);
    } else if (key === 'banner.title') {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) toggleBtn.textContent = dict['lang.toggle'];
}

applyLanguage(currentLang);

document.getElementById('langToggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'ar' : 'en');
});

// Hide loading screen safely
const hideLoader = () => {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
};
window.addEventListener('load', () => setTimeout(hideLoader, 350));
setTimeout(hideLoader, 2000);

// Mobile menu toggle
const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu.addEventListener('click', () => {
  links.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => links.classList.remove('open'));
});

// FAQ accordion toggle
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle('open');
    const icon = btn.querySelector('.faq-icon');
    if (icon) icon.textContent = isOpen ? '−' : '+';
  });
});

// Pre-select grade in contact form when clicking a collection card CTA
document.querySelectorAll('.grade-link').forEach(link => {
  link.addEventListener('click', () => {
    const interest = document.getElementById('interest');
    const val = link.getAttribute('data-interest');
    if (interest && val) {
      interest.value = val;
      showToast(TRANSLATIONS[currentLang]['toast.selected'] + val);
    }
  });
});

// Directional slide-up scroll reveal engine
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const el = entry.target;
    if (entry.isIntersecting) {
      el.classList.add('active');
      el.classList.remove('passed');
    } else if (entry.boundingClientRect.top < 0) {
      el.classList.add('passed');
    } else {
      el.classList.remove('active', 'passed');
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .card, .grade-card').forEach(el => {
  revealObserver.observe(el);
});

// Animated counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.getAttribute('data-target');
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1500;
      const startTime = performance.now();

      const updateCounter = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          el.textContent = target + suffix;
        }
      };

      requestAnimationFrame(updateCounter);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.35 });

document.querySelectorAll('.counter').forEach(el => {
  counterObserver.observe(el);
});

// Sticky navbar + hero parallax
const navbar = document.getElementById('navbar');
const heroBg = document.getElementById('heroBg');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  navbar.classList.toggle('scrolled', scrollY > 45);
  if (heroBg && scrollY < window.innerHeight * 1.2) {
    heroBg.style.transform = `translateY(${scrollY * 0.24}px)`;
  }
}, { passive: true });

// Contact form WhatsApp integration
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const interest = document.getElementById('interest').value;
  const message = document.getElementById('message').value;

  const text = `Hello Agrinex!

Name: ${name}
Email: ${email}
Phone: ${phone}
Interest: ${interest}
Message: ${message}`;

  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
});
