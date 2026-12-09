// ============================================================
//  TRANSLATIONS — English, Arabic, German and French.
//
//  ui:      the fixed words of the site (menus, buttons, form labels, page titles).
//  content: translations of the text in data.js. Lists are matched by position:
//           the 2nd entry here translates the 2nd entry in data.js, so keep the order the same.
//           Anything left out falls back to the English text in data.js.
//  {brand} and {name} are replaced with the brand and person name from data.js.
// ============================================================
window.I18N = {
  languages: [
    { code: "en", label: "English", short: "EN", dir: "ltr" },
    { code: "ar", label: "العربية", short: "ع", dir: "rtl" },
    { code: "de", label: "Deutsch", short: "DE", dir: "ltr" },
    { code: "fr", label: "Français", short: "FR", dir: "ltr" }
  ],

  ui: {
    // -------------------------------------------------------- English
    en: {
      menuAria: "{brand} site pages",
      dockAria: "Quick navigation",
      themeAria: "Dark mode",
      langAria: "Choose language",
      pages: {
        home: { label: "Home", text: "" },
        consult: { label: "Consult & Projects", text: "Consultation, short-term and long-term project support." },
        profile: { label: "Profile", text: "Who {name} is and what drives the work." },
        expertise: { label: "Expertise", text: "Power electronics, storage, testing and more." },
        experience: { label: "Experience", text: "KEMA Labs, ENERCON, TU/e, ABB and more." },
        research: { label: "Research", text: "Battery systems, state estimation and R&D collaboration." },
        education: { label: "Education", text: "Five universities, six languages." },
        contact: { label: "Contact", text: "Email, LinkedIn and ResearchGate." }
      },
      exploreKicker: "Explore {brand}",
      exploreTitle: "Choose where to go.",
      consultKicker: "{brand} · Consult & project support",
      consultCardTitle: "How I can help",
      profileKicker: "About {name}",
      profileTitle: "Engineering the energy transition.",
      expertiseKicker: "{brand} · Expertise",
      expertiseTitle: "What {brand} works on.",
      experienceKicker: "{brand} · Experience",
      experienceTitle: "Where Essam has worked.",
      researchKicker: "{brand} · Research",
      researchTitle: "Selected projects.",
      educationKicker: "{brand} · Education",
      educationTitle: "Five universities. Six languages.",
      languagesTitle: "Languages",
      certsTitle: "Certifications",
      contactKicker: "Contact {brand}",
      contactTitle: "Let's build what's next in energy.",
      contactText: "Open to consulting, short-term and long-term project support, engineering roles and collaborations in power electronics, energy storage and renewable energy.",
      foundedBy: "Founded by {name}",
      portraitAlt: "Portrait of {name}",
      btnConsult: "Request a consultation",
      btnProject: "Discuss a project",
      btnMore: "Discover more",
      btnCv: "Download CV",
      btnEmail: "Email {brand}",
      backHome: "Back to home",
      engage: {
        title: "Ways to work together",
        consultIntro: "Not only consultation: {brand} can also support your project for a few weeks or for the long run.",
        expertiseIntro: "Bring this expertise into your team for a single question, a short project or a long-term engagement.",
        researchIntro: "Research and development collaboration: {brand} can join R&D projects for a short sprint or for the long run.",
        choose: "Choose this option",
        start: "Start a request"
      },
      form: {
        contactingAs: "I am contacting as",
        company: "Company",
        private: "Private person",
        fullName: "Full name *",
        companyName: "Company name *",
        email: "Email *",
        phone: "Phone number *",
        support: "Type of support",
        topic: "Topic",
        message: "Describe your issue, idea or project *",
        messagePh: "What is the equipment or system, what is happening, and what would you like to achieve? For project support, add the expected start date and duration.",
        send: "Send request",
        sending: "Sending…",
        note: "Your details are only used to reply to your request.",
        sentTitle: "✓ Your request has already been sent.",
        sentText: "{brand} will reply to you by email. You can send a new request after 24 hours."
      }
    },

    // -------------------------------------------------------- Arabic
    ar: {
      menuAria: "صفحات موقع {brand}",
      dockAria: "تنقّل سريع",
      themeAria: "الوضع الداكن",
      langAria: "اختر اللغة",
      pages: {
        home: { label: "الرئيسية", text: "" },
        consult: { label: "الاستشارات والمشاريع", text: "استشارات، ودعم المشاريع قصيرة وطويلة المدى." },
        profile: { label: "نبذة", text: "من هو {name} وما الذي يحرّك عمله." },
        expertise: { label: "الخبرات", text: "إلكترونيات القدرة، تخزين الطاقة، الاختبارات والمزيد." },
        experience: { label: "المسيرة المهنية", text: "KEMA Labs وENERCON وجامعة آيندهوفن وABB وغيرها." },
        research: { label: "الأبحاث", text: "أنظمة البطاريات، تقدير الحالة، والتعاون في البحث والتطوير." },
        education: { label: "التعليم", text: "خمس جامعات، ست لغات." },
        contact: { label: "تواصل", text: "البريد الإلكتروني وLinkedIn وResearchGate." }
      },
      exploreKicker: "اكتشف {brand}",
      exploreTitle: "اختر وجهتك.",
      consultKicker: "{brand} · الاستشارات ودعم المشاريع",
      consultCardTitle: "كيف يمكنني المساعدة",
      profileKicker: "عن {name}",
      profileTitle: "هندسة التحوّل في قطاع الطاقة.",
      expertiseKicker: "{brand} · الخبرات",
      expertiseTitle: "مجالات عمل {brand}.",
      experienceKicker: "{brand} · المسيرة المهنية",
      experienceTitle: "أين عمل عصام.",
      researchKicker: "{brand} · الأبحاث",
      researchTitle: "مشاريع مختارة.",
      educationKicker: "{brand} · التعليم",
      educationTitle: "خمس جامعات. ست لغات.",
      languagesTitle: "اللغات",
      certsTitle: "الشهادات",
      contactKicker: "تواصل مع {brand}",
      contactTitle: "لنبنِ معًا مستقبل الطاقة.",
      contactText: "متاح للاستشارات، ودعم المشاريع قصيرة وطويلة المدى، والوظائف الهندسية، والتعاون في مجالات إلكترونيات القدرة وتخزين الطاقة والطاقة المتجددة.",
      foundedBy: "المؤسس: {name}",
      portraitAlt: "صورة {name}",
      btnConsult: "اطلب استشارة",
      btnProject: "ناقش مشروعك",
      btnMore: "اعرف المزيد",
      btnCv: "تحميل السيرة الذاتية",
      btnEmail: "راسل {brand}",
      backHome: "العودة إلى الرئيسية",
      engage: {
        title: "طرق التعاون",
        consultIntro: "لا تقتصر الخدمة على الاستشارة: يمكن لـ{brand} أيضًا دعم مشروعك لبضعة أسابيع أو على المدى الطويل.",
        expertiseIntro: "استفد من هذه الخبرات في فريقك، لسؤال واحد أو لمشروع قصير أو لتعاون طويل المدى.",
        researchIntro: "تعاون في البحث والتطوير: يمكن لـ{brand} الانضمام إلى مشاريع البحث والتطوير لفترة قصيرة أو على المدى الطويل.",
        choose: "اختر هذا الخيار",
        start: "ابدأ طلبًا"
      },
      form: {
        contactingAs: "أتواصل بصفتي",
        company: "شركة",
        private: "فرد",
        fullName: "الاسم الكامل *",
        companyName: "اسم الشركة *",
        email: "البريد الإلكتروني *",
        phone: "رقم الهاتف *",
        support: "نوع الدعم",
        topic: "الموضوع",
        message: "صف مشكلتك أو فكرتك أو مشروعك *",
        messagePh: "ما المعدات أو النظام، وما الذي يحدث، وما الذي تريد تحقيقه؟ لطلبات دعم المشاريع، أضف تاريخ البدء المتوقع والمدة.",
        send: "أرسل الطلب",
        sending: "جارٍ الإرسال…",
        note: "تُستخدم بياناتك فقط للرد على طلبك.",
        sentTitle: "✓ تم إرسال طلبك بالفعل.",
        sentText: "سيرد عليك فريق {brand} عبر البريد الإلكتروني. يمكنك إرسال طلب جديد بعد 24 ساعة."
      }
    },

    // -------------------------------------------------------- German
    de: {
      menuAria: "Seiten von {brand}",
      dockAria: "Schnellnavigation",
      themeAria: "Dunkelmodus",
      langAria: "Sprache wählen",
      pages: {
        home: { label: "Start", text: "" },
        consult: { label: "Beratung & Projekte", text: "Beratung sowie kurz- und langfristige Projektunterstützung." },
        profile: { label: "Profil", text: "Wer {name} ist und was die Arbeit antreibt." },
        expertise: { label: "Expertise", text: "Leistungselektronik, Speicher, Prüfung und mehr." },
        experience: { label: "Erfahrung", text: "KEMA Labs, ENERCON, TU/e, ABB und mehr." },
        research: { label: "Forschung", text: "Batteriesysteme, Zustandsschätzung und F&E-Kooperation." },
        education: { label: "Ausbildung", text: "Fünf Universitäten, sechs Sprachen." },
        contact: { label: "Kontakt", text: "E-Mail, LinkedIn und ResearchGate." }
      },
      exploreKicker: "{brand} entdecken",
      exploreTitle: "Wohin möchten Sie?",
      consultKicker: "{brand} · Beratung & Projektunterstützung",
      consultCardTitle: "Wie ich helfen kann",
      profileKicker: "Über {name}",
      profileTitle: "Ingenieurskunst für die Energiewende.",
      expertiseKicker: "{brand} · Expertise",
      expertiseTitle: "Woran {brand} arbeitet.",
      experienceKicker: "{brand} · Erfahrung",
      experienceTitle: "Wo Essam gearbeitet hat.",
      researchKicker: "{brand} · Forschung",
      researchTitle: "Ausgewählte Projekte.",
      educationKicker: "{brand} · Ausbildung",
      educationTitle: "Fünf Universitäten. Sechs Sprachen.",
      languagesTitle: "Sprachen",
      certsTitle: "Zertifikate",
      contactKicker: "Kontakt zu {brand}",
      contactTitle: "Gestalten wir gemeinsam die Energie von morgen.",
      contactText: "Offen für Beratung, kurz- und langfristige Projektunterstützung, Ingenieursstellen und Kooperationen in Leistungselektronik, Energiespeicherung und erneuerbaren Energien.",
      foundedBy: "Gegründet von {name}",
      portraitAlt: "Porträt von {name}",
      btnConsult: "Beratung anfragen",
      btnProject: "Projekt besprechen",
      btnMore: "Mehr erfahren",
      btnCv: "Lebenslauf herunterladen",
      btnEmail: "E-Mail an {brand}",
      backHome: "Zur Startseite",
      engage: {
        title: "Formen der Zusammenarbeit",
        consultIntro: "Nicht nur Beratung: {brand} unterstützt Ihr Projekt auch für einige Wochen oder langfristig.",
        expertiseIntro: "Holen Sie diese Expertise in Ihr Team – für eine einzelne Frage, ein kurzes Projekt oder eine langfristige Zusammenarbeit.",
        researchIntro: "Kooperation in Forschung und Entwicklung: {brand} steigt kurzfristig oder langfristig in F&E-Projekte ein.",
        choose: "Diese Option wählen",
        start: "Anfrage starten"
      },
      form: {
        contactingAs: "Ich schreibe als",
        company: "Unternehmen",
        private: "Privatperson",
        fullName: "Vollständiger Name *",
        companyName: "Firmenname *",
        email: "E-Mail *",
        phone: "Telefonnummer *",
        support: "Art der Unterstützung",
        topic: "Thema",
        message: "Beschreiben Sie Ihr Problem, Ihre Idee oder Ihr Projekt *",
        messagePh: "Um welche Anlage oder welches System geht es, was passiert und was möchten Sie erreichen? Bei Projektunterstützung bitte gewünschten Start und Dauer angeben.",
        send: "Anfrage senden",
        sending: "Wird gesendet…",
        note: "Ihre Angaben werden nur zur Beantwortung Ihrer Anfrage verwendet.",
        sentTitle: "✓ Ihre Anfrage wurde bereits gesendet.",
        sentText: "{brand} antwortet Ihnen per E-Mail. Eine neue Anfrage ist nach 24 Stunden möglich."
      }
    },

    // -------------------------------------------------------- French
    fr: {
      menuAria: "Pages du site {brand}",
      dockAria: "Navigation rapide",
      themeAria: "Mode sombre",
      langAria: "Choisir la langue",
      pages: {
        home: { label: "Accueil", text: "" },
        consult: { label: "Conseil & Projets", text: "Conseil et accompagnement de projets à court et long terme." },
        profile: { label: "Profil", text: "Qui est {name} et ce qui guide son travail." },
        expertise: { label: "Expertise", text: "Électronique de puissance, stockage, essais et plus." },
        experience: { label: "Expérience", text: "KEMA Labs, ENERCON, TU/e, ABB et plus." },
        research: { label: "Recherche", text: "Systèmes de batteries, estimation d'état et collaboration R&D." },
        education: { label: "Formation", text: "Cinq universités, six langues." },
        contact: { label: "Contact", text: "E-mail, LinkedIn et ResearchGate." }
      },
      exploreKicker: "Découvrir {brand}",
      exploreTitle: "Choisissez votre destination.",
      consultKicker: "{brand} · Conseil & accompagnement de projets",
      consultCardTitle: "Comment je peux vous aider",
      profileKicker: "À propos de {name}",
      profileTitle: "L'ingénierie au service de la transition énergétique.",
      expertiseKicker: "{brand} · Expertise",
      expertiseTitle: "Les domaines de {brand}.",
      experienceKicker: "{brand} · Expérience",
      experienceTitle: "Où Essam a travaillé.",
      researchKicker: "{brand} · Recherche",
      researchTitle: "Projets sélectionnés.",
      educationKicker: "{brand} · Formation",
      educationTitle: "Cinq universités. Six langues.",
      languagesTitle: "Langues",
      certsTitle: "Certifications",
      contactKicker: "Contacter {brand}",
      contactTitle: "Construisons ensemble l'énergie de demain.",
      contactText: "Disponible pour du conseil, de l'accompagnement de projets à court et long terme, des postes d'ingénieur et des collaborations en électronique de puissance, stockage d'énergie et énergies renouvelables.",
      foundedBy: "Fondé par {name}",
      portraitAlt: "Portrait de {name}",
      btnConsult: "Demander une consultation",
      btnProject: "Parler d'un projet",
      btnMore: "En savoir plus",
      btnCv: "Télécharger le CV",
      btnEmail: "Écrire à {brand}",
      backHome: "Retour à l'accueil",
      engage: {
        title: "Modes de collaboration",
        consultIntro: "Pas seulement du conseil : {brand} peut aussi accompagner votre projet quelques semaines ou sur la durée.",
        expertiseIntro: "Intégrez cette expertise à votre équipe, pour une question précise, un projet court ou une collaboration de long terme.",
        researchIntro: "Collaboration en recherche et développement : {brand} peut rejoindre vos projets de R&D pour un sprint court ou sur le long terme.",
        choose: "Choisir cette option",
        start: "Faire une demande"
      },
      form: {
        contactingAs: "Je vous contacte en tant que",
        company: "Entreprise",
        private: "Particulier",
        fullName: "Nom complet *",
        companyName: "Nom de l'entreprise *",
        email: "E-mail *",
        phone: "Numéro de téléphone *",
        support: "Type d'accompagnement",
        topic: "Sujet",
        message: "Décrivez votre problème, votre idée ou votre projet *",
        messagePh: "De quel équipement ou système s'agit-il, que se passe-t-il et que souhaitez-vous obtenir ? Pour un accompagnement de projet, indiquez la date de début et la durée prévues.",
        send: "Envoyer la demande",
        sending: "Envoi en cours…",
        note: "Vos données servent uniquement à répondre à votre demande.",
        sentTitle: "✓ Votre demande a déjà été envoyée.",
        sentText: "{brand} vous répondra par e-mail. Vous pourrez envoyer une nouvelle demande dans 24 heures."
      }
    }
  },

  content: {
    // -------------------------------------------------------- Arabic
    ar: {
      brandLine: "هندسة كهربائية واستشارات",
      title: "مهندس اختبارات كهربائية استشاري",
      headline: "إلكترونيات القدرة · اختبارات الجهد العالي · تخزين الطاقة · الطاقة المتجددة",
      location: "أرنهيم، هولندا",
      tagline: "هنا تُطوَّر الأفكار، وتُحلّ المشكلات، وتتحوّل المفاهيم إلى واقع.",
      intro:
        "عصام مهندس اختبارات كهربائية استشاري، يساعد الشركات والعملاء الأفراد على تحويل الأفكار إلى أنظمة تعمل، وحلّ المشكلات الكهربائية في مجالات إلكترونيات القدرة، ومحوّلات الجهد العالي، والآلات والمولّدات عالية القدرة، وأنظمة تخزين الطاقة بالبطاريات، والطاقة المتجددة.",
      consult: {
        heading: "لديك تحدٍّ كهربائي؟ لنحلّه معًا.",
        text: "صف مشكلتك أو فكرتك أو مشروعك، وسأرد عليك عبر البريد الإلكتروني.",
        services: [
          "الاختبارات الكهربائية والتشغيل التجريبي",
          "تحديد الأعطال وتحليل أسباب الإخفاق",
          "مراجعة تصاميم إلكترونيات القدرة وتخزين الطاقة",
          "محوّلات الجهد العالي والآلات والمولّدات",
          "أسئلة الطاقة المتجددة والربط بالشبكة",
          "دعم المشاريع قصيرة وطويلة المدى"
        ],
        topics: ["الاختبارات", "تحديد الأعطال", "التصميم / التطوير", "فكرة أو نموذج أولي", "أخرى"],
        engagements: [
          {
            title: "استشارة",
            duration: "من ساعات إلى بضعة أيام",
            text: "رأي خبير في سؤال محدد: نتيجة اختبار، أو عطل، أو قرار تصميمي، أو فكرة جديدة.",
            points: ["جلسة عن بُعد أو في الموقع", "توصيات مكتوبة وواضحة"]
          },
          {
            title: "دعم المشاريع قصيرة المدى",
            duration: "من بضعة أسابيع إلى 3 أشهر",
            text: "عمل هندسي تطبيقي لمهمة محددة، من أول قياس حتى النتيجة النهائية.",
            points: ["حملات الاختبار والتشغيل التجريبي", "تحديد الأعطال وتحليل أسبابها", "مراجعة التصاميم والنماذج الأولية"]
          },
          {
            title: "دعم المشاريع طويلة المدى",
            duration: "3 أشهر فأكثر",
            text: "مهندس مندمج في فريق مشروعك، من الفكرة إلى التطوير والاختبار والتحقق.",
            points: ["دعم مستمر للتطوير والبحث والتطوير", "تخطيط الاختبارات وإعداد التقارير الفنية", "مشاركة بدوام جزئي أو كامل"]
          }
        ]
      },
      about: [
        "أنا مهندس كهربائي أركّز على التقنيات التي تُنجح التحوّل في قطاع الطاقة: تحويل القدرة، وتخزين الطاقة بالبطاريات، والاختبارات التي تُثبت أن معدات الشبكة والتوليد آمنة وموثوقة.",
        "أعمل حاليًا مهندس اختبارات وصيانة كهربائية في KEMA Labs بمدينة أرنهيم. وقبل ذلك عملت مهندس اختبارات كهربائية في ENERCON، الشركة المصنّعة لتوربينات الرياح، وباحثًا في جامعة آيندهوفن للتكنولوجيا، حيث طوّرت نظامًا ذكيًا متصلًا لإدارة البطاريات مع موازنة نشطة للخلايا عبر محوّلات DC-DC وذكاء اصطناعي سحابي لإطالة عمر البطاريات وتعزيز موثوقيتها.",
        "تلقيت تعليمي في خمس جامعات في الصين وفرنسا وإيطاليا وألمانيا، في مجالات الهندسة الكهربائية والأتمتة، ودفع المركبات الكهربائية والتحكم بها، وإلكترونيات القدرة. وأعمل بست لغات."
      ],
      glance: [
        { label: "المنصب الحالي", value: "مهندس اختبارات وصيانة كهربائية، KEMA Labs" },
        { label: "مجال التركيز", value: "التطوير في إلكترونيات القدرة، ومحوّلات الجهد العالي، والآلات والمولّدات عالية القدرة، وتخزين الطاقة، والطاقة المتجددة النظيفة" },
        { label: "المسار المهني", value: "مهندس اختبارات كهربائية استشاري" },
        { label: "اللغات", value: "العربية، الإنجليزية، الصينية، الألمانية، الفرنسية، الإيطالية" }
      ],
      stats: [
        { label: "سنوات في الهندسة والبحث" },
        { label: "دول للدراسة والعمل" },
        { label: "جامعات" },
        { label: "لغات عمل" }
      ],
      expertise: [
        { title: "إلكترونيات القدرة", text: "محوّلات DC-DC، ومحوّلات DC-AC / AC-DC، وتحويل القدرة لأنظمة التخزين والتوليد." },
        { title: "تخزين الطاقة بالبطاريات", text: "أنظمة إدارة البطاريات، والموازنة النشطة للخلايا، وتقدير حالة البطارية (UKF)." },
        { title: "طاقة الرياح والطاقة المتجددة", text: "خبرة في الاختبارات الكهربائية في قطاع طاقة الرياح لدى ENERCON." },
        { title: "الاختبارات الكهربائية والصيانة", text: "تنفيذ الاختبارات، وصيانة المعدات، والمراقبة، وإعداد التقارير الفنية في KEMA Labs." },
        { title: "أنظمة التنقل الكهربائي", text: "دفع المركبات الكهربائية والتحكم بها، انطلاقًا من الدراسة في École Centrale de Nantes." },
        { title: "الأنظمة الذكية والمتصلة", text: "أجهزة متصلة بالسحابة ومراقبة مدعومة بالذكاء الاصطناعي لإطالة عمر المعدات." }
      ],
      experience: [
        { role: "مهندس اختبارات وصيانة كهربائية", period: "أكتوبر 2025 — حتى الآن", location: "أرنهيم، هولندا" },
        { role: "مهندس اختبارات كهربائية", period: "فبراير 2025 — أبريل 2025", location: "هولندا" },
        {
          role: "مهندس كهربائي باحث",
          company: "جامعة آيندهوفن للتكنولوجيا",
          period: "نوفمبر 2023 — يناير 2025",
          location: "آيندهوفن، هولندا",
          points: [
            "طوّرت نظامًا ذكيًا متصلًا لإدارة البطاريات (BMS) مع موازنة نشطة للخلايا عبر محوّلات DC-DC.",
            "دمجت خدمات ذكاء اصطناعي سحابية وحسّنت قدرات العتاد لإطالة عمر البطاريات وتعزيز موثوقيتها."
          ]
        },
        {
          role: "مساعد باحث (Hiwi)",
          company: "جامعة كيل",
          period: "يناير 2023 — أبريل 2023",
          location: "كيل، ألمانيا",
          points: [
            "العمل على محوّلات DC-DC وDC-AC.",
            "تقدير حالة البطارية باستخدام مرشّح كالمان غير الخطي (Unscented) على نموذج بطارية RRC."
          ]
        },
        {
          role: "مهندس كهربائي (متدرّب)",
          period: "ديسمبر 2020 — يونيو 2021",
          location: "ماليزيا",
          points: ["تدريب هندسي لمدة سبعة أشهر شكّل أساس مشروع تخرّجي لدرجة البكالوريوس."]
        },
        {
          role: "مهندس بحث وتطوير",
          period: "يناير 2018 — سبتمبر 2020",
          location: "بكين، الصين",
          points: ["تطوير آلات الطباعة."]
        }
      ],
      projects: [
        {
          title: "نظام ذكي متصل لإدارة البطاريات",
          org: "جامعة آيندهوفن للتكنولوجيا",
          description: "نظام لإدارة البطاريات مع موازنة نشطة للخلايا عبر محوّلات DC-DC وخدمات ذكاء اصطناعي سحابية، مصمَّم لإطالة عمر البطاريات وتعزيز موثوقيتها في تطبيقات تخزين الطاقة.",
          tags: ["BMS", "موازنة نشطة", "إلكترونيات القدرة", "ذكاء اصطناعي"]
        },
        {
          title: "التقدير غير الخطي لحالة البطارية",
          org: "جامعة كيل",
          description: "تطبيق مرشّح كالمان غير الخطي (Unscented) على نموذج بطارية RRC، إلى جانب العمل على محوّلات DC-DC وDC-AC.",
          tags: ["UKF", "نمذجة البطاريات", "المحوّلات"]
        },
        {
          title: "أطروحة التدريب الصناعي",
          org: "ABB ماليزيا",
          description: "أطروحة البكالوريوس التي توثّق العمل الهندسي والدروس المستفادة من تدريب لمدة سبعة أشهر في ABB.",
          tags: ["أطروحة", "الصناعة"]
        }
      ],
      education: [
        { degree: "ماجستير هندسة، الهندسة الكهربائية وتقنية المعلومات", school: "جامعة كيل", place: "ألمانيا" },
        { degree: "دراسات ماجستير، الرياضيات وعلوم الحاسوب", school: "جامعة لاكويلا", place: "إيطاليا" },
        { degree: "ماجستير هندسة، أنظمة دفع المركبات الكهربائية والتحكم بها", school: "École Centrale de Nantes", place: "فرنسا" },
        { degree: "بكالوريوس هندسة، الهندسة الكهربائية والأتمتة", school: "جامعة شمال الصين للطاقة الكهربائية", place: "الصين" },
        { degree: "دبلوم، الهندسة الإلكترونية والمعلومات", school: "جامعة تشجيانغ للمعلمين", place: "الصين" }
      ],
      languages: [
        { name: "العربية", note: "اللغة الأم" },
        { name: "الإنجليزية", note: "كفاءة مهنية كاملة" },
        { name: "الصينية", note: "كفاءة مهنية كاملة" },
        { name: "الألمانية", note: "كفاءة عمل محدودة" },
        { name: "الفرنسية", note: "كفاءة عمل محدودة" },
        { name: "الإيطالية", note: "مستوى مبتدئ" }
      ]
    },

    // -------------------------------------------------------- German
    de: {
      brandLine: "Elektrotechnik & Beratung",
      title: "Beratender Ingenieur für elektrische Prüfungen",
      headline: "Leistungselektronik · Hochspannungsprüfung · Energiespeicher · Erneuerbare Energien",
      location: "Arnheim, Niederlande",
      tagline: "Hier werden Ideen entwickelt, Probleme gelöst und Konzepte Wirklichkeit.",
      intro:
        "Essam Arifi ist beratender Ingenieur für elektrische Prüfungen. Er hilft Unternehmen und Privatkunden, Ideen in funktionierende Systeme zu verwandeln und elektrische Probleme zu lösen – in Leistungselektronik, Hochspannungstransformatoren, Hochleistungsmaschinen und Generatoren, Batteriespeichern und erneuerbaren Energien.",
      consult: {
        heading: "Eine elektrische Herausforderung? Lösen wir sie.",
        text: "Beschreiben Sie Ihr Problem, Ihre Idee oder Ihr Projekt – ich antworte Ihnen per E-Mail.",
        services: [
          "Elektrische Prüfung & Inbetriebnahme",
          "Fehlersuche & Schadensanalyse",
          "Design-Reviews für Leistungselektronik & Energiespeicher",
          "Hochspannungstransformatoren, Maschinen & Generatoren",
          "Fragen zu erneuerbaren Energien & Netzanschluss",
          "Kurz- und langfristige Projektunterstützung"
        ],
        topics: ["Prüfung", "Fehlersuche", "Konstruktion / Entwicklung", "Idee oder Prototyp", "Sonstiges"],
        engagements: [
          {
            title: "Beratung",
            duration: "Einige Stunden bis wenige Tage",
            text: "Fachlicher Rat zu einer konkreten Frage: ein Prüfergebnis, ein Ausfall, eine Designentscheidung oder eine neue Idee.",
            points: ["Termin remote oder vor Ort", "Klare schriftliche Empfehlungen"]
          },
          {
            title: "Kurzfristige Projektunterstützung",
            duration: "Einige Wochen bis 3 Monate",
            text: "Praktische Ingenieursarbeit für eine klar umrissene Aufgabe – von der ersten Messung bis zum fertigen Ergebnis.",
            points: ["Prüfkampagnen & Inbetriebnahme", "Fehlersuche & Schadensanalyse", "Design-Reviews & Prototypen"]
          },
          {
            title: "Langfristige Projektunterstützung",
            duration: "Ab 3 Monaten",
            text: "Ein Ingenieur fest in Ihrem Projekt – vom Konzept über Entwicklung und Prüfung bis zur Validierung.",
            points: ["Laufende Entwicklungs- & F&E-Unterstützung", "Prüfplanung und technische Berichte", "Einsatz in Teilzeit oder Vollzeit"]
          }
        ]
      },
      about: [
        "Ich bin Essam Arifi, Elektroingenieur mit Fokus auf die Technologien, die die Energiewende möglich machen: Leistungsumwandlung, Batteriespeicher und die Prüfungen, die belegen, dass Netz- und Erzeugungsanlagen sicher und zuverlässig sind.",
        "Heute arbeite ich als Ingenieur für elektrische Prüfung & Instandhaltung bei KEMA Labs in Arnheim. Zuvor war ich Prüfingenieur bei ENERCON, einem Hersteller von Windenergieanlagen, und Forscher an der Technischen Universität Eindhoven, wo ich ein vernetztes, intelligentes Batteriemanagementsystem mit aktivem DC-DC-Zellausgleich und cloudbasierter KI entwickelt habe, um Lebensdauer und Zuverlässigkeit von Batterien zu erhöhen.",
        "Meine Ausbildung umfasst fünf Universitäten in China, Frankreich, Italien und Deutschland – mit Elektrotechnik und Automatisierung, Antrieb und Regelung von Elektrofahrzeugen sowie Leistungselektronik. Ich arbeite in sechs Sprachen."
      ],
      glance: [
        { label: "Aktuelle Position", value: "Ingenieur für elektrische Prüfung & Instandhaltung, KEMA Labs" },
        { label: "Schwerpunkt", value: "Entwicklung in Leistungselektronik, Hochspannungstransformatoren, Hochleistungsmaschinen/-generatoren, Energiespeicherung und grünen erneuerbaren Energien" },
        { label: "Laufbahn", value: "Beratender Ingenieur für elektrische Prüfungen" },
        { label: "Sprachen", value: "Arabisch, Englisch, Chinesisch, Deutsch, Französisch, Italienisch" }
      ],
      stats: [
        { label: "Jahre in Technik & Forschung" },
        { label: "Länder für Studium & Arbeit" },
        { label: "Universitäten" },
        { label: "Arbeitssprachen" }
      ],
      expertise: [
        { title: "Leistungselektronik", text: "DC-DC-Wandler, DC-AC-/AC-DC-Umrichter und Leistungsumwandlung für Speicher und Erzeugung." },
        { title: "Batteriespeicher", text: "Batteriemanagementsysteme, aktiver Zellausgleich und Zustandsschätzung von Batterien (UKF)." },
        { title: "Wind & erneuerbare Energien", text: "Erfahrung in elektrischen Prüfungen in der Windenergiebranche bei ENERCON." },
        { title: "Elektrische Prüfung & Instandhaltung", text: "Prüfdurchführung, Instandhaltung von Anlagen, Beobachtung und technische Berichte bei KEMA Labs." },
        { title: "E-Mobilitätssysteme", text: "Antrieb und Regelung von Elektrofahrzeugen, aus dem Studium an der École Centrale de Nantes." },
        { title: "Intelligente & vernetzte Systeme", text: "Cloud-vernetzte Hardware und KI-gestützte Überwachung für eine längere Lebensdauer der Anlagen." }
      ],
      experience: [
        { role: "Ingenieur für elektrische Prüfung & Instandhaltung", period: "Okt. 2025 — heute", location: "Arnheim, Niederlande" },
        { role: "Prüfingenieur Elektrotechnik", period: "Feb. 2025 — Apr. 2025", location: "Niederlande" },
        {
          role: "Elektroingenieur, Forschung",
          company: "Technische Universität Eindhoven",
          period: "Nov. 2023 — Jan. 2025",
          location: "Eindhoven, Niederlande",
          points: [
            "Entwicklung eines vernetzten, intelligenten Batteriemanagementsystems (BMS) mit aktivem DC-DC-Zellausgleich.",
            "Integration cloudbasierter KI-Dienste und erweiterter Hardwarefunktionen für längere Lebensdauer und höhere Zuverlässigkeit der Batterien."
          ]
        },
        {
          role: "Wissenschaftliche Hilfskraft (Hiwi)",
          company: "Christian-Albrechts-Universität zu Kiel",
          period: "Jan. 2023 — Apr. 2023",
          location: "Kiel, Deutschland",
          points: [
            "Arbeit an DC-DC- und DC-AC-Wandlern.",
            "Zustandsschätzung von Batterien mit nichtlinearer Unscented-Filterung an einem RRC-Batteriemodell."
          ]
        },
        {
          role: "Elektroingenieur (Praktikum)",
          period: "Dez. 2020 — Juni 2021",
          location: "Malaysia",
          points: ["Siebenmonatiges Ingenieurspraktikum, das die Grundlage meiner Bachelorarbeit bildete."]
        },
        {
          role: "Ingenieur für Forschung & Entwicklung",
          period: "Jan. 2018 — Sep. 2020",
          location: "Peking, China",
          points: ["Entwicklung von Druckmaschinen."]
        }
      ],
      projects: [
        {
          title: "Vernetztes intelligentes Batteriemanagementsystem",
          org: "Technische Universität Eindhoven",
          description: "BMS mit aktivem DC-DC-Zellausgleich und cloudbasierten KI-Diensten, entwickelt für eine längere Lebensdauer und höhere Zuverlässigkeit von Batterien in Energiespeicheranwendungen.",
          tags: ["BMS", "Aktiver Zellausgleich", "Leistungselektronik", "KI"]
        },
        {
          title: "Nichtlineare Zustandsschätzung von Batterien",
          org: "Christian-Albrechts-Universität zu Kiel",
          description: "Unscented-Filterung an einem RRC-Batteriemodell, ergänzt durch Arbeiten an DC-DC- und DC-AC-Wandlern.",
          tags: ["UKF", "Batteriemodellierung", "Wandler"]
        },
        {
          title: "Abschlussarbeit zum Industriepraktikum",
          org: "ABB Malaysia",
          description: "Bachelorarbeit über die Ingenieursarbeit und die Erkenntnisse aus einem siebenmonatigen Praktikum bei ABB.",
          tags: ["Abschlussarbeit", "Industrie"]
        }
      ],
      education: [
        { degree: "MEng, Elektrotechnik und Informationstechnik", school: "Christian-Albrechts-Universität zu Kiel", place: "Deutschland" },
        { degree: "Masterstudium, Mathematik und Informatik", place: "Italien" },
        { degree: "MEng, Antriebs- und Regelungssysteme für Elektrofahrzeuge", place: "Frankreich" },
        { degree: "BEng, Elektrotechnik und Automatisierung", place: "China" },
        { degree: "Diplom, Elektronik und Informationstechnik", place: "China" }
      ],
      languages: [
        { name: "Arabisch", note: "Muttersprache" },
        { name: "Englisch", note: "Verhandlungssicher" },
        { name: "Chinesisch", note: "Verhandlungssicher" },
        { name: "Deutsch", note: "Gute Kenntnisse" },
        { name: "Französisch", note: "Gute Kenntnisse" },
        { name: "Italienisch", note: "Grundkenntnisse" }
      ]
    },

    // -------------------------------------------------------- French
    fr: {
      brandLine: "Ingénierie électrique & conseil",
      title: "Ingénieur conseil en essais électriques",
      headline: "Électronique de puissance · Essais haute tension · Stockage d'énergie · Énergies renouvelables",
      location: "Arnhem, Pays-Bas",
      tagline: "Ici, les idées se développent, les problèmes se résolvent et les concepts deviennent réalité.",
      intro:
        "Essam Arifi est ingénieur conseil en essais électriques. Il aide les entreprises et les particuliers à transformer leurs idées en systèmes opérationnels et à résoudre leurs problèmes électriques : électronique de puissance, transformateurs haute tension, machines et générateurs de forte puissance, stockage d'énergie par batteries et énergies renouvelables.",
      consult: {
        heading: "Un défi électrique ? Résolvons-le ensemble.",
        text: "Décrivez votre problème, votre idée ou votre projet, et je vous répondrai par e-mail.",
        services: [
          "Essais électriques & mise en service",
          "Dépannage & analyse de défaillances",
          "Revue de conception en électronique de puissance & stockage d'énergie",
          "Transformateurs haute tension, machines & générateurs",
          "Questions sur les énergies renouvelables & le raccordement au réseau",
          "Accompagnement de projets à court et long terme"
        ],
        topics: ["Essais", "Dépannage", "Conception / développement", "Idée ou prototype", "Autre"],
        engagements: [
          {
            title: "Consultation",
            duration: "De quelques heures à quelques jours",
            text: "Un avis d'expert sur une question précise : un résultat d'essai, une panne, un choix de conception ou une nouvelle idée.",
            points: ["Séance à distance ou sur site", "Recommandations écrites et claires"]
          },
          {
            title: "Accompagnement de projet à court terme",
            duration: "De quelques semaines à 3 mois",
            text: "De l'ingénierie concrète pour une mission définie, de la première mesure jusqu'au résultat final.",
            points: ["Campagnes d'essais & mise en service", "Dépannage & analyse de défaillances", "Revues de conception & prototypes"]
          },
          {
            title: "Accompagnement de projet à long terme",
            duration: "3 mois et plus",
            text: "Un ingénieur intégré à votre projet, du concept au développement, aux essais et à la validation.",
            points: ["Soutien continu au développement & à la R&D", "Planification des essais et rapports techniques", "Engagement à temps partiel ou à temps plein"]
          }
        ]
      },
      about: [
        "Je suis Essam Arifi, ingénieur électricien spécialisé dans les technologies qui font fonctionner la transition énergétique : la conversion de puissance, le stockage d'énergie par batteries et les essais qui prouvent que les équipements de réseau et de production sont sûrs et fiables.",
        "Je travaille aujourd'hui comme ingénieur essais & maintenance électriques chez KEMA Labs à Arnhem. Auparavant, j'ai été ingénieur d'essais électriques chez ENERCON, fabricant d'éoliennes, et chercheur à l'Université de technologie d'Eindhoven, où j'ai développé un système intelligent et connecté de gestion de batteries, avec équilibrage actif des cellules par convertisseurs DC-DC et IA dans le cloud, afin de prolonger la durée de vie et la fiabilité des batteries.",
        "Ma formation s'étend sur cinq universités en Chine, en France, en Italie et en Allemagne : génie électrique et automatique, propulsion et commande des véhicules électriques, et électronique de puissance. Je travaille en six langues."
      ],
      glance: [
        { label: "Poste actuel", value: "Ingénieur essais & maintenance électriques, KEMA Labs" },
        { label: "Domaines", value: "Développement en électronique de puissance, transformateurs haute tension, machines/générateurs de forte puissance, stockage d'énergie et énergies renouvelables" },
        { label: "Carrière", value: "Ingénieur conseil en essais électriques" },
        { label: "Langues", value: "Arabe, anglais, chinois, allemand, français, italien" }
      ],
      stats: [
        { label: "Années en ingénierie & recherche" },
        { label: "Pays d'études & de travail" },
        { label: "Universités" },
        { label: "Langues de travail" }
      ],
      expertise: [
        { title: "Électronique de puissance", text: "Convertisseurs DC-DC, onduleurs DC-AC / redresseurs AC-DC et conversion de puissance pour le stockage et la production." },
        { title: "Stockage d'énergie par batteries", text: "Systèmes de gestion de batteries, équilibrage actif des cellules et estimation de l'état des batteries (UKF)." },
        { title: "Éolien & énergies renouvelables", text: "Expérience en essais électriques dans le secteur éolien chez ENERCON." },
        { title: "Essais & maintenance électriques", text: "Réalisation d'essais, maintenance des équipements, observation et rapports techniques chez KEMA Labs." },
        { title: "Systèmes d'e-mobilité", text: "Propulsion et commande des véhicules électriques, issues de la formation à l'École Centrale de Nantes." },
        { title: "Systèmes intelligents & connectés", text: "Matériel connecté au cloud et surveillance assistée par IA pour prolonger la durée de vie des équipements." }
      ],
      experience: [
        { role: "Ingénieur essais & maintenance électriques", period: "oct. 2025 — aujourd'hui", location: "Arnhem, Pays-Bas" },
        { role: "Ingénieur d'essais électriques", period: "févr. 2025 — avr. 2025", location: "Pays-Bas" },
        {
          role: "Ingénieur électricien chercheur",
          company: "Université de technologie d'Eindhoven",
          period: "nov. 2023 — janv. 2025",
          location: "Eindhoven, Pays-Bas",
          points: [
            "Développement d'un système intelligent et connecté de gestion de batteries (BMS) avec équilibrage actif des cellules par convertisseurs DC-DC.",
            "Intégration de services d'IA dans le cloud et amélioration des capacités matérielles pour accroître la durée de vie et la fiabilité des batteries."
          ]
        },
        {
          role: "Assistant de recherche (Hiwi)",
          company: "Université de Kiel",
          period: "janv. 2023 — avr. 2023",
          location: "Kiel, Allemagne",
          points: [
            "Travaux sur des convertisseurs DC-DC et DC-AC.",
            "Estimation de l'état des batteries par filtrage non linéaire « unscented » sur un modèle de batterie RRC."
          ]
        },
        {
          role: "Ingénieur électricien (stagiaire)",
          period: "déc. 2020 — juin 2021",
          location: "Malaisie",
          points: ["Stage d'ingénieur de sept mois qui a servi de base à mon mémoire de licence."]
        },
        {
          role: "Ingénieur recherche & développement",
          period: "janv. 2018 — sept. 2020",
          location: "Pékin, Chine",
          points: ["Développement de machines d'impression."]
        }
      ],
      projects: [
        {
          title: "Système intelligent et connecté de gestion de batteries",
          org: "Université de technologie d'Eindhoven",
          description: "BMS avec équilibrage actif des cellules par convertisseurs DC-DC et services d'IA dans le cloud, conçu pour prolonger la durée de vie et la fiabilité des batteries dans les applications de stockage d'énergie.",
          tags: ["BMS", "Équilibrage actif", "Électronique de puissance", "IA"]
        },
        {
          title: "Estimation non linéaire de l'état des batteries",
          org: "Université de Kiel",
          description: "Filtrage « unscented » appliqué à un modèle de batterie RRC, en parallèle de travaux sur des convertisseurs DC-DC et DC-AC.",
          tags: ["UKF", "Modélisation de batteries", "Convertisseurs"]
        },
        {
          title: "Mémoire de stage industriel",
          org: "ABB Malaisie",
          description: "Mémoire de licence présentant le travail d'ingénierie et les enseignements d'un stage de sept mois chez ABB.",
          tags: ["Mémoire", "Industrie"]
        }
      ],
      education: [
        { degree: "Master d'ingénierie, génie électrique et technologies de l'information", school: "Université de Kiel", place: "Allemagne" },
        { degree: "Études de master, mathématiques et informatique", place: "Italie" },
        { degree: "Master d'ingénierie, propulsion et commande des véhicules électriques", place: "France" },
        { degree: "Licence d'ingénierie, génie électrique et automatique", place: "Chine" },
        { degree: "Diplôme, ingénierie électronique et information", place: "Chine" }
      ],
      languages: [
        { name: "Arabe", note: "Langue maternelle" },
        { name: "Anglais", note: "Compétence professionnelle complète" },
        { name: "Chinois", note: "Compétence professionnelle complète" },
        { name: "Allemand", note: "Compétence professionnelle limitée" },
        { name: "Français", note: "Compétence professionnelle limitée" },
        { name: "Italien", note: "Notions" }
      ]
    }
  }
};
