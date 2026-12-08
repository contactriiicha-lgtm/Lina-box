const WHATSAPP_NUMBER = "212722032124";
const BOX_PRICE_DH = 219;
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx8xBuZZ00SJZUHw-1sMjHK7bJQST9m_VtiGJkpGlyIk10Jo1pwhdPCH7rn7Pdi_wgpXg/exec";

const UI_TRANSLATIONS = {
  fr: {
    pageTitle: "Lina Box — Coffrets Cadeaux Personnalisés au Maroc",
    languageLabel: "Choisir la langue",
    stepCount: "Étape {current} sur {total}",
    progress: "Progression : {count} / {total} articles choisis",
    openComposing: "Coffret ouvert — En cours de composition",
    openEditing: "Coffret ouvert — Inspection / Modification",
    closed: "Coffret fermé — Prêt à être expédié 🎁",
    openBox: "Ouvrir le box",
    closeBox: "Refermer le box",
    previous: "← Précédent",
    next: "Suivant →",
    finish: "Fermer le box & Commander ✓",
    alertRequired: "Veuillez remplir tous les champs obligatoires.",
    emmaillotage: "Emmaillotage",
    grandeFouta: "Grande fouta",
    petiteFouta: "Petite fouta",
    chaussettes: "Chaussettes",
    greeting: "Bonjour *Lina Box* 👋, je souhaite commander mon coffret personnalisé :",
    composition: "*📦 Composition du Coffret :*",
    emmaillotageLabel: "• *Emmaillotage :*",
    grandeFoutaLabel: "• *Grande fouta :*",
    petiteFoutaLabel: "• *Petite fouta :*",
    chaussettesLabel: "• *Chaussettes :*",
    orderTotal: "*💰 Total à payer :*",
    cod: "Paiement à la livraison - COD",
    deliveryDetails: "*📍 Coordonnées de livraison :*",
    fullName: "• *Nom complet :*",
    phone: "• *Téléphone :*",
    city: "• *Ville :*",
    address: "• *Adresse :*"
  },
  en: {
    pageTitle: "Lina Box — Personalized Gift Boxes in Morocco",
    languageLabel: "Choose language",
    stepCount: "Step {current} of {total}",
    progress: "Progress: {count} / {total} items selected",
    openComposing: "Box open — Choose your items",
    openEditing: "Box open — Review / Edit",
    closed: "Box closed — Ready to ship 🎁",
    openBox: "Open the box",
    closeBox: "Close the box",
    previous: "← Previous",
    next: "Next →",
    finish: "Close box & Order ✓",
    alertRequired: "Please complete all required fields.",
    emmaillotage: "Swaddling blanket",
    grandeFouta: "Large fouta",
    petiteFouta: "Small fouta",
    chaussettes: "Socks",
    greeting: "Hello *Lina Box* 👋, I would like to order my personalized gift box:",
    composition: "*📦 Box contents:*",
    emmaillotageLabel: "• *Swaddling blanket:*",
    grandeFoutaLabel: "• *Large fouta:*",
    petiteFoutaLabel: "• *Small fouta:*",
    chaussettesLabel: "• *Socks:*",
    orderTotal: "*💰 Total due:*",
    cod: "Cash on delivery (COD)",
    deliveryDetails: "*📍 Delivery details:*",
    fullName: "• *Full name:*",
    phone: "• *Phone:*",
    city: "• *City:*",
    address: "• *Address:*"
  },
  ar: {
    pageTitle: "لينا بوكس — علب هدايا مخصصة في المغرب",
    languageLabel: "اختيار اللغة",
    stepCount: "المرحلة {current} من {total}",
    progress: "التقدم: تم اختيار {count} من أصل {total} منتجات",
    openComposing: "العلبة مفتوحة — اختر منتجاتك",
    openEditing: "العلبة مفتوحة — مراجعة / تعديل",
    closed: "العلبة مغلقة — جاهزة للشحن 🎁",
    openBox: "افتح العلبة",
    closeBox: "أغلق العلبة",
    previous: "→ السابق",
    next: "التالي ←",
    finish: "أغلق العلبة وأكمل الطلب ✓",
    alertRequired: "يرجى ملء جميع الخانات المطلوبة.",
    emmaillotage: "لفافة أطفال",
    grandeFouta: "فوطة كبيرة",
    petiteFouta: "فوطة صغيرة",
    chaussettes: "جوارب",
    greeting: "مرحباً *Lina Box* 👋، أود طلب علبتي المخصصة:",
    composition: "*📦 محتويات العلبة:*",
    emmaillotageLabel: "• *لفافة الأطفال:*",
    grandeFoutaLabel: "• *فوطة كبيرة:*",
    petiteFoutaLabel: "• *فوطة صغيرة:*",
    chaussettesLabel: "• *جوارب:*",
    orderTotal: "*💰 المبلغ الإجمالي:*",
    cod: "الدفع عند الاستلام",
    deliveryDetails: "*📍 معلومات التوصيل:*",
    fullName: "• *الاسم الكامل:*",
    phone: "• *الهاتف:*",
    city: "• *المدينة:*",
    address: "• *العنوان:*"
  }
};

