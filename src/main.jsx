import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu, X, Mail, MapPin, Phone, FlaskConical, Factory, Droplets,
  ShieldCheck, Leaf, Database, Beaker, Award, Globe2, Boxes,
  FileCheck, Sun, PackageCheck, Microscope,
  Play, Pause, Volume2, VolumeX, Maximize, Minimize, ChevronDown
} from "lucide-react";
import "./styles.css";

const logo = "/assets/logo.svg";

const visualStyles = {
  hero: ["#10314A", "#15547A", "#061827"],
  dyes: ["#22D3EE", "#2563EB", "#172554"],
  chemicals: ["#67E8F9", "#14B8A6", "#0F172A"],
  silicones: ["#C084FC", "#DB2777", "#0F172A"],
  masterbatch: ["#94A3B8", "#334155", "#020617"],
  petro: ["#7DD3FC", "#0891B2", "#0F172A"],
  about: ["#0EA5E9", "#1D4ED8", "#0F172A"],
  services: ["#6EE7B7", "#0F766E", "#0F172A"],
  management: ["#BEF264", "#059669", "#0F172A"],
  systems: ["#93C5FD", "#4F46E5", "#0F172A"],
  contact: ["#67E8F9", "#0284C7", "#0F172A"],
  news: ["#FDBA74", "#2563EB", "#0F172A"],
  logistics: ["#7DD3FC", "#1D4ED8", "#0F172A"],
};

function Motif({ type }) {
  if (type === "dyes") return <><circle cx="78" cy="72" r="34" className="soft"/><circle cx="125" cy="118" r="44" className="softer"/><path d="M55 168 C95 120 135 205 182 145" className="line"/></>;
  if (type === "chemicals" || type === "services") return <><rect x="52" y="52" width="62" height="122" rx="14" className="soft"/><rect x="130" y="88" width="86" height="86" rx="18" className="softer"/><path d="M65 112 H104 M65 142 H104 M145 122 H202" className="line"/></>;
  if (type === "silicones") return <><path d="M90 54 C44 118 68 178 122 178 C176 178 197 119 150 55 C141 83 119 91 90 54Z" className="soft"/><circle cx="166" cy="150" r="34" className="softer"/></>;
  if (type === "masterbatch") return <><rect x="70" y="64" width="46" height="46" rx="8" className="soft"/><rect x="118" y="112" width="46" height="46" rx="8" className="softer"/><rect x="166" y="64" width="46" height="46" rx="8" className="softer"/><rect x="70" y="160" width="142" height="16" rx="8" className="soft"/></>;
  if (type === "petro") return <><path d="M72 170 H196 C205 132 184 91 148 70 L134 42 L118 72 C84 94 63 132 72 170Z" className="soft"/><path d="M96 132 H174" className="line"/></>;
  if (type === "management") return <><path d="M78 160 C90 78 162 72 206 54 C196 144 132 184 78 160Z" className="soft"/><path d="M88 150 C124 126 153 98 195 60" className="line"/></>;
  if (type === "systems") return <><rect x="62" y="54" width="142" height="110" rx="18" className="softer"/><path d="M88 90 H178 M88 122 H154 M88 154 H188" className="line"/><circle cx="204" cy="160" r="28" className="soft"/></>;
  if (type === "logistics") return <><rect x="48" y="108" width="130" height="54" rx="12" className="soft"/><rect x="178" y="128" width="46" height="34" rx="8" className="softer"/><circle cx="82" cy="174" r="13" className="soft"/><circle cx="188" cy="174" r="13" className="soft"/></>;
  return <><rect x="58" y="70" width="154" height="90" rx="18" className="softer"/><path d="M86 102 H186 M86 132 H164" className="line"/></>;
}

function Visual({ type = "about", icon: Icon = Factory, label = "" }) {
  const [a, , c] = visualStyles[type] || visualStyles.about;
  return (
    <div className="visual" style={{ background: `linear-gradient(145deg, ${a} 0%, ${c} 100%)` }}>
      <div className="visualInner">
        <Icon size={40} />
        {label && <h3 className="visualLabel">{label}</h3>}
      </div>
    </div>
  );
}

const heroImages = {
  hero: "/assets/heroes/hero.jpg",
  about: "/assets/heroes/about.jpg",
  dyes: "/assets/heroes/products.jpg",
  services: "/assets/heroes/services.jpg",
  management: "/assets/heroes/management.jpg",
  systems: "/assets/heroes/systems.jpg",
  contact: "/assets/heroes/contact.jpg",
  news: "/assets/heroes/news.jpg",
};

