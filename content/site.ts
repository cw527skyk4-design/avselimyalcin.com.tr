// Sitedeki bütün metinler bu dosyadadır.
// Metin değiştirmek için yalnızca burayı düzenlemeniz yeterlidir.

export type Lang = 'tr' | 'en';

export const CONTACT = {
  email: 'avselimyalcin@gmail.com',
  // Boş bırakılan satır sitede görünmez; numarayı veya adresi yazınca eklenir.
  phone: '',
  kep: '',
  address: {
    tr: 'Cevizli Mah. Kastamonu Sok. No:27-29 D:10\nKartal / İstanbul',
    en: 'Cevizli Mah. Kastamonu Sok. No:27-29 D:10\nKartal / Istanbul',
  },
};

const tr = {
  nav: {
    home: 'Ana Sayfa',
    cv: 'Hakkında',
    mediation: 'Arabuluculuk',
    law: 'Avukatlık',
    articles: 'Yazılar',
    contact: 'İletişim',
    notice: 'Aydınlatma Metni',
  },
  role: 'Avukat · Arabulucu',
  menu: 'Menü',
  theme: 'Açık veya koyu görünüm',
  language: 'Dil',

  registry: [
    ['Avukat', 'İstanbul Barosu'],
    ['Arabulucu', 'Arabulucular Sicili'],
  ],
  registered: 'İstanbul Barosu’na ve Arabulucular Siciline kayıtlıdır.',

  home: {
    location: ['Konum', 'Kartal / İstanbul'],
    first: 'Av. Selim',
    last: 'Yalçın',
    lede: 'Bireylere ve şirketlere avukatlık ve hukuki danışmanlık. Uyuşmazlıklarda tarafsız arabuluculuk.',
    office: 'Büro',
    areas: 'Faaliyet alanları',
    rows: [
      ['/arabuluculuk/', 'Arabuluculuk', 'Ticari, iş, tüketici, aile, kira ve komşuluk uyuşmazlıkları.'],
      ['/avukatlik/', 'Avukatlık', 'Dava takibi ve hukuki danışmanlık.'],
      ['/avukatlik/', 'Ticaret & İş Hukuku', 'Sözleşmeler, iş uyuşmazlıkları ve ticari alacakların takibi.'],
      ['/avukatlik/', 'Aile Hukuku', 'Boşanma, velayet, nafaka ve mal rejimi davaları.'],
      ['/avukatlik/', 'Tüketici Uyuşmazlıkları', 'Hakem heyeti başvuruları ve tüketici mahkemesi davaları.'],
    ],
  },

  cv: {
    title: 'Selim Yalçın',
    subtitle: 'Avukat ve arabulucu',
    contents: 'İçindekiler',
    aboutTitle: 'Profil',
    about: [
      'Avukat Selim Yalçın, Koç Üniversitesi Hukuk Fakültesi mezunudur; özel hukuk alanındaki tezli yüksek lisansını aynı üniversitede tamamlamıştır.',
      'İstanbul Barosu’na kayıtlı olarak ticaret, aile, borçlar, icra ve iflas ile ceza hukuku alanlarında dava ve danışmanlık yürütür.',
      'Arabulucular Siciline kayıtlı arabulucu olarak ticari, iş, tüketici, aile, kira ve komşuluk uyuşmazlıklarında görev alır.',
      'Türkçe ve İngilizce çalışır.',
    ],
    educationTitle: 'Eğitim',
    education: [
      ['Koç Üniversitesi', 'Özel Hukuk Tezli Yüksek Lisans', '2018'],
      ['Koç Üniversitesi', 'Hukuk Fakültesi', '2012'],
    ],
    certificatesTitle: 'Sertifikalar',
    certificates: ['Ticaret Hukuku', 'Ceza Hukuku', 'Aile Hukuku', 'Borçlar Hukuku', 'İcra-İflas Hukuku'],
    areasTitle: 'Faaliyet alanları',
    areas: [
      'Ticaret Hukuku',
      'Aile Hukuku',
      'İş Hukuku',
      'Ceza Hukuku',
      'Tüketici Hukuku',
      'Gayrimenkul Hukuku',
      'İcra ve İflas Hukuku',
      'Arabuluculuk',
    ],
    languagesTitle: 'Yabancı dil',
    languages: ['İngilizce'],
  },

  mediation: {
    eyebrow: 'Faaliyet alanı',
    title: 'Arabuluculuk',
    lede: 'Arabulucular Siciline kayıtlı arabulucu Selim Yalçın’ın görev aldığı uyuşmazlıklar.',
    listTitle: 'Uyuşmazlık türleri',
    rows: [
      ['Ticari Uyuşmazlıklar', 'Şirketler arası alacak, sözleşme ve ticari iş uyuşmazlıkları.'],
      ['İş Hukuku', 'İşçi ile işveren arasındaki kıdem, ihbar, fazla mesai ve fesih uyuşmazlıkları.'],
      ['Tüketici Uyuşmazlıkları', 'Tüketici işlemlerinden kaynaklanan uyuşmazlıklar.'],
      ['Aile Hukuku', 'Tarafların üzerinde serbestçe tasarruf edebileceği aile hukuku uyuşmazlıkları.'],
      ['Kira Uyuşmazlıkları', 'Kiracı ile kiraya veren arasındaki uyuşmazlıklar.'],
      ['Komşuluk Hukuku', 'Komşu hakkından kaynaklanan uyuşmazlıklar.'],
    ],
  },

  law: {
    eyebrow: 'Faaliyet alanı',
    title: 'Avukatlık',
    lede: 'İstanbul Barosu’na kayıtlı avukat Selim Yalçın’ın dava ve danışmanlık yürüttüğü alanlar.',
    listTitle: 'Hukuk alanları',
    rows: [
      ['Aile Hukuku', 'Boşanma, velayet, nafaka, mal rejimi, evlat edinme.'],
      ['İş Hukuku', 'İşçi-işveren uyuşmazlıkları, fesih, kıdem ve ihbar tazminatı.'],
      ['Ticaret Hukuku', 'Şirketler, sözleşmeler, ticari alacak ve şirket danışmanlığı.'],
      ['Gayrimenkul Hukuku', 'Tapu iptali, kira, kentsel dönüşüm, kat mülkiyeti.'],
      ['İcra & İflas', 'Alacak takibi, itirazın iptali.'],
      ['Tüketici Hukuku', 'Tüketici hakem heyetleri ve tüketici mahkemeleri.'],
      ['Sözleşmeler', 'Sözleşme hazırlama, müzakere ve risk analizi.'],
      ['Miras Hukuku', 'Vasiyetname, mirasın paylaşımı, tenkis ve iade davaları.'],
      ['Kişisel Verilerin Korunması', 'Veri sorumlusu uyumu, VERBİS, politikalar ve aydınlatma.'],
    ],
  },

  contact: {
    title: 'İletişim',
    office: 'Büro',
    email: 'E-posta',
    phone: 'Telefon',
    kep: 'Kayıtlı e-posta (KEP)',
    notice: 'Kişisel verilerin işlenmesine ilişkin aydınlatma metni',
  },

  notice: {
    title: 'Aydınlatma Metni',
    lede: '6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi uyarınca hazırlanmıştır.',
    sections: [
      [
        'Veri sorumlusu',
        `Avukat Selim Yalçın, Cevizli Mah. Kastamonu Sok. No:27-29 D:10, Kartal / İstanbul. E-posta: ${CONTACT.email}`,
      ],
      [
        'Siteyi ziyaret ettiğinizde',
        'Bu sitede form, çerez, ziyaretçi ölçümü veya reklam aracı yoktur. Dil seçiminiz yalnızca kendi tarayıcınızda saklanır.',
        'Sayfalar Vercel Inc. (ABD) sunucularından sunulur. Bağlantı sırasında IP adresiniz ve tarayıcı bilginiz, sayfanın gösterilmesi ve güvenliğin sağlanması amacıyla bu sunucularda otomatik olarak işlenir. Hukuki sebep, Kanun’un 5. maddesinin ikinci fıkrasının (f) bendidir.',
      ],
      [
        'Büroyla iletişime geçtiğinizde',
        'Adınız, iletişim bilgileriniz ve ilettiğiniz bilgiler; talebinizi yanıtlamak, işin üstlenilip üstlenilemeyeceğini değerlendirmek ve yasal yükümlülükleri yerine getirmek amacıyla işlenir. Hukuki sebepler, Kanun’un 5. maddesinin ikinci fıkrasının (c), (ç), (e) ve (f) bentleridir.',
        'E-postalar Google’ın Gmail hizmetinde tutulur; bu hizmetin sunucuları yurt dışındadır. Sağlık bilgisi, kimlik belgesi veya dava evrakı gibi belgelerin e-postayla gönderilmemesi, büroda teslim edilmesi gerekir.',
        'Bu aşamada verileriniz, sayılan hizmet sağlayıcılar ve kanunen yetkili merciler dışında kimseye aktarılmaz.',
      ],
      [
        'Haklarınız',
        'Kanun’un 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi isteme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, Kanun’daki şartlarla silinmesini veya yok edilmesini isteme, bu işlemlerin verilerin aktarıldığı kişilere bildirilmesini isteme, yalnızca otomatik sistemlerle yapılan analiz sonucunda aleyhinize çıkan sonuca itiraz etme ve hukuka aykırı işleme nedeniyle uğradığınız zararın giderilmesini isteme haklarına sahipsiniz.',
        'Başvurunuzu yukarıdaki adrese yazılı olarak yapabilirsiniz. Başvurular en geç otuz gün içinde sonuçlandırılır.',
      ],
    ],
  },

  notFound: ['Sayfa bulunamadı', 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.', 'Ana sayfaya dön'],
};

export type Texts = typeof tr;

const en: Texts = {
  nav: {
    home: 'Home',
    cv: 'About',
    mediation: 'Mediation',
    law: 'Legal Practice',
    articles: 'Articles',
    contact: 'Contact',
    notice: 'Privacy Notice',
  },
  role: 'Attorney · Mediator',
  menu: 'Menu',
  theme: 'Light or dark appearance',
  language: 'Language',

  registry: [
    ['Attorney', 'Istanbul Bar Association'],
    ['Mediator', 'Registry of Mediators'],
  ],
  registered: 'Registered with the Istanbul Bar Association and the Registry of Mediators.',

  home: {
    location: ['Located', 'Kartal / Istanbul'],
    first: 'Av. Selim',
    last: 'Yalçın',
    lede: 'Legal representation and counsel for individuals and companies. Impartial mediation in disputes.',
    office: 'Office',
    areas: 'Areas of practice',
    rows: [
      ['/arabuluculuk/', 'Mediation', 'Commercial, employment, consumer, family, tenancy and neighbour disputes.'],
      ['/avukatlik/', 'Legal Practice', 'Litigation and legal counsel.'],
      ['/avukatlik/', 'Commercial & Employment', 'Contracts, employment disputes and recovery of commercial receivables.'],
      ['/avukatlik/', 'Family Law', 'Divorce, custody, alimony and marital regime cases.'],
      ['/avukatlik/', 'Consumer Disputes', 'Arbitration committee applications and consumer court cases.'],
    ],
  },

  cv: {
    title: 'Selim Yalçın',
    subtitle: 'Attorney and mediator',
    contents: 'Contents',
    aboutTitle: 'Profile',
    about: [
      'Attorney Selim Yalçın is a graduate of Koç University Law School and holds an LL.M. with thesis in private law from the same university.',
      'Registered with the Istanbul Bar Association, Selim Yalçın handles litigation and advisory work in commercial, family, obligations, enforcement and bankruptcy, and criminal law.',
      'As a mediator registered in the Registry of Mediators, Selim Yalçın takes on commercial, employment, consumer, family, tenancy and neighbour disputes.',
      'Works in Turkish and English.',
    ],
    educationTitle: 'Education',
    education: [
      ['Koç University', 'LL.M. in Private Law (with thesis)', '2018'],
      ['Koç University', 'Faculty of Law', '2012'],
    ],
    certificatesTitle: 'Certificates',
    certificates: ['Commercial Law', 'Criminal Law', 'Family Law', 'Law of Obligations', 'Enforcement and Bankruptcy Law'],
    areasTitle: 'Areas of practice',
    areas: [
      'Commercial Law',
      'Family Law',
      'Employment Law',
      'Criminal Law',
      'Consumer Law',
      'Real Estate Law',
      'Enforcement and Bankruptcy Law',
      'Mediation',
    ],
    languagesTitle: 'Languages',
    languages: ['English'],
  },

  mediation: {
    eyebrow: 'Area of practice',
    title: 'Mediation',
    lede: 'Disputes taken on by Selim Yalçın, mediator registered in the Registry of Mediators.',
    listTitle: 'Types of dispute',
    rows: [
      ['Commercial Disputes', 'Receivables, contract and other commercial disputes between companies.'],
      ['Employment Law', 'Severance, notice, overtime and termination disputes.'],
      ['Consumer Disputes', 'Disputes arising from consumer transactions.'],
      ['Family Law', 'Family-law disputes the parties are free to settle between themselves.'],
      ['Tenancy Disputes', 'Disputes between landlord and tenant.'],
      ['Neighbour Law', 'Disputes arising from neighbour rights.'],
    ],
  },

  law: {
    eyebrow: 'Area of practice',
    title: 'Legal Practice',
    lede: 'Fields of litigation and counsel of Selim Yalçın, attorney registered with the Istanbul Bar Association.',
    listTitle: 'Fields of law',
    rows: [
      ['Family Law', 'Divorce, custody, alimony, marital regime, adoption.'],
      ['Employment Law', 'Employee–employer disputes, termination, severance and notice.'],
      ['Commercial Law', 'Companies, contracts, receivables, corporate advisory.'],
      ['Real Estate Law', 'Title cancellation, leases, urban renewal, condominium.'],
      ['Enforcement & Bankruptcy', 'Debt enforcement, annulment of objection.'],
      ['Consumer Law', 'Consumer arbitration committees and consumer courts.'],
      ['Contracts', 'Contract drafting, negotiation, risk analysis.'],
      ['Inheritance Law', 'Wills, division of estate, reduction and restitution actions.'],
      ['Data Protection', 'Controller compliance, registry, policies and notices.'],
    ],
  },

  contact: {
    title: 'Contact',
    office: 'Office',
    email: 'Email',
    phone: 'Phone',
    kep: 'Registered email (KEP)',
    notice: 'Privacy notice on the processing of personal data',
  },

  notice: {
    title: 'Privacy Notice',
    lede: 'Prepared under Article 10 of the Turkish Personal Data Protection Law No. 6698.',
    sections: [
      [
        'Data controller',
        `Attorney Selim Yalçın, Cevizli Mah. Kastamonu Sok. No:27-29 D:10, Kartal / Istanbul. Email: ${CONTACT.email}`,
      ],
      [
        'When you visit this site',
        'This site has no forms, cookies, visitor analytics or advertising tools. Your language choice is stored only in your own browser.',
        'Pages are served from the servers of Vercel Inc. (USA). When you connect, your IP address and browser details are processed automatically on those servers in order to display the page and keep it secure. The legal basis is Article 5(2)(f) of the Law.',
      ],
      [
        'When you contact the office',
        'Your name, contact details and the information you provide are processed in order to reply to your request, to assess whether the matter can be taken on and to meet legal obligations. The legal bases are Article 5(2)(c), (ç), (e) and (f) of the Law.',
        'Emails are kept in Google’s Gmail service, whose servers are outside Türkiye. Health information, identity documents and case files should not be sent by email; they should be handed over at the office.',
        'At this stage your data is not passed to anyone other than the service providers named above and legally authorised authorities.',
      ],
      [
        'Your rights',
        'Under Article 11 of the Law you may ask whether your data is processed; request information about it; learn the purpose of processing and whether the data is used accordingly; know the recipients in Türkiye or abroad; have incomplete or inaccurate data corrected; have data erased or destroyed under the conditions in the Law; have these actions notified to recipients; object to an adverse result reached solely by automated analysis; and claim compensation for damage caused by unlawful processing.',
        'You may apply in writing to the address above. Applications are concluded within thirty days at the latest.',
      ],
    ],
  },

  notFound: ['Page not found', 'The page may have been moved or removed.', 'Back to home'],
};

export const TEXTS: Record<Lang, Texts> = { tr, en };