const STATIC_TEXT_TRANSLATIONS = {
  "✨ Livraison partout au Maroc • Paiement à la livraison (COD) • Coffret complet à": { en: "✨ Delivery throughout Morocco • Cash on delivery (COD) • Complete gift box for", ar: "✨ التوصيل في جميع أنحاء المغرب • الدفع عند الاستلام • علبة هدايا كاملة بـ" },
  "• WhatsApp :": { en: "• WhatsApp:", ar: "• واتساب:" },
  "L'art d'offrir au Maroc": { en: "The art of gifting in Morocco", ar: "فن إهداء الهدايا في المغرب" },
  "Composer mon box": { en: "Build my box", ar: "صمم علبتي" },
  "Engagements": { en: "Our promises", ar: "التزاماتنا" },
  "Avis clients": { en: "Customer reviews", ar: "آراء العملاء" },
  "Créer mon coffret": { en: "Create my gift box", ar: "أنشئ علبة هدايا" },
  "🎁 Édition Cadeau Signature": { en: "🎁 Signature Gift Edition", ar: "🎁 إصدار الهدايا المميز" },
  "Composez votre coffret": { en: "Create your gift box", ar: "صمم علبة هداياك" },
  "sur mesure": { en: "your way", ar: "حسب اختيارك" },
  "Choisissez chaque pièce et sa couleur en 4 étapes simples. Visualisez votre coffret se remplir en direct dans sa boîte kraft élégante, prêt à être livré chez vous partout au Maroc.": { en: "Choose each item and its color in 4 simple steps. Watch your gift box come together in its elegant kraft box, ready for delivery anywhere in Morocco.", ar: "اختر كل قطعة ولونها في 4 خطوات بسيطة. شاهد علبة الهدايا تتجهز أمامك في علبتها الأنيقة، لتصلك أينما كنت في المغرب." },
  "Composer mon coffret — 219 DH": { en: "Build my gift box — 219 DH", ar: "صمم علبة هداياي — 219 درهم" },
  "🚚 Expédition rapide": { en: "🚚 Fast delivery", ar: "🚚 توصيل سريع" },
  "💵 Paiement à la livraison": { en: "💵 Cash on delivery", ar: "💵 الدفع عند الاستلام" },
  "Coffret 4 Pièces": { en: "4-piece gift box", ar: "علبة من 4 قطع" },
  "Ce que contient votre Lina Box": { en: "What's inside your Lina Box", ar: "محتويات علبة لينا بوكس" },
  "Emmaillotage doux (3 coloris au choix)": { en: "Soft swaddling blanket (3 colors to choose from)", ar: "لفافة أطفال ناعمة (3 ألوان للاختيار)" },
  "Grande fouta (50 × 37 cm, 4 coloris au choix)": { en: "Large fouta (50 × 37 cm, 4 colors to choose from)", ar: "فوطة كبيرة (50 × 37 سم، 4 ألوان للاختيار)" },
  "Petite fouta assortie (30 × 20 cm, 6 coloris au choix)": { en: "Matching small fouta (30 × 20 cm, 6 colors to choose from)", ar: "فوطة صغيرة متناسقة (30 × 20 سم، 6 ألوان للاختيار)" },
  "Paire de chaussettes (4 coloris au choix)": { en: "Pair of socks (4 colors to choose from)", ar: "زوج جوارب (4 ألوان للاختيار)" },
  "Emballage cadeau kraft inclus": { en: "Kraft gift packaging included", ar: "علبة هدايا كرافت مشمولة" },
  "Personnaliser →": { en: "Personalize →", ar: "خصص علبتك ←" },
  "Atelier de personnalisation": { en: "Customization studio", ar: "مساحة التخصيص" },
  "Créez votre coffret en 4 étapes": { en: "Create your gift box in 4 steps", ar: "صمم علبة هداياك في 4 خطوات" },
  "Sélectionnez la couleur de chaque article et observez votre coffret prendre forme en 3D.": { en: "Choose a color for each item and watch your gift box take shape in 3D.", ar: "اختر لون كل قطعة وشاهد علبة هداياك تتشكل ثلاثية الأبعاد." },
  "1. Emmaillotage": { en: "1. Swaddling", ar: "1. لفافة الأطفال" },
  "2. Grande fouta": { en: "2. Large fouta", ar: "2. فوطة كبيرة" },
  "3. Petite fouta": { en: "3. Small fouta", ar: "3. فوطة صغيرة" },
  "4. Chaussettes": { en: "4. Socks", ar: "4. جوارب" },
  "Coffret ouvert — En cours de composition": { en: "Box open — Choose your items", ar: "العلبة مفتوحة — اختر منتجاتك" },
  "Ouvrir le box": { en: "Open the box", ar: "افتح العلبة" },
  "Emmaillotage": { en: "Swaddling blanket", ar: "لفافة أطفال" },
  "Grande fouta": { en: "Large fouta", ar: "فوطة كبيرة" },
  "Petite fouta": { en: "Small fouta", ar: "فوطة صغيرة" },
  "Chaussettes": { en: "Socks", ar: "جوارب" },
  "Cliquez pour choisir": { en: "Click to choose", ar: "اضغط للاختيار" },
  "À choisir": { en: "Choose an item", ar: "اختر منتجاً" },
  "COFFRET CADEAU • MAROC": { en: "GIFT BOX • MOROCCO", ar: "علبة هدايا • المغرب" },
  "💡 Astuce : Cliquez directement sur un emplacement dans la boîte ou utilisez les étapes à droite.": { en: "💡 Tip: Click a slot in the box or use the steps on the right.", ar: "💡 نصيحة: اضغط على مكان داخل العلبة أو استخدم المراحل على اليمين." },
  "Sélectionnez le coloris souhaité parmi les options disponibles.": { en: "Choose your preferred color from the available options.", ar: "اختر اللون الذي تفضله من الخيارات المتاحة." },
  "← Précédent": { en: "← Previous", ar: "→ السابق" },
  "Suivant →": { en: "Next →", ar: "التالي ←" },
  "Total du coffret (4 pièces + boîte)": { en: "Gift box total (4 items + box)", ar: "مجموع العلبة (4 قطع + العلبة)" },
  "Paiement en espèces à la livraison (COD)": { en: "Cash on delivery (COD)", ar: "الدفع نقداً عند الاستلام" },
  "✓ Coffret prêt et fermé": { en: "✓ Gift box ready and closed", ar: "✓ علبة الهدايا جاهزة ومغلقة" },
  "Finaliser votre commande": { en: "Complete your order", ar: "أكمل طلبك" },
  "Vérifiez votre sélection et renseignez vos coordonnées pour la livraison COD.": { en: "Review your selections and enter your details for cash-on-delivery shipping.", ar: "راجع اختياراتك وأدخل معلوماتك للتوصيل مع الدفع عند الاستلام." },
  "Total à payer à la livraison": { en: "Total due on delivery", ar: "المبلغ الإجمالي عند الاستلام" },
  "Nom et Prénom *": { en: "Full name *", ar: "الاسم الكامل *" },
  "Téléphone / WhatsApp *": { en: "Phone / WhatsApp *", ar: "الهاتف / واتساب *" },
  "Ville *": { en: "City *", ar: "المدينة *" },
  "Adresse de livraison *": { en: "Delivery address *", ar: "عنوان التوصيل *" },
  "Modifier mes choix": { en: "Edit my selections", ar: "تعديل اختياراتي" },
  "Commander sur WhatsApp (219 DH)": { en: "Order on WhatsApp (219 DH)", ar: "اطلب عبر واتساب (219 درهم)" },
  "Pourquoi Lina Box": { en: "Why Lina Box", ar: "لماذا لينا بوكس" },
  "Une expérience pensée pour offrir sans stress": { en: "A stress-free gifting experience", ar: "تجربة إهداء سهلة ومريحة" },
  "Livraison rapide au Maroc": { en: "Fast delivery in Morocco", ar: "توصيل سريع في المغرب" },
  "Expédition sous 24h à 48h vers toutes les villes du Royaume avec suivi de colis.": { en: "Ships within 24 to 48 hours to cities across Morocco, with parcel tracking.", ar: "إرسال خلال 24 إلى 48 ساعة إلى مدن المملكة مع إمكانية تتبع الطرد." },
  "Paiement à la livraison": { en: "Cash on delivery", ar: "الدفع عند الاستلام" },
  "Vous ne payez qu'au moment où vous recevez votre coffret Lina Box entre vos mains.": { en: "Pay only when your Lina Box gift set is delivered to you.", ar: "لن تدفع إلا عند استلام علبة لينا بوكس." },
  "Coffret prêt à offrir": { en: "Gift-ready box", ar: "علبة جاهزة للإهداء" },
  "Chaque article est soigneusement plié et présenté dans notre boîte kraft signature.": { en: "Each item is carefully folded and presented in our signature kraft box.", ar: "تُطوى كل قطعة بعناية وتُقدم في علبة الكرافت المميزة." },
  "Témoignages": { en: "Testimonials", ar: "آراء العملاء" },
  "Ils ont choisi Lina Box": { en: "They chose Lina Box", ar: "اختاروا لينا بوكس" },
  "J'ai adoré pouvoir choisir chaque couleur moi-même. La boîte est arrivée à Casablanca le lendemain, super bien emballée.": { en: "I loved choosing each color myself. The box arrived in Casablanca the next day, beautifully packaged.", ar: "أعجبني أنني اخترت كل لون بنفسي. وصلت العلبة إلى الدار البيضاء في اليوم التالي بتغليف رائع." },
  "Très belle qualité des matières et présentation digne d'une boutique de luxe. Idéal pour un cadeau de naissance.": { en: "Beautiful materials and presentation worthy of a luxury boutique. Ideal for a newborn gift.", ar: "جودة رائعة وتقديم أنيق يليق بمتجر فاخر. هدية مثالية لمولود جديد." },
  "Commande simple sur WhatsApp, paiement à la livraison sans souci. Je recommande vivement Lina Box !": { en: "Ordering on WhatsApp was easy, and cash on delivery was hassle-free. I highly recommend Lina Box!", ar: "الطلب عبر واتساب سهل والدفع عند الاستلام مريح. أنصح بلينا بوكس بشدة!" },
  "Questions fréquentes": { en: "Frequently asked questions", ar: "الأسئلة الشائعة" },
  "Tout savoir avant de commander": { en: "Everything to know before ordering", ar: "كل ما تحتاج معرفته قبل الطلب" },
  "Combien coûte le coffret complet Lina Box ?": { en: "How much does the complete Lina Box cost?", ar: "كم ثمن علبة لينا بوكس الكاملة؟" },
  "Le coffret complet comprenant les 4 articles personnalisés ainsi que l'emballage cadeau kraft est au tarif unique de": { en: "The complete gift box includes 4 personalized items and kraft gift packaging, for a flat price of", ar: "تضم العلبة 4 منتجات مخصصة مع تغليف كرافت، بسعر موحد قدره" },
  "Comment fonctionne le paiement à la livraison (COD) ?": { en: "How does cash on delivery (COD) work?", ar: "كيف يعمل الدفع عند الاستلام؟" },
  "Aucun paiement en ligne n'est demandé. Une fois votre commande confirmée sur WhatsApp, vous réglez le montant de 219 DH en espèces directement auprès du livreur à la réception.": { en: "No online payment is required. Once your order is confirmed on WhatsApp, pay 219 DH in cash to the delivery person when your order arrives.", ar: "لا حاجة للدفع عبر الإنترنت. بعد تأكيد طلبك عبر واتساب، ادفع 219 درهماً نقداً لمندوب التوصيل عند الاستلام." },
  "Quels sont les délais de livraison au Maroc ?": { en: "How long does delivery take in Morocco?", ar: "ما مدة التوصيل في المغرب؟" },
  "La livraison prend généralement 24h sur Casablanca et 24h à 48h ouvrées vers les autres villes du Maroc.": { en: "Delivery usually takes 24 hours in Casablanca and 24 to 48 business hours to other Moroccan cities.", ar: "يستغرق التوصيل عادةً 24 ساعة في الدار البيضاء و24 إلى 48 ساعة عمل لباقي المدن المغربية." },
  "Boutique en ligne de coffrets cadeaux personnalisés au Maroc. Paiement à la livraison (COD).": { en: "Online shop for personalized gift boxes in Morocco. Cash on delivery (COD).", ar: "متجر إلكتروني لعلب الهدايا المخصصة في المغرب. الدفع عند الاستلام." },
  "Navigation": { en: "Navigation", ar: "التنقل" },
  "Nos engagements": { en: "Our promises", ar: "التزاماتنا" },
  "Service Client": { en: "Customer service", ar: "خدمة العملاء" },
  "WhatsApp :": { en: "WhatsApp:", ar: "واتساب:" },
  "Livraison : Partout au Maroc": { en: "Delivery: Throughout Morocco", ar: "التوصيل: في جميع أنحاء المغرب" },
  "Paiement : Cash on Delivery (COD)": { en: "Payment: Cash on delivery (COD)", ar: "الدفع: نقداً عند الاستلام" },
  "© 2026 Lina Box Maroc. Tous droits réservés.": { en: "© 2026 Lina Box Morocco. All rights reserved.", ar: "© 2026 لينا بوكس المغرب. جميع الحقوق محفوظة." },
  "Beige": { en: "Beige", ar: "بيج" },
  "Rose": { en: "Pink", ar: "وردي" },
  "Burgundy": { en: "Burgundy", ar: "عنابي" },
  "Beige (bordure beige)": { en: "Beige (beige trim)", ar: "بيج (حافة بيج)" },
  "Blanc (bordure bleue)": { en: "White (blue trim)", ar: "أبيض (حافة زرقاء)" },
  "Rose (bordure rose)": { en: "Pink (pink trim)", ar: "وردي (حافة وردية)" },
  "Bleu (bordure bleue)": { en: "Blue (blue trim)", ar: "أزرق (حافة زرقاء)" },
  "Blanc": { en: "White", ar: "أبيض" },
  "Blanc (bordure jaune)": { en: "White (yellow trim)", ar: "أبيض (حافة صفراء)" },
  "Blanc (bordure rose)": { en: "White (pink trim)", ar: "أبيض (حافة وردية)" },
  "Bleu": { en: "Blue", ar: "أزرق" }
};