function PictureBackground({ type = "hero" }) {
  const [a, b, c] = visualStyles[type] || visualStyles.hero;
  const src = heroImages[type] || heroImages.hero;
  return (
    <>
      <img className="pageBg heroBgImg" src={src} alt="" aria-hidden="true" />
      <div className="heroDarkOverlay" />
      <div className="heroAccentBar" />
    </>
  );
}

function VisualStack({ type, icon, label, long = false }) {
  return <div className="visualStack"><Visual type={type} icon={icon} label={label} />{long && <div className="extraVisual"><Visual type="systems" icon={FileCheck} label="Key facts" /></div>}</div>;
}

const content = {
  en: {
    switchTo: "RU", contact: "Contact", back: "Back to Home", home: "Home", menu: "Menu", more: "More", videoTitle: "Watch our story", videoSub: "A look inside Sözal Chemical — our facilities, our team, and what we stand for.",
    nav: [["About us", "about"], ["Products", "products"], ["Services", "services"], ["Product Management", "management"], ["Management Systems", "systems"], ["Contact", "contact"]],
    heroTitle: "Innovative approach, flawless results.",
    heroText: "Sözal Chemical develops textile dyes, textile chemicals, silicones, MasterBatch, petrochemical products, and water chemicals with a focus on R&D, quality systems, and sustainable production.",
    stats: [["2007", "Founded in Bursa"], ["35,000 m²", "MasterBatch factory, Karacabey"], ["2017", "R&D center established"], ["5", "Main product groups"]],
    sections: { productsTitle: "Industrial product categories", productsText: "Sözal serves textile dyes, textile chemicals, silicones, MasterBatch, petrochemical products, and water chemicals through an integrated industrial chemistry portfolio.", aboutTitle: "A growing industrial chemistry company founded in Bursa.", aboutText: "Sözal Chemical Industry and Trade Inc. was founded by Eren Sözal in 2007 in Bursa. It began as a textile chemicals and dyes sales office, then expanded into warehousing, laboratories, production, MasterBatch, R&D, solar energy investments, SAP digital transformation, and bonded warehouse operations.", rdTitle: "R&D and technical capability", rdText: "The R&D center develops innovative products through internal projects, TÜBİTAK projects, university collaborations, fairs, congresses, laboratory work, and product development systems.", sustainabilityTitle: "Sustainability and systems", sustainabilityText: "Sözal emphasizes efficient resource use, reduced environmental impact, water recovery, solar energy, zero waste, recycling, and ISO-based management systems.", newsTitle: "Company developments" },
    cards: [["Textile Dyes", "Disperse, reactive, acid-metal, wool reactive, and reactive printing dye categories for textile coloration.", "dyes", FlaskConical], ["Textile Chemicals", "Pretreatment, finishing, sizing, printing, and dyeing auxiliaries for textile production processes.", "chemicals", Beaker], ["Silicones", "Solutions connected to softness, finishing performance, stability, and technical textile applications.", "silicones", Droplets], ["MasterBatch", "Color and additive support for plastic and industrial applications through the Karacabey investment.", "masterbatch", Boxes], ["Petrochemicals and Water Chemicals", "Fuel and oil additives, catalysts, corrosion protection, water treatment, adsorbents, and filtration chemicals.", "petro", Factory]],
    news: [["ITMA 2023 fair participation", "The company presents itself at international textile and technology fairs, including ITMA, to strengthen sector visibility, meet customers, and follow global production trends.", "news", Award], ["Green Energy Project", "Sözal states that solar power systems were installed at the central Kestel and Karacabey facilities as part of its sustainability direction.", "management", Sun], ["Top 500 Companies in Anatolia", "The company reports recognition among Anatolia’s largest 500 companies, reflecting industrial growth, production capacity, and broader market presence.", "about", Factory], ["Responsibility, perseverance, and the ability to dream", "The company’s people-focused story connects business growth with responsibility, long-term effort, and the culture behind Sözal’s development.", "systems", Globe2]],
    pages: {}
  },
  ru: {
    switchTo: "EN", contact: "Контакты", back: "На главную", home: "Главная", menu: "Меню", more: "Еще", videoTitle: "Смотреть нашу историю", videoSub: "Взгляд изнутри Sözal Chemical — наши объекты, наша команда и наши ценности.",
    nav: [["О нас", "about"], ["Продукция", "products"], ["Услуги", "services"], ["Управление продукцией", "management"], ["Системы управления", "systems"], ["Контакты", "contact"]],
    heroTitle: "Инновационный подход, безупречный результат.",
    heroText: "Sözal Chemical разрабатывает текстильные красители, текстильную химию, силиконы, MasterBatch, нефтехимические продукты и водную химию с акцентом на R&D, системы качества и устойчивое производство.",
    stats: [["2007", "Основана в Бурсе"], ["35 000 м²", "Завод MasterBatch в Караджабее"], ["2017", "Основан центр R&D"], ["5", "Основных групп продукции"]],
    sections: { productsTitle: "Категории промышленной продукции", productsText: "Sözal работает с текстильными красителями, текстильной химией, силиконами, MasterBatch, нефтехимическими продуктами и водной химией в рамках единого промышленного портфеля.", aboutTitle: "Развивающаяся компания промышленной химии, основанная в Бурсе.", aboutText: "Sözal Chemical Industry and Trade Inc. была основана Эреном Сёзалом в 2007 году в Бурсе. Компания начинала как офис продаж текстильной химии и красителей, а затем расширилась в складские, лабораторные, производственные, MasterBatch, R&D, солнечные энергетические и цифровые направления.", rdTitle: "R&D и технический потенциал", rdText: "Центр R&D развивает инновационные продукты через внутренние проекты, проекты TÜBİTAK, сотрудничество с университетами, выставки, конгрессы, лабораторную работу и разработку продукции.", sustainabilityTitle: "Устойчивость и системы", sustainabilityText: "Sözal уделяет внимание эффективному использованию ресурсов, снижению воздействия на окружающую среду, восстановлению воды, солнечной энергии, Zero Waste, переработке и системам управления на базе ISO.", newsTitle: "События компании" },
    cards: [["Текстильные красители", "Дисперсные, реактивные, кислотно-металлические, шерстяные реактивные и печатные реактивные красители.", "dyes", FlaskConical], ["Текстильная химия", "Средства предварительной обработки, отделки, шлихтования, печати и вспомогательные вещества для окрашивания.", "chemicals", Beaker], ["Силиконы", "Решения для мягкости, качества финишной отделки, стабильности и технического текстиля.", "silicones", Droplets], ["MasterBatch", "Цветовые и добавочные решения для пластиковых и промышленных применений на базе инвестиций в Караджабее.", "masterbatch", Boxes], ["Нефтехимия и водная химия", "Присадки, катализаторы, защита от коррозии, водоподготовка, адсорбенты и фильтрационные химикаты.", "petro", Factory]],
    news: [["Участие в ITMA 2023", "Компания участвует в международных текстильных и технологических выставках, включая ITMA, чтобы повышать видимость в секторе, встречаться с клиентами и следить за мировыми производственными тенденциями.", "news", Award], ["Проект зеленой энергии", "Sözal указывает, что на центральных объектах Кестель и Караджабей были установлены солнечные электростанции как часть устойчивого развития.", "management", Sun], ["Топ-500 компаний Анатолии", "Компания сообщает о признании среди 500 крупнейших компаний Анатолии, что отражает промышленный рост, производственные мощности и более широкое присутствие на рынке.", "about", Factory], ["Ответственность, настойчивость и умение мечтать", "История компании, ориентированная на людей, связывает рост бизнеса с ответственностью, долгосрочным трудом и культурой развития Sözal.", "systems", Globe2]],
    pages: {}
  }
};

