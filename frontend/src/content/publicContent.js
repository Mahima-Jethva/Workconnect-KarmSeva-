export const languageOptions = [
  { value: "en", shortLabel: "EN", label: "English" },
  { value: "hi", shortLabel: "हि", label: "हिंदी" },
  { value: "mr", shortLabel: "म", label: "मराठी" },
];

export const serviceCatalog = [
  {
    key: "plumber",
    emoji: "🔧",
    labels: { en: "Plumber", hi: "प्लंबर", mr: "प्लंबर" },
  },
  {
    key: "electrician",
    emoji: "⚡",
    labels: { en: "Electrician", hi: "इलेक्ट्रीशियन", mr: "इलेक्ट्रीशियन" },
  },
  {
    key: "carpenter",
    emoji: "🪚",
    labels: { en: "Carpenter", hi: "बढ़ई", mr: "सुतार" },
  },
  {
    key: "ac repair",
    emoji: "❄️",
    labels: { en: "AC Repair", hi: "एसी रिपेयर", mr: "एसी दुरुस्ती" },
  },
  {
    key: "painter",
    emoji: "🎨",
    labels: { en: "Painter", hi: "पेंटर", mr: "रंगारी" },
  },
  {
    key: "mason",
    emoji: "🧱",
    labels: { en: "Mason", hi: "मिस्त्री", mr: "गवंडी" },
  },
  {
    key: "welder",
    emoji: "🛠️",
    labels: { en: "Welder", hi: "वेल्डर", mr: "वेल्डर" },
  },
  {
    key: "gardener",
    emoji: "🌿",
    labels: { en: "Gardener", hi: "माली", mr: "माळी" },
  },
  {
    key: "security guard",
    emoji: "🛡️",
    labels: { en: "Security Guard", hi: "सिक्योरिटी गार्ड", mr: "सुरक्षा रक्षक" },
  },
  {
    key: "house cleaner",
    emoji: "✨",
    labels: { en: "House Cleaner", hi: "हाउस क्लीनर", mr: "घर साफसफाई" },
  },
];