const STEP_TRANSLATIONS = {
  emmaillotage: {
    title: { fr: "Choisissez votre Emmaillotage", en: "Choose your Swaddling Blanket", ar: "اختر لفافة الأطفال" },
    subtitle: { fr: "Sélectionnez la couleur souhaitée pour l'emmaillotage doux.", en: "Choose a color for the soft swaddling blanket.", ar: "اختر لون لفافة الأطفال الناعمة." }
  },
  grandeFouta: {
    title: { fr: "Choisissez la Grande Fouta 50*37cm", en: "Choose the Large Fouta 50*37cm", ar: "اختر الفوطة الكبيرة 50*37سم" },
    subtitle: { fr: "Sélectionnez la finition et la bordure de la grande fouta.", en: "Choose the finish and trim for the large fouta.", ar: "اختر لون وحافة الفوطة الكبيرة." }
  },
  petiteFouta: {
    title: { fr: "Choisissez la Petite Fouta 30*20cm", en: "Choose the Small Fouta 30*20cm", ar: "اختر الفوطة الصغيرة 30*20سم" },
    subtitle: { fr: "Sélectionnez le coloris et la bordure de la petite fouta.", en: "Choose the color and trim for the small fouta.", ar: "اختر لون وحافة الفوطة الصغيرة." }
  },
  chaussettes: {
    title: { fr: "Choisissez les Chaussettes", en: "Choose the Socks", ar: "اختر الجوارب" },
    subtitle: { fr: "Sélectionnez la paire de chaussettes assortie au coffret.", en: "Choose a pair of socks to match your gift box.", ar: "اختر زوج جوارب مناسباً لعلبة الهدايا." }
  }
};