const pagesEn = {
  about: { title: "About us", type: "about", icon: Factory, intro: "Sözal Chemical combines company history, industrial growth, values, quality policy, occupational safety, and ethical principles into one corporate profile.", blocks: [["Company profile", "Sözal Chemical Industry and Trade Inc. is a Bursa-based industrial chemistry company serving customers across Turkey. The company provides textile chemicals, dyestuffs, MasterBatch, silicones, petrochemical products, and water chemicals. Its development is connected to product diversity, technical capability, stakeholder growth, and partnership with Colourtex in textile dyes.", "about", Factory], ["History", "Sözal Chemical was founded in Bursa in 2007 as a textile chemicals and dyes sales office. In 2009, it established a 3,000 m² warehouse and laboratory in Kestel Organized Industrial Zone and began operating across several Turkish regions. In 2013, the company moved to a larger facility with 8,500 m² indoor and 3,000 m² outdoor space. In 2014, it began partnering with Colourtex. In 2016, it invested in MasterBatch production in Karacabey, and in 2017 active production began at a factory built on 35,000 m². Later milestones include the R&D center, sizing chemicals production, 15,000 tons/year capacity and 15% market share reported in 2019, the 66,400 tons/year FAREL POMINI machine in 2020, Uzbekistan office and warehouse in 2021, pure silicone oil investment in 2022, solar power systems in 2023, SAP transition in 2024, and bonded warehouse operations in 2025.", "logistics", Database], ["Mission and vision", "Sözal’s vision is to become a global brand that guides the sector through a customer-focused approach, technology, and innovative solutions. Its mission emphasizes better price-performance value, long-term trust-based relationships, innovation, solution orientation, respect for people, and respect for nature.", "management", Globe2], ["Quality, safety, and ethics", "The company emphasizes customer satisfaction, continuous improvement, employee participation, supplier cooperation, legal compliance, occupational health and safety, responsible conduct, fair competition, and ethical business practices.", "systems", ShieldCheck]] },
  products: { title: "Products", type: "dyes", icon: FlaskConical, intro: "The product page brings all product groups together instead of separating them into thin pages.", blocks: [["Textile Dyes", "Sözal lists textile dye categories including disperse dyes, reactive dyes, acid-metal dyes, wool reactive dyes, and reactive printing dyes. These dyes support textile coloration for different fiber types and production requirements.", "dyes", FlaskConical], ["Textile Chemicals", "Sözal lists pretreatment chemicals, finishing chemicals, sizing chemicals, printing chemicals, and dyeing auxiliaries. These products support preparation, processing, printing, dyeing, finishing, and fabric performance.", "chemicals", Beaker], ["Silicones", "Silicone products support softness, finishing performance, stability, and technical textile applications. This group is connected to textile hand feel, durability, and finishing quality.", "silicones", Droplets], ["MasterBatch", "Sözal began its MasterBatch investment in Bursa Karacabey in 2016, and active production began in 2017 at the factory built on 35,000 m². MasterBatch solutions provide color and additive support for plastic and industrial applications.", "masterbatch", Boxes], ["Petrochemicals and Water Chemicals", "Sözal lists fuel and oil additives, catalysts and chemical reaction agents, protective and corrosion-preventive chemicals, water treatment and conditioning chemicals, adsorbents, filtration chemicals, and other auxiliaries.", "petro", Factory], ] },
  services: { title: "Services", type: "services", icon: Beaker, intro: "The services page combines laboratory, R&D, and customer support capabilities into one clearer service overview.", blocks: [["Textile Laboratories", "Textile laboratories support testing, analysis, product development, and customer-specific technical solutions. This helps customers evaluate product behavior and solve production problems more quickly.", "chemicals", Microscope], ["MasterBatch R&D", "MasterBatch R&D focuses on color development, additive performance, and plastic application requirements. The goal is to support product consistency and customer-specific material needs.", "masterbatch", Boxes], ["R&D Center", "The R&D center focuses on innovative products and projects for the textile sector. It works with universities and research companies, develops TÜBİTAK and internal projects, attends domestic and international fairs and congresses, and uses laboratory systems to improve product quality and provide fast customer solutions.", "services", FlaskConical]] },
  management: { title: "Product Management", type: "management", icon: Leaf, intro: "This page combines product-management standards and chemical-compliance topics in one place.", blocks: [["ZDHC", "Sözal states that ZDHC, Zero Discharge of Hazardous Chemicals, supports sustainable transformation in textile-sector chemical management and environmentally friendly production processes.", "management", Leaf], ["GOTS", "Sözal states that the Global Organic Textile Standard supports organic textile production and environmentally and socially sustainable management.", "management", Globe2], ["KKDIK", "Sözal states that it operates in line with Turkey’s KKDIK chemical regulation, which concerns safe production, import, use, and marketing of chemical substances, and that product pre-registrations have been completed.", "systems", FileCheck], ["OEKO-TEX ECO PASSPORT", "Sözal states that OEKO-TEX ECO PASSPORT supports chemical product safety, environmentally friendly production, sustainability, and sensitivity to human health.", "chemicals", ShieldCheck]] },
  systems: { title: "Management Systems", type: "systems", icon: ShieldCheck, intro: "This page combines the company’s management systems, certification structure, and operational control standards.", blocks: [["ISO 9001", "ISO 9001 supports quality management, customer satisfaction, process control, and continuous improvement.", "systems", Award], ["ISO 14001", "ISO 14001 supports environmental performance, resource efficiency, pollution prevention, waste reduction, and legal compliance.", "management", Leaf], ["ISO 27001", "ISO 27001 supports information security, risk management, confidentiality, integrity, accessibility, and legal compliance.", "systems", Database], ["ISO 45001", "ISO 45001 supports occupational health and safety, risk identification, injury prevention, employee participation, training, and continuous improvement.", "systems", ShieldCheck], ["Authorized Economic Operator", "The Authorized Economic Operator Certificate supports secure, reliable customs and trade operations.", "logistics", PackageCheck]] },
  contact: { title: "Contact", type: "contact", icon: Mail, intro: "Get in touch with Sözal Chemical.", blocks: [["Address", "KOSAB Güvenli Sokak No: 7 Kestel Bursa, Türkiye.", "contact", MapPin], ["Phone", "+90 (224) 331 51 53 - 54 - 55", "contact", Phone], ["Email", "info@sozal.com.tr", "contact", Mail]], reps: { title: "Official Representatives in Turkmenistan", blocks: [["Work Phone", "+993 64614626", "contact", Phone], ["Office Phone", "+993 12414011", "contact", Phone], ["Email", "hjdowa@gmail.com", "contact", Mail], ["Address", "A.Nyyazov, 149, Aşgabat şäher, Türkmenistan", "contact", MapPin]] } },
  news: { title: "Company developments", type: "news", icon: Award, intro: "Company updates, fair participation, sustainability announcements, and recognition stories.", blocks: [["ITMA 2023", "The company shared its participation in the ITMA 8-14 June 2023 fair. It also lists several other fair-related updates, including Plast Eurasia İstanbul, Interdye & Textile Printing Eurasia, K 2022, Ruplastica 2023, Plastex Uzbekistan, and Dye+Chem Bangladesh.", "news", Award], ["Green Energy Project", "Sözal states that solar power systems were installed at the central Kestel and Karacabey facilities as part of its sustainability direction.", "management", Sun], ["Top 500 Companies in Anatolia", "This announcement presents recognition among Anatolia’s largest 500 companies and supports the company’s positioning as a growing industrial producer.", "about", Factory]] }
};

