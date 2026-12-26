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
    cv: 'Özgeçmiş',
    mediation: 'Arabuluculuk',
    law: 'Avukatlık',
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
  registered: "İstanbul Barosu'na ve Arabulucular Siciline kayıtlıdır.",

  home: {
    location: ['Konum', 'Kartal / İstanbul'],
    first: 'Av. Selim',
    last: 'Yalçın',
    lede: "2013'ten beri avukatlık, 2023'ten beri arabuluculuk yapıyorum.",
    office: 'Büro',
    areas: 'Faaliyet alanları',
    rows: [
      ['/arabuluculuk/', 'Arabuluculuk', 'Ticari, iş, tüketici, aile, kira ve komşuluk uyuşmazlıkları.'],
      ['/avukatlik/', 'Avukatlık', 'Dava ve danışmanlık.'],
      ['/avukatlik/', 'Ticaret & İş Hukuku', 'Sözleşme yönetimi, iş uyuşmazlıkları, ticari alacak takibi.'],
      ['/avukatlik/', 'Aile Hukuku', 'Boşanma, velayet, nafaka ve mal rejimi davaları.'],
      ['/avukatlik/', 'Tüketici Uyuşmazlıkları', 'Tüketici hakem heyetleri ve tüketici mahkemeleri.'],
    ],
  },

  cv: {
    title: 'Selim Yalçın',
    subtitle: 'Avukat ve arabulucu',
    contents: 'İçindekiler',
    aboutTitle: 'Hakkımda',
    about: [
      '2012 yılında Koç Üniversitesi Hukuk Fakültesi mezunu olup 2013 yılında avukatlık ruhsatını alarak meslek hayatına başladım.',
      "İstanbul Barosu'na kayıtlı olarak avukatlık faaliyetlerimi sürdürmekteyim.",
      '2018 yılında Koç Üniversitesi Özel Hukuk Tezli Yüksek Lisans programını tamamladım.',
      'Ticaret Hukuku, Aile Hukuku, Borçlar Hukuku, İcra ve İflas Hukuku ile Ceza Hukuku alanlarında çalışmaktayım.',
      '2023 yılı itibarıyla arabuluculuk siciline kayıtlı olup arabuluculuk faaliyetleri de yürütmekteyim.',
      'İleri düzeyde İngilizce ve başlangıç seviyesinde Almanca bilmekteyim.',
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
    languages: ['İngilizce · İleri', 'Almanca · Başlangıç'],
  },

  mediation: {
    eyebrow: 'Faaliyet alanı',
    title: 'Arabuluculuk',
    lede: 'Arabulucular Siciline kayıtlı arabulucu',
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
    lede: "İstanbul Barosu'na kayıtlı avukat",
    listTitle: 'Çalışma alanları',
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
    notice: 'Kişisel verilerinizin nasıl işlendiğini aydınlatma metninde okuyabilirsiniz.',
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
        'Benimle iletişime geçtiğinizde',
        'Adınız, iletişim bilgileriniz ve ilettikleriniz; size yanıt vermek, işi üstlenip üstlenemeyeceğimi değerlendirmek ve yasal yükümlülüklerimi yerine getirmek için işlenir. Hukuki sebepler, Kanun’un 5. maddesinin ikinci fıkrasının (c), (ç), (e) ve (f) bentleridir.',
        'E-postalar Google’ın Gmail hizmetinde tutulur; bu hizmetin sunucuları yurt dışındadır. Sağlık bilgisi, kimlik belgesi veya dava evrakı gibi belgeleri e-postayla göndermeyin, büroda teslim edin.',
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
    cv: 'Profile',
    mediation: 'Mediation',
    law: 'Legal Practice',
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
    lede: 'Practising as an attorney since 2013 and as a mediator since 2023.',
    office: 'Office',
    areas: 'Areas of practice',
    rows: [
      ['/arabuluculuk/', 'Mediation', 'Commercial, employment, consumer, family, tenancy and neighbour disputes.'],
      ['/avukatlik/', 'Legal Practice', 'Litigation and advisory.'],
      ['/avukatlik/', 'Commercial & Employment', 'Contracts, employment disputes, commercial collection.'],
      ['/avukatlik/', 'Family Law', 'Divorce, custody, alimony and marital regime cases.'],
      ['/avukatlik/', 'Consumer Disputes', 'Consumer arbitration committees and consumer courts.'],
    ],
  },

  cv: {
    title: 'Selim Yalçın',
    subtitle: 'Attorney and mediator',
    contents: 'Contents',
    aboutTitle: 'About',
    about: [
      'Graduated from Koç University Law School in 2012; admitted to the bar in 2013.',
      'Registered with the Istanbul Bar Association.',
      'Completed the LL.M. in Private Law (with thesis) at Koç University in 2018.',
      'Works in Commercial, Family, Obligations, Enforcement and Bankruptcy, and Criminal Law.',
      'Registered in the Registry of Mediators since 2023.',
      'Fluent in English; basic German.',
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
    languages: ['English · Fluent', 'German · Basic'],
  },

  mediation: {
    eyebrow: 'Area of practice',
    title: 'Mediation',
    lede: 'Mediator registered in the Registry of Mediators',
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
    lede: 'Attorney registered with the Istanbul Bar Association',
    listTitle: 'Fields',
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
    notice: 'The privacy notice explains how your personal data is processed.',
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
        'When you contact me',
        'Your name, contact details and what you tell me are processed in order to reply to you, to assess whether I can take on the matter and to meet my legal obligations. The legal bases are Article 5(2)(c), (ç), (e) and (f) of the Law.',
        'Emails are kept in Google’s Gmail service, whose servers are outside Türkiye. Please do not send health information, identity documents or case files by email; hand them over at the office.',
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