export const publicContent = {
  en: {
    nav: {
      brand: "KarmSeva",
      home: "Home",
      workers: "Find Workers",
      about: "About",
      login: "Login",
      language: "Language",
    },
    home: {
      badge: "Verified & Trusted Professionals",
      title: "Trusted Professional Services",
      subtitle: "Connect with verified local workers for your household needs.",
      searchPlaceholder: "Search by category...",
      searchButton: "Search",
      popularTitle: "Popular Services",
      viewAll: "View All Services",
      stepsTitle: "How It Works",
      steps: [
        {
          number: "1",
          title: "Search",
          description: "Find verified professionals based on your specific needs and location.",
        },
        {
          number: "2",
          title: "Connect",
          description: "Send a connection request to discuss your job details and pricing.",
        },
        {
          number: "3",
          title: "Hire",
          description: "Chat, finalize terms, and get your job done reliably and safely.",
        },
      ],
      workerTitle: "Are you a professional worker?",
      workerText:
        "Join KarmSeva for steady jobs, build your reputation, and grow your income with verified clients.",
      workerButton: "Register as a Worker",
      footerBrand: "KarmSeva",
      footerText:
        "Connecting verified professional workers with households across India safely and reliably.",
      footerPlatformTitle: "Platform",
      footerPlatformLinks: [
        { label: "Home", to: "/" },
        { label: "About Us", to: "/about" },
        { label: "Find Workers", to: "/workers" },
      ],
      footerWorkerTitle: "For Workers",
      footerWorkerLinks: [
        { label: "Register as Worker", to: "/worker-register" },
        { label: "Worker Login", to: "/choose-login" },
      ],
      footerContactTitle: "Contact",
      footerContacts: ["support@karmseva.in", "1800-123-4567"],
      copyright: "© 2026 KarmSeva India. All rights reserved.",
    },
    about: {
      heroTitle: "About KarmSeva",
      heroText:
        "We bridge the gap between skilled professionals and households across India, building trust through verification.",
      missionTitle: "Our Mission",
      cards: [
        {
          title: "Verified Professionals",
          description:
            "Every worker on our platform undergoes identity verification including Aadhaar and PAN card checks before they can connect with users.",
        },
        {
          title: "Trusted Community",
          description:
            "We connect verified users with verified workers, ensuring a safe and trustworthy environment for both parties.",
        },
        {
          title: "Privacy & Safety",
          description:
            "Admin accounts stay hidden from workers and users while verification and account reviews are handled securely behind the scenes.",
        },
        {
          title: "Quality Assured",
          description:
            "From search to connection, we focus on a clean, reliable experience that makes service hiring simple and professional.",
        },
      ],
    },
    loginChoice: {
      title: "Welcome to KarmSeva",
      subtitle: "Choose your account type to continue",
      userTitle: "Looking for Services",
      userTagline: "Hire verified professionals",
      userDescription:
        "Find plumbers, electricians, carpenters, and more. Safe, verified, and reliable.",
      userButton: "User Login",
      userLinkLead: "New here?",
      userLinkAction: "Create an account",
      workerTitle: "I am a Professional",
      workerTagline: "Find jobs and clients",
      workerDescription:
        "Offer your services to verified households. Build your reputation and earn more.",
      workerButton: "Worker Login",
      workerLinkLead: "New here?",
      workerLinkAction: "Register as a worker",
    },
    workers: {
      title: "Find Workers",
      subtitle: "Browse verified professionals ready to help you",
      searchPlaceholder: "Search workers...",
      allCategories: "All Categories",
      minPrice: "Min price (₹/hr)",
      maxPrice: "Max price (₹/hr)",
      searchButton: "Search Workers",
      reset: "Reset",
      loading: "Loading verified workers...",
      emptyTitle: "No verified workers found",
      emptyText: "Try adjusting your search filters",
      verifiedBy: "Verified by KarmSeva",
      experience: "Experience",
      skills: "Skills",
      hourlyRate: "Hourly rate",
      connect: "Login to Connect",
      priceOnRequest: "On request",
      notProvided: "Not provided",
      years: "years",
    },
  },
  hi: {
    nav: {
      brand: "KarmSeva",
      home: "होम",
      workers: "वर्कर खोजें",
      about: "हमारे बारे में",
      login: "लॉगिन",
      language: "भाषा",
    },
    home: {
      badge: "सत्यापित और भरोसेमंद प्रोफेशनल्स",
      title: "विश्वसनीय प्रोफेशनल सेवाएं",
      subtitle: "अपने घर के कामों के लिए सत्यापित लोकल वर्कर्स से जुड़ें।",
      searchPlaceholder: "कैटेगरी से खोजें...",
      searchButton: "खोजें",
      popularTitle: "लोकप्रिय सेवाएं",
      viewAll: "सभी सेवाएं देखें",
      stepsTitle: "यह कैसे काम करता है",
      steps: [
        {
          number: "1",
          title: "खोजें",
          description: "अपनी जरूरत और लोकेशन के अनुसार सत्यापित प्रोफेशनल्स खोजें।",
        },
        {
          number: "2",
          title: "कनेक्ट करें",
          description: "काम और कीमत पर बात करने के लिए कनेक्शन रिक्वेस्ट भेजें।",
        },
        {
          number: "3",
          title: "हायर करें",
          description: "चैट करें, शर्तें तय करें और काम सुरक्षित तरीके से पूरा करें।",
        },
      ],
      workerTitle: "क्या आप प्रोफेशनल वर्कर हैं?",
      workerText:
        "WorkConnect से जुड़कर नियमित काम, सत्यापित क्लाइंट्स और बेहतर पहचान पाएं।",
      workerButton: "वर्कर के रूप में रजिस्टर करें",
      footerBrand: "WorkConnect",
      footerText:
        "भारत भर में सत्यापित वर्कर्स और घरों को सुरक्षित और भरोसेमंद तरीके से जोड़ते हैं।",
      footerPlatformTitle: "प्लेटफॉर्म",
      footerPlatformLinks: [
        { label: "होम", to: "/" },
        { label: "हमारे बारे में", to: "/about" },
        { label: "वर्कर खोजें", to: "/workers" },
      ],
      footerWorkerTitle: "वर्कर्स के लिए",
      footerWorkerLinks: [
        { label: "वर्कर रजिस्टर", to: "/worker-register" },
        { label: "वर्कर लॉगिन", to: "/choose-login" },
      ],
      footerContactTitle: "संपर्क",
      footerContacts: ["support@KarmSeva.in", "1800-123-4567"],
      copyright: "© 2026 KarmSeva India. सर्वाधिकार सुरक्षित।",
    },
    about: {
      heroTitle: "KarmSeva के बारे में",
      heroText:
        "हम भारत भर में कुशल प्रोफेशनल्स और घरों के बीच की दूरी को भरोसेमंद सत्यापन के साथ कम करते हैं।",
      missionTitle: "हमारा मिशन",
      cards: [
        {
          title: "सत्यापित प्रोफेशनल्स",
          description:
            "हर वर्कर की पहचान आधार और पैन कार्ड जैसे दस्तावेजों से जांची जाती है।",
        },
        {
          title: "भरोसेमंद कम्युनिटी",
          description: "हम सत्यापित यूजर्स और सत्यापित वर्कर्स को सुरक्षित तरीके से जोड़ते हैं।",
        },
        {
          title: "प्राइवेसी और सेफ्टी",
          description:
            "एडमिन अकाउंट छिपा रहता है, लेकिन पूरी वेरिफिकेशन प्रक्रिया कंपनी द्वारा सुरक्षित रूप से संभाली जाती है।",
        },
        {
          title: "क्वालिटी अनुभव",
          description: "सर्च से कनेक्शन तक हर स्टेप को सरल, साफ और प्रोफेशनल रखा गया है।",
        },
      ],
    },
    loginChoice: {
      title: "WorkConnect में आपका स्वागत है",
      subtitle: "आगे बढ़ने के लिए अपना अकाउंट प्रकार चुनें",
      userTitle: "सेवाएं चाहिए",
      userTagline: "सत्यापित प्रोफेशनल्स हायर करें",
      userDescription: "प्लंबर, इलेक्ट्रीशियन, बढ़ई और अन्य सेवाएं सुरक्षित तरीके से पाएं।",
      userButton: "यूजर लॉगिन",
      userLinkLead: "नए हैं?",
      userLinkAction: "अकाउंट बनाएं",
      workerTitle: "मैं प्रोफेशनल हूं",
      workerTagline: "काम और क्लाइंट्स पाएं",
      workerDescription: "सत्यापित घरों तक पहुंचें, अपनी पहचान बनाएं और कमाई बढ़ाएं।",
      workerButton: "वर्कर लॉगिन",
      workerLinkLead: "नए हैं?",
      workerLinkAction: "वर्कर रजिस्टर करें",
    },
    workers: {
      title: "वर्कर खोजें",
      subtitle: "आपकी मदद के लिए तैयार सत्यापित प्रोफेशनल्स देखें",
      searchPlaceholder: "वर्कर खोजें...",
      allCategories: "सभी कैटेगरी",
      minPrice: "न्यूनतम कीमत (₹/घंटा)",
      maxPrice: "अधिकतम कीमत (₹/घंटा)",
      searchButton: "वर्कर खोजें",
      reset: "रीसेट",
      loading: "सत्यापित वर्कर्स लोड हो रहे हैं...",
      emptyTitle: "कोई सत्यापित वर्कर नहीं मिला",
      emptyText: "फिल्टर बदलकर फिर प्रयास करें",
      verifiedBy: "WorkConnect द्वारा सत्यापित",
      experience: "अनुभव",
      skills: "स्किल्स",
      hourlyRate: "प्रति घंटा रेट",
      connect: "कनेक्ट करने के लिए लॉगिन करें",
      priceOnRequest: "डिमांड पर",
      notProvided: "उपलब्ध नहीं",
      years: "साल",
    },
  },
  mr: {
    nav: {
      brand: "WorkConnect",
      home: "होम",
      workers: "वर्कर्स शोधा",
      about: "माहिती",
      login: "लॉगिन",
      language: "भाषा",
    },
    home: {
      badge: "सत्यापित आणि विश्वासू प्रोफेशनल्स",
      title: "विश्वासार्ह प्रोफेशनल सेवा",
      subtitle: "घरगुती कामांसाठी सत्यापित स्थानिक वर्कर्सशी जोडा.",
      searchPlaceholder: "कॅटेगरीनुसार शोधा...",
      searchButton: "शोधा",
      popularTitle: "लोकप्रिय सेवा",
      viewAll: "सर्व सेवा पहा",
      stepsTitle: "हे कसे काम करते",
      steps: [
        {
          number: "1",
          title: "शोधा",
          description: "आपल्या गरजा आणि ठिकाणानुसार सत्यापित प्रोफेशनल्स शोधा.",
        },
        {
          number: "2",
          title: "जोडा",
          description: "काम आणि किमतीवर चर्चा करण्यासाठी कनेक्शन विनंती पाठवा.",
        },
        {
          number: "3",
          title: "हायर करा",
          description: "चॅट करा, अटी ठरवा आणि काम सुरक्षितपणे पूर्ण करा.",
        },
      ],
      workerTitle: "तुम्ही प्रोफेशनल वर्कर आहात का?",
      workerText:
        "KarmSeva मध्ये सामील व्हा आणि नियमित काम, सत्यापित ग्राहक आणि वाढीची संधी मिळवा.",
      workerButton: "KarmSeva",
      footerText:
        "भारतभरातील सत्यापित वर्कर्स आणि घरांना सुरक्षित व विश्वासार्हरीत्या जोडतो.",
      footerPlatformTitle: "प्लॅटफॉर्म",
      footerPlatformLinks: [
        { label: "होम", to: "/" },
        { label: "माहिती", to: "/about" },
        { label: "वर्कर्स शोधा", to: "/workers" },
      ],
      footerWorkerTitle: "वर्कर्ससाठी",
      footerWorkerLinks: [
        { label: "वर्कर नोंदणी", to: "/worker-register" },
        { label: "वर्कर लॉगिन", to: "/choose-login" },
      ],
      footerContactTitle: "संपर्क",
      footerContacts: ["support@karmseva.in", "1800-123-4567"],
      copyright: "© 2026 KarmSeva India. सर्व हक्क राखीव.",
    },
    about: {
      heroTitle: "KarmSeva बद्दल",
      heroText:
        "आम्ही कुशल प्रोफेशनल्स आणि घरांमधील अंतर विश्वासार्ह सत्यापनाच्या मदतीने कमी करतो.",
      missionTitle: "आमचे ध्येय",
      cards: [
        {
          title: "सत्यापित प्रोफेशनल्स",
          description: "प्रत्येक वर्करची आधार आणि पॅन सारख्या कागदपत्रांद्वारे पडताळणी केली जाते.",
        },
        {
          title: "विश्वासू समुदाय",
          description: "आम्ही सत्यापित युजर्सना सत्यापित वर्कर्सशी सुरक्षितपणे जोडतो.",
        },
        {
          title: "प्रायव्हसी आणि सुरक्षा",
          description:
            "अॅडमिन अकाउंट दिसत नाही, पण सर्व पडताळणी प्रक्रिया कंपनीकडून सुरक्षितरीत्या हाताळली जाते.",
        },
        {
          title: "गुणवत्तापूर्ण अनुभव",
          description: "शोधापासून कनेक्शनपर्यंत प्रत्येक टप्पा साधा, स्वच्छ आणि प्रोफेशनल ठेवला आहे.",
        },
      ],
    },
    loginChoice: {
      title: "KarmSeva मध्ये स्वागत आहे",
      subtitle: "पुढे जाण्यासाठी तुमचा अकाउंट प्रकार निवडा",
      userTitle: "सेवा हवी आहे",
      userTagline: "सत्यापित प्रोफेशनल्स हायर करा",
      userDescription: "प्लंबर, इलेक्ट्रीशियन, सुतार आणि इतर सेवा सुरक्षितपणे शोधा.",
      userButton: "युजर लॉगिन",
      userLinkLead: "नवे आहात?",
      userLinkAction: "अकाउंट तयार करा",
      workerTitle: "मी प्रोफेशनल आहे",
      workerTagline: "काम आणि ग्राहक मिळवा",
      workerDescription: "सत्यापित घरांपर्यंत पोहोचा, तुमची ओळख वाढवा आणि कमाई वाढवा.",
      workerButton: "वर्कर लॉगिन",
      workerLinkLead: "नवे आहात?",
      workerLinkAction: "वर्कर नोंदणी करा",
    },
    workers: {
      title: "वर्कर्स शोधा",
      subtitle: "मदतीसाठी तयार असलेले सत्यापित प्रोफेशनल्स पाहा",
      searchPlaceholder: "वर्कर्स शोधा...",
      allCategories: "सर्व कॅटेगरी",
      minPrice: "किमान दर (₹/तास)",
      maxPrice: "कमाल दर (₹/तास)",
      searchButton: "वर्कर्स शोधा",
      reset: "रीसेट",
      loading: "सत्यापित वर्कर्स लोड होत आहेत...",
      emptyTitle: "सत्यापित वर्कर सापडले नाहीत",
      emptyText: "फिल्टर बदलून पुन्हा प्रयत्न करा",
      verifiedBy: "WorkConnect कडून सत्यापित",
      experience: "अनुभव",
      skills: "स्किल्स",
      hourlyRate: "प्रति तास दर",
      connect: "कनेक्ट करण्यासाठी लॉगिन करा",
      priceOnRequest: "विचारून",
      notProvided: "माहिती नाही",
      years: "वर्षे",
    },
  },
};