const pagesRu = {
  about: { title: "О нас", type: "about", icon: Factory, intro: "Страница объединяет историю компании, промышленный рост, ценности, качество, безопасность труда и этические принципы.", blocks: [["О компании", "Sözal Chemical Industry and Trade Inc. — компания промышленной химии, базирующаяся в Бурсе и обслуживающая клиентов по всей Турции. Компания предлагает текстильную химию, красители, MasterBatch, силиконы, нефтехимические продукты и водную химию. Развитие компании связано с разнообразием продукции, техническими компетенциями, расширением сети стейкхолдеров и партнерством с Colourtex в сфере текстильных красителей.", "about", Factory], ["История", "Sözal Chemical была основана в 2007 году в Бурсе как офис продаж текстильной химии и красителей. В 2009 году компания создала склад и лабораторию площадью 3 000 м² в Кестеле и начала работать в нескольких регионах Турции. В 2013 году она переехала на объект с 8 500 м² закрытой и 3 000 м² открытой площади. В 2014 году началось партнерство с Colourtex. В 2016 году компания инвестировала в производство MasterBatch в Караджабее, а в 2017 году началось активное производство на фабрике площадью 35 000 м². Позднее были созданы центр R&D, производство шлихтовальных химикатов, заявлены мощность 15 000 тонн в год и 15% доли рынка в 2019 году, введена машина FAREL POMINI мощностью 66 400 тонн в год в 2020 году, открыт офис и склад в Узбекистане в 2021 году, реализована инвестиция в чистое силиконовое масло в 2022 году, установлены солнечные электростанции в 2023 году, завершен переход на SAP в 2024 году и создана структура таможенного склада в 2025 году.", "logistics", Database], ["Миссия и видение", "Видение Sözal — стать глобальным брендом, который направляет сектор через клиентоориентированный подход, технологии и инновационные решения. Миссия компании включает лучшее соотношение цены и качества, долгосрочные отношения на основе доверия, инновации, ориентацию на решения, уважение к человеку и природе.", "management", Globe2], ["Качество, безопасность и этика", "Компания подчеркивает удовлетворенность клиентов, постоянное улучшение, участие сотрудников, сотрудничество с поставщиками, соблюдение законов, охрану труда, ответственное поведение, честную конкуренцию и этические деловые практики.", "systems", ShieldCheck]] },
  products: { title: "Продукция", type: "dyes", icon: FlaskConical, intro: "Страница объединяет все группы продукции в одном понятном разделе.", blocks: [["Текстильные красители", "Sözal указывает дисперсные, реактивные, кислотно-металлические, шерстяные реактивные и печатные реактивные красители. Эти красители поддерживают окрашивание текстиля для разных типов волокон и производственных требований.", "dyes", FlaskConical], ["Текстильная химия", "Sözal указывает химикаты предварительной обработки, аппретирующие химикаты, шлихтовальные химикаты, печатные химикаты и вспомогательные вещества для окрашивания. Эти продукты поддерживают подготовку, обработку, печать, окрашивание, отделку и эксплуатационные характеристики ткани.", "chemicals", Beaker], ["Силиконы", "Силиконовые продукты поддерживают мягкость, качество финишной отделки, стабильность и технические текстильные применения. Эта группа связана с тактильными свойствами, долговечностью и качеством отделки текстиля.", "silicones", Droplets], ["MasterBatch", "Sözal начала инвестиции в MasterBatch в Бурсе, Караджабей, в 2016 году, а активное производство на фабрике площадью 35 000 м² началось в 2017 году. Решения MasterBatch обеспечивают цветовую и добавочную поддержку для пластиковых и промышленных применений.", "masterbatch", Boxes], ["Нефтехимия и водная химия", "Sözal указывает присадки к топливу и маслам, катализаторы и реагенты химических реакций, защитные и антикоррозионные химикаты, химикаты для очистки и кондиционирования воды, адсорбенты, фильтрационные химикаты и другие вспомогательные вещества.", "petro", Factory], ] },
  services: { title: "Услуги", type: "services", icon: Beaker, intro: "Страница объединяет лаборатории, R&D и техническую поддержку.", blocks: [["Текстильные лаборатории", "Текстильные лаборатории поддерживают тестирование, анализ, разработку продукции и технические решения под потребности клиентов. Это помогает клиентам быстрее оценивать поведение продукта и решать производственные проблемы.", "chemicals", Microscope], ["R&D MasterBatch", "R&D MasterBatch фокусируется на разработке цвета, характеристиках добавок и требованиях пластиковых применений. Цель — поддерживать стабильность продукта и индивидуальные потребности клиентов в материалах.", "masterbatch", Boxes], ["Центр R&D", "Центр R&D занимается инновационными продуктами и проектами для текстильного сектора. Он работает с университетами и исследовательскими компаниями, развивает проекты TÜBİTAK и внутренние проекты, участвует в местных и международных выставках и конгрессах и использует лабораторные системы для повышения качества продукции и быстрых решений для клиентов.", "services", FlaskConical]] },
  management: { title: "Управление продукцией", type: "management", icon: Leaf, intro: "Страница объединяет стандарты управления продукцией и химического соответствия.", blocks: [["ZDHC", "Sözal заявляет, что ZDHC, Zero Discharge of Hazardous Chemicals, поддерживает устойчивую трансформацию в управлении химикатами в текстильном секторе и экологически дружественные производственные процессы.", "management", Leaf], ["GOTS", "Sözal заявляет, что Global Organic Textile Standard поддерживает органическое текстильное производство и экологически и социально устойчивое управление.", "management", Globe2], ["KKDIK", "Sözal заявляет, что действует в соответствии с турецким регламентом KKDIK, который касается безопасного производства, импорта, использования и продажи химических веществ, и что предварительная регистрация продукции завершена.", "systems", FileCheck], ["OEKO-TEX ECO PASSPORT", "Sözal заявляет, что OEKO-TEX ECO PASSPORT поддерживает безопасность химической продукции, экологичное производство, устойчивость и внимание к здоровью человека.", "chemicals", ShieldCheck]] },
  systems: { title: "Системы управления", type: "systems", icon: ShieldCheck, intro: "Страница объединяет сертификации и операционные стандарты компании.", blocks: [["ISO 9001", "ISO 9001 поддерживает управление качеством, удовлетворенность клиентов, контроль процессов и постоянное улучшение.", "systems", Award], ["ISO 14001", "ISO 14001 поддерживает экологическую эффективность, рациональное использование ресурсов, предотвращение загрязнения, сокращение отходов и соблюдение законодательства.", "management", Leaf], ["ISO 27001", "ISO 27001 поддерживает информационную безопасность, управление рисками, конфиденциальность, целостность, доступность и соблюдение законодательства.", "systems", Database], ["ISO 45001", "ISO 45001 поддерживает охрану труда, выявление рисков, предотвращение травм, участие сотрудников, обучение и постоянное улучшение.", "systems", ShieldCheck], ["Уполномоченный экономический оператор", "Сертификат уполномоченного экономического оператора поддерживает безопасные и надежные таможенные и торговые операции.", "logistics", PackageCheck]] },
  contact: { title: "Контакты", type: "contact", icon: Mail, intro: "Свяжитесь с Sözal Chemical.", blocks: [["Адрес", "KOSAB Güvenli Sokak No: 7 Kestel Bursa, Türkiye.", "contact", MapPin], ["Телефон", "+90 (224) 331 51 53 - 54 - 55", "contact", Phone], ["Email", "info@sozal.com.tr", "contact", Mail]], reps: { title: "Официальные представители в Туркменистане", blocks: [["Рабочий телефон", "+993 64614626", "contact", Phone], ["Офисный телефон", "+993 12414011", "contact", Phone], ["Email", "hjdowa@gmail.com", "contact", Mail], ["Адрес", "A.Nyyazov, 149, Aşgabat şäher, Türkmenistan", "contact", MapPin]] } },
  news: { title: "События компании", type: "news", icon: Award, intro: "Новости компании, участие в выставках, устойчивость и достижения.", blocks: [["ITMA 2023", "Компания сообщила об участии в выставке ITMA 8-14 июня 2023 года. На сайте также указаны другие выставочные новости, включая Plast Eurasia İstanbul, Interdye & Textile Printing Eurasia, K 2022, Ruplastica 2023, Plastex Uzbekistan и Dye+Chem Bangladesh.", "news", Award], ["Проект зеленой энергии", "Sözal указывает, что на центральных объектах Кестель и Караджабей были установлены солнечные электростанции как часть устойчивого развития.", "management", Sun], ["Топ-500 компаний Анатолии", "Это объявление представляет признание среди 500 крупнейших компаний Анатолии и поддерживает позиционирование компании как растущего промышленного производителя.", "about", Factory]] }
};
content.en.pages = pagesEn;
content.ru.pages = pagesRu;