const PLACEHOLDER_TRANSLATIONS = {
  "client-name": { en: "e.g. Salma Bennani", ar: "مثال: سلمى بناني" },
  "client-phone": { en: "e.g. 06 12 34 56 78", ar: "مثال: 06 12 34 56 78" },
  "client-city": { en: "e.g. Casablanca, Rabat, Marrakech...", ar: "مثال: الدار البيضاء، الرباط، مراكش..." },
  "client-address": { en: "Neighborhood, street, building number...", ar: "الحي، الشارع، رقم العمارة..." }
};

let currentLanguage = "fr";

const STEPS_DATA = [
  {
    key: "emmaillotage",
    shortNameKey: "emmaillotage",
    options: [
      {
        id: "beige",
        name: "Beige",
        swatch: "#EAE1D0",
        basePath: "Emmaillotage/beige"
      },
      {
        id: "rose",
        name: "Rose",
        swatch: "#F1C6CE",
        basePath: "Emmaillotage/rose"
      },
      {
        id: "burgundy",
        name: "Burgundy",
        swatch: "#B97D82",
        basePath: "Emmaillotage/burgundy"
      }
    ]
  },
  {
    key: "grandeFouta",
    shortNameKey: "grandeFouta",
    dimensions: { fr: "50 × 37 cm", en: "50 × 37 cm", ar: "50 × 37 سم" },
    options: [
      {
        id: "bordure-beige",
        name: "Beige (bordure beige)",
        swatch: "#E7DEC8",
        basePath: "Grande fouta/bordure-beige"
      },
      {
        id: "blanc-bordure-bleu",
        name: "Blanc (bordure bleue)",
        swatch: "#D8E6F2",
        basePath: "Grande fouta/blanc-bordure-bleu"
      },
      {
        id: "bordure-rose",
        name: "Rose (bordure rose)",
        swatch: "#F0C5D1",
        basePath: "Grande fouta/bordure-rose"
      },
      {
        id: "bordure-bleu-fonce",
        name: "Bleu (bordure bleue)",
        swatch: "#A9CBE8",
        basePath: "Grande fouta/bordure-bleu-fonce"
      }
    ]
  },
  {
    key: "petiteFouta",
    shortNameKey: "petiteFouta",
    dimensions: { fr: "30 × 20 cm", en: "30 × 20 cm", ar: "30 × 20 سم" },
    options: [
      {
        id: "blanc",
        name: "Blanc",
        swatch: "#F7F7F7",
        basePath: "Petite fouta/blanc"
      },
      {
        id: "bordure-jaune",
        name: "Blanc (bordure jaune)",
        swatch: "#EBD38B",
        basePath: "Petite fouta/bordure-jaune"
      },
      {
        id: "bordure-rose-clair",
        name: "Blanc (bordure rose)",
        swatch: "#F3CED9",
        basePath: "Petite fouta/bordure-rose-clair"
      },
      {
        id: "rose",
        name: "Rose",
        swatch: "#F0B6C8",
        basePath: "Petite fouta/rose"
      },
      {
        id: "bordure-bleu-clair",
        name: "Blanc (bordure bleue)",
        swatch: "#BDD9F0",
        basePath: "Petite fouta/bordure-bleu-clair"
      },
      {
        id: "bleu",
        name: "Bleu",
        swatch: "#A7CDE9",
        basePath: "Petite fouta/bleu"
      }
    ]
  },
  {
    key: "chaussettes",
    shortNameKey: "chaussettes",
    options: [
      {
        id: "beige",
        name: "Beige",
        swatch: "#E8DFCE",
        basePath: "Chaussettes/beige"
      },
      {
        id: "blanc",
        name: "Blanc",
        swatch: "#F4F5F7",
        basePath: "Chaussettes/blanc"
      },
      {
        id: "rose",
        name: "Rose",
        swatch: "#EFC6CD",
        basePath: "Chaussettes/rose"
      },
      {
        id: "bleu",
        name: "Bleu",
        swatch: "#B4CCE3",
        basePath: "Chaussettes/bleu"
      }
    ]
  }
];

const EXTENSIONS = [".png.jpeg", ".jpeg", ".png", ".jpg", ".webp", ".PNG.JPEG", ".JPEG", ".PNG", ".JPG"];
const PREFIXES = ["images/", "Images/", ""];

function buildCandidatePaths(basePath) {
  const paths = [];
  const lowerPath = basePath.toLowerCase();
  const variants = basePath === lowerPath ? [basePath] : [basePath, lowerPath];

  for (const prefix of PREFIXES) {
    for (const variant of variants) {
      for (const ext of EXTENSIONS) {
        paths.push(encodeURI(`${prefix}${variant}${ext}`));
      }
    }
  }
  return paths;
}

function loadSmartImage(imgElement, option) {
  if (option.resolvedSrc) {
    imgElement.src = option.resolvedSrc;
    imgElement.style.display = "block";
    return;
  }

  const candidates = buildCandidatePaths(option.basePath);
  let index = 0;

  imgElement.onerror = () => {
    index++;
    if (index < candidates.length) {
      imgElement.src = candidates[index];
    } else {
      imgElement.onerror = null;
      imgElement.style.display = "none";
      if (imgElement.parentElement) {
        imgElement.parentElement.style.background = `linear-gradient(135deg, ${option.swatch}, #ffffff)`;
      }
    }
  };

  imgElement.onload = () => {
    option.resolvedSrc = imgElement.src;
    imgElement.style.display = "block";
    imgElement.onerror = null;
  };

  imgElement.src = candidates[0];
}