function Header({ t, lang, setLang, setPage, page }) {
  const [open, setOpen] = useState(false);
  const go = (key) => { setPage(key); setOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return <header className="header"><div className="headerInner"><button onClick={() => go("home")} className="logoBtn"><img src={logo} alt="Sözal logo" /></button><nav className="desktopNav">{t.nav.map(([label, key]) => <button key={key} onClick={() => go(key)} className={page === key ? "navActive" : ""}>{label}</button>)}</nav><div className="headerActions"><button onClick={() => setLang(lang === "en" ? "ru" : "en")} className="langBtn">{t.switchTo}</button><button onClick={() => setOpen(!open)} className="menuBtn">{open ? <X size={20} /> : <Menu size={20} />}</button></div></div>{open && <div className="mobileNav">{t.nav.map(([label, key]) => <button key={key} onClick={() => go(key)} className={page === key ? "navActive" : ""}>{label}</button>)}</div>}</header>;
}

function InfoCard({ title, text, type, icon: Icon }) {
  return <article className="infoCard"><Visual type={type} icon={Icon} label={title} /><div className="infoBody"><p>{text}</p></div></article>;
}

function VideoSection({ t }) {
  const videoRef = useRef(null);
  const wrapRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);

  const fmt = (s) => {
    if (!s || isNaN(s)) return "0:00";
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const el = wrapRef.current;
    if (!document.fullscreenElement) { el.requestFullscreen(); setFullscreen(true); }
    else { document.exitFullscreen(); setFullscreen(false); }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setCurrentTime(v.currentTime);
    setProgress((v.currentTime / v.duration) * 100);
  };

  const handleSeek = (e) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const val = Number(e.target.value);
    v.currentTime = (val / 100) * v.duration;
    setProgress(val);
  };

  return (
    <section className="videoSection">
      <div className="container">
        <div className="videoHeader">
          <h2>{t.videoTitle}</h2>
          <p className="lead">{t.videoSub}</p>
        </div>
        <div className="videoWrap" ref={wrapRef}>
          <video
            ref={videoRef}
            className="videoEl"
            src="/assets/video.mp4"
            muted
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
            onEnded={() => setPlaying(false)}
            onError={() => setVideoError(true)}
          />
          {videoError && (
            <div className="videoPlaceholder">
              <Play size={44} />
              <p>{t.videoSub}</p>
              <span>Video coming soon</span>
            </div>
          )}
          {!videoError && !playing && (
            <button className="videoPlayOverlay" onClick={togglePlay} aria-label="Play">
              <span className="videoPlayCircle"><Play size={36} /></span>
            </button>
          )}
          {!videoError && <div className="videoControls">
            <button onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <span className="videoTime">{fmt(currentTime)} / {fmt(duration)}</span>
            <input
              type="range" min="0" max="100" step="0.1"
              value={progress}
              onChange={handleSeek}
              className="videoSeek"
              style={{ background: `linear-gradient(to right,#00A9E8 ${progress}%,rgba(255,255,255,.25) ${progress}%)` }}
            />
            <button onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <button onClick={toggleFullscreen} aria-label="Fullscreen">
              {fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
          </div>}
        </div>
      </div>
    </section>
  );
}