function initBrandLogos() {
  const logoIds = ["navbar-logo-img", "lid-logo-img", "footer-logo-img"];
  const logoCandidates = [
    "images/Logo/logo.png",
    "images/Logo/logo.png.jpeg",
    "images/Logo/logo.jpeg",
    "images/Logo/logo.jpg",
    "images/Logo/logo.webp",
    "images/logo/logo.png",
    "images/logo/logo.png.jpeg"
  ];

  logoIds.forEach((id) => {
    const imgEl = document.getElementById(id);
    if (!imgEl) return;

    let idx = 0;
    imgEl.onerror = () => {
      idx++;
      if (idx < logoCandidates.length) {
        imgEl.src = encodeURI(logoCandidates[idx]);
      } else {
        imgEl.onerror = null;
        imgEl.style.display = "none";
      }
    };

    imgEl.src = encodeURI(logoCandidates[0]);
  });
}

let currentStep = 0;
let isBoxClosed = false;
const selections = [null, null, null, null];

const progressLabel = document.getElementById("progress-label");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const stepTabs = document.querySelectorAll(".step-tab");

const stepCounter = document.getElementById("step-counter");
const stepTitle = document.getElementById("step-title");
const stepSubtitle = document.getElementById("step-subtitle");
const optionsGrid = document.getElementById("options-grid");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const stepPanel = document.getElementById("step-panel");
const checkoutPanel = document.getElementById("checkout-panel");
const recapList = document.getElementById("recap-list");
const backToEditBtn = document.getElementById("back-to-edit-btn");
const orderForm = document.getElementById("order-form");

const kraftBox3d = document.getElementById("kraft-box-3d");
const stageStatus = document.getElementById("stage-status");
const toggleLidBtn = document.getElementById("toggle-lid-btn");

function t(key, values = {}) {
  let text = UI_TRANSLATIONS[currentLanguage][key] || UI_TRANSLATIONS.fr[key] || key;
  Object.entries(values).forEach(([name, value]) => {
    text = text.replace(`{${name}}`, value);
  });
  return text;
}

function getOptionName(option) {
  return STATIC_TEXT_TRANSLATIONS[option.name]?.[currentLanguage] || option.name;
}

function translateStaticText() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode;

  while ((textNode = walker.nextNode())) {
    if (textNode.parentElement.closest("script, style")) continue;
    if (textNode.sourceFrench === undefined) textNode.sourceFrench = textNode.nodeValue;

    const source = textNode.sourceFrench;
    const phrase = source.trim();
    const translated = STATIC_TEXT_TRANSLATIONS[phrase]?.[currentLanguage];
    if (!translated) {
      textNode.nodeValue = source;
      continue;
    }

    const start = source.indexOf(phrase);
    textNode.nodeValue = `${source.slice(0, start)}${translated}${source.slice(start + phrase.length)}`;
  }
}

function getInitialLanguage() {
  try {
    const savedLanguage = localStorage.getItem("lina-box-language");
    return UI_TRANSLATIONS[savedLanguage] ? savedLanguage : "fr";
  } catch {
    return "fr";
  }
}

function setLanguage(language) {
  if (!UI_TRANSLATIONS[language]) return;

  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = t("pageTitle");
  translateStaticText();

  document.querySelector(".language-switch").setAttribute("aria-label", t("languageLabel"));
  document.querySelectorAll(".language-option").forEach((button) => {
    const isActive = button.dataset.language === language;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  Object.entries(PLACEHOLDER_TRANSLATIONS).forEach(([id, translations]) => {
    const input = document.getElementById(id);
    if (!input) return;
    if (!input.dataset.sourcePlaceholder) input.dataset.sourcePlaceholder = input.placeholder;
    input.placeholder = translations[language] || input.dataset.sourcePlaceholder;
  });

  renderStep();
  updateProgress();
  updateBoxSlots();
  setLidState(isBoxClosed);
  if (!checkoutPanel.classList.contains("hidden")) renderRecap();

  try {
    localStorage.setItem("lina-box-language", language);
  } catch {
    // Language changes still work when browser storage is unavailable.
  }
}

function init() {
  initBrandLogos();
  bindEvents();
  setLanguage(getInitialLanguage());
}

function bindEvents() {
  document.querySelectorAll(".language-option").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  stepTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetStep = Number(tab.dataset.step);
      openBoxForEditing(targetStep);
    });
  });

  document.querySelectorAll(".box-slot").forEach((slot) => {
    slot.addEventListener("click", () => {
      const targetStep = Number(slot.dataset.step);
      openBoxForEditing(targetStep);
    });
  });

  prevBtn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      renderStep();
      updateBoxSlots();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentStep < STEPS_DATA.length - 1) {
      currentStep++;
      renderStep();
      updateBoxSlots();
    } else if (isAllSelected()) {
      closeBoxAndShowCheckout();
    }
  });

  toggleLidBtn.addEventListener("click", () => {
    setLidState(!isBoxClosed);
  });

  backToEditBtn.addEventListener("click", () => {
    openBoxForEditing(0);
  });

  orderForm.addEventListener("submit", handleWhatsAppSubmit);
}

function isAllSelected() {
  return selections.every((item) => item !== null);
}

function renderStep() {
  const stepObj = STEPS_DATA[currentStep];
  const stepText = STEP_TRANSLATIONS[stepObj.key];
  stepCounter.textContent = t("stepCount", { current: currentStep + 1, total: STEPS_DATA.length });
  stepTitle.textContent = stepText.title[currentLanguage];
  stepSubtitle.textContent = stepText.subtitle[currentLanguage];

  stepTabs.forEach((tab, idx) => {
    tab.classList.toggle("active", idx === currentStep);
    tab.classList.toggle("completed", selections[idx] !== null);
  });

  optionsGrid.innerHTML = "";
  stepObj.options.forEach((option) => {
    const isSelected = selections[currentStep]?.id === option.id;
    const card = document.createElement("button");
    card.type = "button";
    card.className = `option-card ${isSelected ? "selected" : ""}`;

    const thumbDiv = document.createElement("div");
    thumbDiv.className = "option-thumb";

    const img = document.createElement("img");
    const optionName = getOptionName(option);
    img.alt = `${t(stepObj.shortNameKey)} - ${optionName}`;
    loadSmartImage(img, option);
    thumbDiv.appendChild(img);

    const infoDiv = document.createElement("div");
    infoDiv.className = "option-info";
    infoDiv.innerHTML = `
      <span class="color-dot" style="background-color: ${option.swatch};"></span>
      <span class="option-name">${optionName}</span>
    `;

    card.appendChild(thumbDiv);
    card.appendChild(infoDiv);

    if (stepObj.dimensions) {
      const dimensionsLabel = document.createElement("span");
      dimensionsLabel.className = "option-dimensions";
      dimensionsLabel.textContent = stepObj.dimensions[currentLanguage];
      card.appendChild(dimensionsLabel);
    }

    card.addEventListener("click", () => {
      selectOption(currentStep, option);
    });

    optionsGrid.appendChild(card);
  });

  prevBtn.disabled = currentStep === 0;
  prevBtn.textContent = t("previous");

  if (currentStep === STEPS_DATA.length - 1) {
    nextBtn.textContent = t("finish");
    nextBtn.disabled = !isAllSelected();
  } else {
    nextBtn.textContent = t("next");
    nextBtn.disabled = false;
  }
}