function Home({ t }) {
  return <><section className="hero"><PictureBackground type="hero" /><div className="heroContent"><p>Sözal Kimya</p><h1>{t.heroTitle}</h1><span>{t.heroText}</span></div><div className="heroScroll"><ChevronDown size={26} /></div></section><VideoSection t={t} /><section className="stats"><div>{t.stats.map(([number, label]) => <article key={label}><strong>{number}</strong><span>{label}</span></article>)}</div></section><section className="section light"><div className="container"><h2>{t.sections.productsTitle}</h2><p className="lead">{t.sections.productsText}</p><div className="productGrid">{t.cards.map(([title, text, type, Icon]) => <InfoCard key={title} title={title} text={text} type={type} icon={Icon} />)}</div></div></section><section className="section"><div className="container narrow"><h2>{t.sections.aboutTitle}</h2><p className="lead">{t.sections.aboutText}</p></div></section><section className="blueBand"><div><FlaskConical size={36} className="blueBandIcon" /><h2>{t.sections.rdTitle}</h2><p>{t.sections.rdText}</p></div><div className="blueBandDivider" /><div><Leaf size={36} className="blueBandIcon" /><h2>{t.sections.sustainabilityTitle}</h2><p>{t.sections.sustainabilityText}</p></div></section><section className="section"><div className="container"><h2>{t.sections.newsTitle}</h2><div className="newsGrid">{t.news.map(([title, text, type, Icon]) => <InfoCard key={title} title={title} text={text} type={type} icon={Icon} />)}</div></div></section></>;
}