function selectOption(stepIdx, option) {
  selections[stepIdx] = option;
  renderStep();
  updateProgress();
  updateBoxSlots();
}

function updateProgress() {
  const count = selections.filter(Boolean).length;
  const percent = Math.round((count / STEPS_DATA.length) * 100);
  progressLabel.textContent = t("progress", { count, total: STEPS_DATA.length });
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
}

function updateBoxSlots() {
  STEPS_DATA.forEach((step, idx) => {
    const slotEl = document.getElementById(`slot-${idx}`);
    const emptyEl = slotEl.querySelector(".slot-empty");
    const filledEl = slotEl.querySelector(".slot-filled");
    const imgEl = document.getElementById(`slot-img-${idx}`);
    const labelEl = document.getElementById(`slot-label-${idx}`);

    slotEl.classList.toggle("active-slot", idx === currentStep && !isBoxClosed);

    const chosen = selections[idx];
    if (chosen) {
      slotEl.classList.add("has-item");
      emptyEl.classList.add("hidden");
      filledEl.classList.remove("hidden");
      loadSmartImage(imgEl, chosen);
      labelEl.textContent = `${t(step.shortNameKey)} • ${getOptionName(chosen)}`;
    } else {
      slotEl.classList.remove("has-item");
      emptyEl.classList.remove("hidden");
      filledEl.classList.add("hidden");
    }
  });
}

function setLidState(closed) {
  isBoxClosed = closed;
  kraftBox3d.classList.toggle("is-closed", closed);

  if (closed) {
    stageStatus.textContent = t("closed");
    toggleLidBtn.textContent = t("openBox");
    toggleLidBtn.classList.remove("hidden");
  } else {
    stageStatus.textContent = isAllSelected() ? t("openEditing") : t("openComposing");
    toggleLidBtn.textContent = t("closeBox");
    if (isAllSelected()) {
      toggleLidBtn.classList.remove("hidden");
    } else {
      toggleLidBtn.classList.add("hidden");
    }
  }
  updateBoxSlots();
}

function closeBoxAndShowCheckout() {
  if (!isAllSelected()) return;

  renderRecap();

  stepPanel.classList.add("hidden");
  checkoutPanel.classList.remove("hidden");

  setLidState(true);
}

function renderRecap() {
  recapList.innerHTML = STEPS_DATA.map((step, idx) => `
    <div class="recap-item">
      <span>${t(step.shortNameKey)}</span>
      <strong>${getOptionName(selections[idx])}</strong>
    </div>
  `).join("");
}

function openBoxForEditing(targetStep = 0) {
  currentStep = targetStep;
  checkoutPanel.classList.add("hidden");
  stepPanel.classList.remove("hidden");

  setLidState(false);
  renderStep();
}

function handleWhatsAppSubmit(e) {
  e.preventDefault();

  const clientName = document.getElementById("client-name").value.trim();
  const clientPhone = document.getElementById("client-phone").value.trim();
  const clientCity = document.getElementById("client-city").value.trim();
  const clientAddress = document.getElementById("client-address").value.trim();

  if (!clientName || !clientPhone || !clientCity || !clientAddress) {
    alert(t("alertRequired"));
    return;
  }

  const payload = {
    name: clientName,
    phone: clientPhone,
    city: clientCity,
    address: clientAddress,
    emmaillotage: getOptionName(selections[0]),
    grandeFouta: getOptionName(selections[1]),
    petiteFouta: getOptionName(selections[2]),
    chaussettes: getOptionName(selections[3]),
    price: BOX_PRICE_DH
  };

  if (GOOGLE_SCRIPT_URL) {
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).catch((err) => console.error("Erreur Sheet:", err));
  }

  const messageLines = [
    t("greeting"),
    "",
    t("composition"),
    `${t("emmaillotageLabel")} ${getOptionName(selections[0])}`,
    `${t("grandeFoutaLabel")} ${getOptionName(selections[1])}`,
    `${t("petiteFoutaLabel")} ${getOptionName(selections[2])}`,
    `${t("chaussettesLabel")} ${getOptionName(selections[3])}`,
    "",
    `${t("orderTotal")} ${BOX_PRICE_DH} DH (${t("cod")})`,
    "",
    t("deliveryDetails"),
    `${t("fullName")} ${clientName}`,
    `${t("phone")} ${clientPhone}`,
    `${t("city")} ${clientCity}`,
    `${t("address")} ${clientAddress}`
  ];

  const encodedMessage = encodeURIComponent(messageLines.join("\n"));
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  window.open(whatsappUrl, "_blank");
}

document.addEventListener("DOMContentLoaded", init);