function Page({ t, page, setPage }) {
  const data = t.pages[page] || t.pages.contact;
  return <main><section className="pageHero"><PictureBackground type={data.type} /><div className="pageHeroContent"><nav className="heroBreadcrumb"><button onClick={() => setPage("home")}>{t.home}</button></nav><h1>{data.title}</h1><span>{data.intro}</span></div></section>{page === "contact" ? <section className="contactBlocks"><div className="contactGrid">{data.blocks.map(([heading, text, , Icon]) => <div key={heading} className="contactCard"><div className="contactCardIcon"><Icon size={26} /></div><h3>{heading}</h3><p>{text}</p></div>)}</div>{data.reps && <><h3 className="contactRepTitle">{data.reps.title}</h3><div className="contactGrid">{data.reps.blocks.map(([heading, text, , Icon]) => <div key={heading} className="contactCard"><div className="contactCardIcon"><Icon size={26} /></div><h3>{heading}</h3><p>{text}</p></div>)}</div></>}</section> : <section className="pageBlocks">{data.blocks.map(([heading, text, type, Icon], index) => <article key={heading} className={`pageBlock ${index % 2 ? "reverse" : ""}`}><VisualStack type={type} icon={Icon} label={heading} long={text.length > 520} /><div><h2>{heading}</h2><p>{text}</p></div></article>)}</section>}</main>;
}

function Footer({ t, setPage }) {
  return <footer><div className="footerGrid"><div><img src={logo} alt="Sözal logo"/><p>© 2025 Sözal Chemical Industry and Trade Inc.</p></div><div><h3>{t.menu}</h3>{t.nav.slice(0,3).map(([label,key])=><button key={key} onClick={()=>setPage(key)}>{label}</button>)}</div><div><h3>{t.more}</h3>{t.nav.slice(3).map(([label,key])=><button key={key} onClick={()=>setPage(key)}>{label}</button>)}</div><div><h3>{t.contact}</h3><p><MapPin size={18}/>KOSAB Güvenli Sokak No: 7 Kestel Bursa, Türkiye</p><p><Phone size={18}/>+90 (224) 331 51 53 - 54 - 55</p><p><Mail size={18}/>info@sozal.com.tr</p></div></div></footer>;
}

function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const t = content[lang];
  return <div><Header t={t} lang={lang} setLang={setLang} setPage={setPage} page={page} />{page === "home" ? <Home t={t} /> : <Page t={t} page={page} setPage={setPage} />}<Footer t={t} setPage={setPage} /></div>;
}

createRoot(document.getElementById("root")).render(<App />);
