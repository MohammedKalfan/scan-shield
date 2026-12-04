export type LanguageCode = 'en' | 'hi' | 'bn' | 'mr' | 'te';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  englishName: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', englishName: 'English', nativeName: 'English' },
  { code: 'hi', name: 'हिन्दी (Hindi)', englishName: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', name: 'বাংলা (Bengali)', englishName: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'मराठी (Marathi)', englishName: 'Marathi', nativeName: 'मराठी' },
  { code: 'te', name: 'తెలుగు (Telugu)', englishName: 'Telugu', nativeName: 'తెలుగు' },
];

export const LANGUAGE_STORE = 'scamshield.language';

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}

export type RuleFlagId =
  | 'urgency'
  | 'otp'
  | 'kyc'
  | 'upi'
  | 'prize'
  | 'bank_details'
  | 'shortener'
  | 'apk_link'
  | 'bad_tld'
  | 'ip_address'
  | 'official_impersonation'
  | 'random_domain'
  | 'callback_scam'
  | 'remote_access';

export interface UiStrings {
  tagline: string;
  emergencyBtn: string;
  aiSettings: string;
  quickDemo: string;
  inputSource: string;
  helplineTitle: string;
  helplineBody: string;
  noRecentScans: string;
  tabText: string;
  tabUrl: string;
  tabImage: string;
  textPlaceholder: string;
  urlPlaceholder: string;
  uploadPrompt: string;
  uploadHint: string;
  maskWarning: string;
  scanNow: string;
  analysing: string;
  offlineHint: string;
  resultsTitle: string;
  verdictLabel: string;
  verdictSafe: string;
  verdictSuspicious: string;
  verdictHigh: string;
  verifiedByAi: string;
  riskScore: string;
  aiAnalysisTitle: string;
  noExplanation: string;
  redFlagsTitle: string;
  noneBadge: string;
  noFlagsText: string;
  whatToDoNext: string;
  reportBannerBefore: string;
  reportBannerOr: string;
  reportBannerAfter: string;
  downloadEvidence: string;
  printPdf: string;
  evidenceTitle: string;
  evidenceSubtitle: string;
  evidenceTimestamp: string;
  evidenceVerdict: string;
  evidenceScore: string;
  evidenceContent: string;
  evidenceRedFlags: string;
  evidenceNextSteps: string;
  evidenceFooter: string;
  emergencyModalTitle: string;
  emergencyModalSubtitle: string;
  emergencyStep1Title: string;
  emergencyStep1Desc: string;
  emergencyStep2Title: string;
  emergencyStep2Desc: string;
  emergencyStep3Title: string;
  emergencyStep3Desc: string;
  call1930Now: string;
  openCybercrimePortal: string;
  close: string;
  recentScans: string;
  screenshotNoKeyError: string;
  disclaimer: string;
}

export const UI_STRINGS: Record<LanguageCode, UiStrings> = {
  en: {
    tagline: 'Threat & Scam Analysis Console',
    emergencyBtn: 'Report / 1930',
    aiSettings: 'Settings',
    quickDemo: 'Sample Cases',
    inputSource: 'Input Source',
    helplineTitle: '1930 Cyber Helpline',
    helplineBody: 'If money was debited or an OTP was shared, report immediately within the Golden Hour to freeze fraudulent transfers.',
    noRecentScans: 'No scans recorded yet.',
    tabText: 'Message / SMS',
    tabUrl: 'URL',
    tabImage: 'Screenshot',
    textPlaceholder: 'Paste SMS, WhatsApp, or email text for inspection...',
    urlPlaceholder: 'https://example.com/...',
    uploadPrompt: 'Select screenshot image to inspect',
    uploadHint: 'PNG, JPG, WEBP',
    maskWarning: 'Mask OTPs or bank account numbers before uploading.',
    scanNow: 'Analyze',
    analysing: 'Analyzing...',
    offlineHint: 'Offline rule engine active. Configure a Gemini API key in Settings for AI inspection.',
    resultsTitle: 'Analysis Report',
    verdictLabel: 'Verdict',
    verdictSafe: 'Safe',
    verdictSuspicious: 'Suspicious',
    verdictHigh: 'High Risk',
    verifiedByAi: 'Verified by AI analysis',
    riskScore: 'Risk score',
    aiAnalysisTitle: 'AI plain-English analysis',
    noExplanation: 'No explanation provided.',
    redFlagsTitle: 'Red Flags Found',
    noneBadge: 'None',
    noFlagsText: 'No classic scam patterns were found. Stay alert anyway — new tricks appear every day.',
    whatToDoNext: 'What To Do Next',
    reportBannerBefore: 'Report cyber fraud at',
    reportBannerOr: 'or call',
    reportBannerAfter: '(National Cyber Crime Helpline).',
    downloadEvidence: 'Download Evidence Card',
    printPdf: 'Print / Save PDF',
    evidenceTitle: 'SCAMSHIELD CYBERCRIME EVIDENCE CARD',
    evidenceSubtitle: 'Prepared for Citizen Cyber Fraud Reporting (cybercrime.gov.in / 1930)',
    evidenceTimestamp: 'Timestamp',
    evidenceVerdict: 'Verdict',
    evidenceScore: 'Risk Score',
    evidenceContent: 'Masked Message / URL',
    evidenceRedFlags: 'Red Flags Found',
    evidenceNextSteps: 'Recommended Next Steps',
    evidenceFooter: 'Generated locally by ScamShield • Sensitive numbers masked for privacy • Report at cybercrime.gov.in or dial 1930',
    emergencyModalTitle: 'Cyber Fraud Emergency Response',
    emergencyModalSubtitle: 'Act fast within the Golden Hour to block fraudulent transfers and preserve proof.',
    emergencyStep1Title: '1. Freeze Bank / UPI Immediately',
    emergencyStep1Desc: 'Call your bank helpline or open your banking/UPI app to block your debit card, credit card, or UPI ID right away.',
    emergencyStep2Title: '2. Do Not Delete Evidence',
    emergencyStep2Desc: 'Keep the original SMS, WhatsApp chat, call log, URL, screenshot, and transaction UTR number. Download your Evidence Card first.',
    emergencyStep3Title: '3. Call 1930 & File Online',
    emergencyStep3Desc: 'Dial 1930 (National Cyber Crime Helpline) immediately and submit your complaint with screenshots at cybercrime.gov.in.',
    call1930Now: 'Call 1930 Helpline',
    openCybercrimePortal: 'Report at cybercrime.gov.in',
    close: 'Close',
    recentScans: 'Recent Scans',
    screenshotNoKeyError: 'Add a Gemini API key in Settings to read screenshots with AI. Rule-engine limits apply to images.',
    disclaimer: 'ScamShield gives guidance, not legal advice. It can miss new scam patterns — always double-check with your bank or the official app. Report cyber fraud at cybercrime.gov.in or call 1930.',
  },
  hi: {
    tagline: 'स्कैम और खतरा विश्लेषण कंसोल',
    emergencyBtn: 'रिपोर्ट / 1930',
    aiSettings: 'सेटिंग्स',
    quickDemo: 'नमूना मामले',
    inputSource: 'इनपुट स्रोत',
    helplineTitle: '1930 साइबर हेल्पलाइन',
    helplineBody: 'यदि पैसे कट गए हैं या OTP साझा हो गया है, तो लेनदेन रोकने के लिए तुरंत 1930 पर रिपोर्ट करें।',
    noRecentScans: 'अभी तक कोई स्कैन दर्ज नहीं है।',
    tabText: 'संदेश / SMS',
    tabUrl: 'URL',
    tabImage: 'स्क्रीनशॉट',
    textPlaceholder: 'जांच के लिए संदिग्ध SMS, WhatsApp या ईमेल टेक्स्ट यहाँ पेस्ट करें...',
    urlPlaceholder: 'https://example.com/...',
    uploadPrompt: 'जांच के लिए स्क्रीनशॉट चुनें',
    uploadHint: 'PNG, JPG, WEBP',
    maskWarning: 'अपलोड करने से पहले OTP या बैंक खाता संख्या छुपा दें।',
    scanNow: 'विश्लेषण करें',
    analysing: 'विश्लेषण हो रहा है...',
    offlineHint: 'ऑफ़लाइन नियम इंजन सक्रिय है। AI जांच के लिए सेटिंग्स में Gemini API कुंजी जोड़ें।',
    resultsTitle: 'विश्लेषण रिपोर्ट',
    verdictLabel: 'निर्णय',
    verdictSafe: 'सुरक्षित',
    verdictSuspicious: 'संदिग्ध',
    verdictHigh: 'उच्च जोखिम',
    verifiedByAi: 'AI विश्लेषण द्वारा सत्यापित',
    riskScore: 'जोखिम स्कोर',
    aiAnalysisTitle: 'AI सरल भाषा में विश्लेषण',
    noExplanation: 'कोई विवरण उपलब्ध नहीं है।',
    redFlagsTitle: 'मिले खतरे के संकेत',
    noneBadge: 'कोई नहीं',
    noFlagsText: 'कोई सामान्य स्कैम पैटर्न नहीं मिला। फिर भी सतर्क रहें — हर दिन नए तरीके आते हैं।',
    whatToDoNext: 'आगे क्या करें',
    reportBannerBefore: 'साइबर धोखाधड़ी की रिपोर्ट करें:',
    reportBannerOr: 'या कॉल करें',
    reportBannerAfter: '(राष्ट्रीय साइबर अपराध हेल्पलाइन)।',
    downloadEvidence: 'साक्ष्य कार्ड डाउनलोड करें',
    printPdf: 'प्रिंट / PDF सहेजें',
    evidenceTitle: 'SCAMSHIELD साइबर अपराध साक्ष्य कार्ड',
    evidenceSubtitle: 'साइबर धोखाधड़ी शिकायत के लिए तैयार (cybercrime.gov.in / 1930)',
    evidenceTimestamp: 'समय (Timestamp)',
    evidenceVerdict: 'निर्णय',
    evidenceScore: 'जोखिम स्कोर',
    evidenceContent: 'मास्क किया गया संदेश / URL',
    evidenceRedFlags: 'मिले खतरे के संकेत',
    evidenceNextSteps: 'अगले सुरक्षा कदम',
    evidenceFooter: 'ScamShield द्वारा तैयार • गोपनीयता के लिए संवेदनशील नंबर मास्क किए गए • cybercrime.gov.in या 1930 पर रिपोर्ट करें',
    emergencyModalTitle: 'साइबर धोखाधड़ी आपातकालीन सहायता',
    emergencyModalSubtitle: 'पैसे रोकने और सबूत सुरक्षित रखने के लिए तुरंत कदम उठाएं।',
    emergencyStep1Title: '1. बैंक / UPI तुरंत फ्रीज़ करें',
    emergencyStep1Desc: 'अपना कार्ड, नेटबैंकिंग या UPI ID ब्लॉक करने के लिए तुरंत बैंक हेल्पलाइन पर कॉल करें या आधिकारिक ऐप का उपयोग करें।',
    emergencyStep2Title: '2. कोई भी सबूत न मिटाएं',
    emergencyStep2Desc: 'SMS, WhatsApp चैट, कॉल लॉग, लिंक, स्क्रीनशॉट और UTR नंबर संभाल कर रखें। पहले अपना साक्ष्य कार्ड डाउनलोड करें।',
    emergencyStep3Title: '3. 1930 पर कॉल करें और ऑनलाइन रिपोर्ट करें',
    emergencyStep3Desc: 'तुरंत 1930 (राष्ट्रीय साइबर अपराध हेल्पलाइन) पर कॉल करें और cybercrime.gov.in पर शिकायत दर्ज करें।',
    call1930Now: '1930 हेल्पलाइन पर कॉल करें',
    openCybercrimePortal: 'cybercrime.gov.in पर रिपोर्ट करें',
    close: 'बंद करें',
    recentScans: 'हाल के स्कैन',
    screenshotNoKeyError: 'AI से स्क्रीनशॉट पढ़ने के लिए सेटिंग्स में Gemini API कुंजी जोड़ें।',
    disclaimer: 'ScamShield मार्गदर्शन देता है, कानूनी सलाह नहीं। हमेशा अपने बैंक या आधिकारिक ऐप से पुष्टि करें। साइबर धोखाधड़ी की रिपोर्ट cybercrime.gov.in या 1930 पर करें।',
  },
  bn: {
    tagline: 'স্ক্যাম ও ঝুঁকি বিশ্লেষণ কনসোল',
    emergencyBtn: 'রিপোর্ট / 1930',
    aiSettings: 'সেটিংস',
    quickDemo: 'নমুনা কেস',
    inputSource: 'ইনপুট উৎস',
    helplineTitle: '১৯৩০ সাইবার হেল্পলাইন',
    helplineBody: 'টাকা কেটে নেওয়া হলে বা OTP শেয়ার হয়ে থাকলে লেনদেন আটকাতে অবিলম্বে ১৯৩০ নম্বরে রিপোর্ট করুন।',
    noRecentScans: 'এখনো কোনো স্ক্যান রেকর্ড করা হয়নি।',
    tabText: 'বার্তা / SMS',
    tabUrl: 'URL',
    tabImage: 'স্ক্রিনশট',
    textPlaceholder: 'পরীক্ষার জন্য সন্দেহজনক SMS, WhatsApp বা ইমেইল টেক্সট পেস্ট করুন...',
    urlPlaceholder: 'https://example.com/...',
    uploadPrompt: 'পরীক্ষার জন্য স্ক্রিনশট নির্বাচন করুন',
    uploadHint: 'PNG, JPG, WEBP',
    maskWarning: 'আপলোড করার আগে OTP বা ব্যাংকের তথ্য ঢেকে দিন।',
    scanNow: 'বিশ্লেষণ করুন',
    analysing: 'বিশ্লেষণ চলছে...',
    offlineHint: 'অফলাইন নিয়ম ইঞ্জিন সক্রিয়। AI পরীক্ষার জন্য সেটিংসে Gemini API কী যোগ করুন।',
    resultsTitle: 'বিশ্লেষণ প্রতিবেদন',
    verdictLabel: 'সিদ্ধান্ত',
    verdictSafe: 'নিরাপদ',
    verdictSuspicious: 'সন্দেহজনক',
    verdictHigh: 'উচ্চ ঝুঁকি',
    verifiedByAi: 'AI বিশ্লেষণ দ্বারা যাচাইকৃত',
    riskScore: 'ঝুঁকির স্কোর',
    aiAnalysisTitle: 'AI সহজ ভাষায় বিশ্লেষণ',
    noExplanation: 'কোনো ব্যাখ্যা দেওয়া হয়নি।',
    redFlagsTitle: 'পাওয়া বিপদের সংকেত',
    noneBadge: 'কিছুই নেই',
    noFlagsText: 'কোনো প্রচলিত স্ক্যাম প্যাটার্ন পাওয়া যায়নি। তবুও সতর্ক থাকুন — প্রতিদিন নতুন কৌশল আসে।',
    whatToDoNext: 'পরবর্তী করণীয়',
    reportBannerBefore: 'সাইবার প্রতারণার অভিযোগ জানান:',
    reportBannerOr: 'অথবা কল করুন',
    reportBannerAfter: '(জাতীয় সাইবার ক্রাইম হেল্পলাইন)।',
    downloadEvidence: 'প্রমাণ কার্ড ডাউনলোড করুন',
    printPdf: 'প্রিন্ট / PDF সংরক্ষণ',
    evidenceTitle: 'SCAMSHIELD সাইবার অপরাধ প্রমাণ কার্ড',
    evidenceSubtitle: 'সাইবার প্রতারণা অভিযোগের জন্য প্রস্তুত (cybercrime.gov.in / 1930)',
    evidenceTimestamp: 'সময় (Timestamp)',
    evidenceVerdict: 'সিদ্ধান্ত',
    evidenceScore: 'ঝুঁকির স্কোর',
    evidenceContent: 'মাস্ক করা বার্তা / URL',
    evidenceRedFlags: 'পাওয়া বিপদের সংকেত',
    evidenceNextSteps: 'পরবর্তী করণীয় পদক্ষেপ',
    evidenceFooter: 'ScamShield দ্বারা তৈরি • গোপনীয়তার জন্য সংবেদনশীল নম্বর মাস্ক করা হয়েছে • cybercrime.gov.in বা ১৯৩০-এ রিপোর্ট করুন',
    emergencyModalTitle: 'সাইবার প্রতারণা জরুরি সহায়তা',
    emergencyModalSubtitle: 'টাকা লেনদেন আটকাতে ও প্রমাণ ধরে রাখতে দ্রুত পদক্ষেপ নিন।',
    emergencyStep1Title: '১. ব্যাংক / UPI অবিলম্বে ফ্রিজ করুন',
    emergencyStep1Desc: 'কার্ড, নেটব্যাংকিং বা UPI ID ব্লক করতে এখনই ব্যাংকের হেল্পলাইনে কল করুন বা অফিসিয়াল অ্যাপ ব্যবহার করুন।',
    emergencyStep2Title: '২. কোনো প্রমাণ মুছবেন না',
    emergencyStep2Desc: 'SMS, WhatsApp চ্যাট, কল লগ, লিঙ্ক, স্ক্রিনশট এবং UTR নম্বর সংরক্ষণ করুন। আগে প্রমাণ কার্ড ডাউনলোড করুন।',
    emergencyStep3Title: '৩. ১৯৩০ নম্বরে কল করুন এবং অনলাইনে রিপোর্ট করুন',
    emergencyStep3Desc: 'অবিলম্বে ১৯৩০ (জাতীয় সাইবার ক্রাইম হেল্পলাইন)-এ কল করুন এবং cybercrime.gov.in-এ অভিযোগ দায়ের করুন।',
    call1930Now: '১৯৩০ হেল্পলাইনে কল করুন',
    openCybercrimePortal: 'cybercrime.gov.in-এ রিপোর্ট করুন',
    close: 'বন্ধ করুন',
    recentScans: 'সাম্প্রতিক স্ক্যান',
    screenshotNoKeyError: 'AI দিয়ে স্ক্রিনশট পড়তে সেটিংসে Gemini API কী যোগ করুন।',
    disclaimer: 'ScamShield কেবল নির্দেশনা দেয়, আইনি পরামর্শ নয়। সর্বদা আপনার ব্যাংক বা অফিসিয়াল অ্যাপ থেকে যাচাই করুন। প্রতারণা হলে cybercrime.gov.in বা ১৯৩০-এ জানান।',
  },
  mr: {
    tagline: 'स्कॅम आणि धोका विश्लेषण कन्सोल',
    emergencyBtn: 'तक्रार / 1930',
    aiSettings: 'सेटिंग्ज',
    quickDemo: 'नमुना प्रकरणे',
    inputSource: 'इनपुट स्रोत',
    helplineTitle: '1930 सायबर हेल्पलाइन',
    helplineBody: 'पैसे कापले गेले असतील किंवा OTP शेअर झाला असेल, तर व्यवहार थांबवण्यासाठी तात्काळ 1930 वर कळवा.',
    noRecentScans: 'अद्याप कोणतेही स्कॅन नोंदवलेले नाहीत.',
    tabText: 'संदेश / SMS',
    tabUrl: 'URL',
    tabImage: 'स्क्रीनशॉट',
    textPlaceholder: 'तपासणीसाठी संशयास्पद SMS, WhatsApp किंवा ईमेल मजकूर पेस्ट करा...',
    urlPlaceholder: 'https://example.com/...',
    uploadPrompt: 'तपासणीसाठी स्क्रीनशॉट निवडा',
    uploadHint: 'PNG, JPG, WEBP',
    maskWarning: 'अपलोड करण्यापूर्वी OTP किंवा बँक तपशील लपवा.',
    scanNow: 'विश्लेषण करा',
    analysing: 'विश्लेषण सुरू आहे...',
    offlineHint: 'ऑफलाइन नियम इंजिन सक्रिय आहे. AI तपासणीसाठी सेटिंग्जमध्ये Gemini API की जोडा.',
    resultsTitle: 'विश्लेषण अहवाल',
    verdictLabel: 'निष्कर्ष',
    verdictSafe: 'सुरक्षित',
    verdictSuspicious: 'संशयास्पद',
    verdictHigh: 'उच्च धोका',
    verifiedByAi: 'AI विश्लेषणाद्वारे तपासलेले',
    riskScore: 'धोका गुण',
    aiAnalysisTitle: 'AI सोप्या भाषेत विश्लेषण',
    noExplanation: 'स्पष्टीकरण उपलब्ध नाही.',
    redFlagsTitle: 'आढळलेली धोक्याची लक्षणे',
    noneBadge: 'काहीही नाही',
    noFlagsText: 'कोणतेही नेहमीचे स्कॅम नमुने आढळले नाहीत. तरीही सावध राहा — रोज नवे प्रकार येतात.',
    whatToDoNext: 'पुढे काय करावे',
    reportBannerBefore: 'सायबर फसवणुकीची तक्रार येथे करा:',
    reportBannerOr: 'किंवा कॉल करा',
    reportBannerAfter: '(राष्ट्रीय सायबर गुन्हे हेल्पलाइन).',
    downloadEvidence: 'पुरावा कार्ड डाउनलोड करा',
    printPdf: 'प्रिंट / PDF जतन करा',
    evidenceTitle: 'SCAMSHIELD सायबर गुन्हे पुरावा कार्ड',
    evidenceSubtitle: 'सायबर फसवणूक तक्रारीसाठी तयार (cybercrime.gov.in / 1930)',
    evidenceTimestamp: 'वेळ (Timestamp)',
    evidenceVerdict: 'निष्कर्ष',
    evidenceScore: 'धोका गुण',
    evidenceContent: 'लपवलेला संदेश / URL',
    evidenceRedFlags: 'आढळलेली धोक्याची लक्षणे',
    evidenceNextSteps: 'पुढील सुरक्षित पावले',
    evidenceFooter: 'ScamShield द्वारे तयार • गोपनीयतेसाठी संवेदनशील क्रमांक लपवले आहेत • cybercrime.gov.in किंवा 1930 वर तक्रार करा',
    emergencyModalTitle: 'सायबर फसवणूक आपत्कालीन मदत',
    emergencyModalSubtitle: 'पैसे थांबवण्यासाठी आणि पुरावे जतन करण्यासाठी तात्काळ पावले उचला.',
    emergencyStep1Title: '१. बँक / UPI तात्काळ गोठवा (Freeze)',
    emergencyStep1Desc: 'तुमचे कार्ड, नेटबँकिंग किंवा UPI ID ब्लॉक करण्यासाठी लगेच बँक हेल्पलाइनवर कॉल करा किंवा अधिकृत अ‍ॅप वापरा.',
    emergencyStep2Title: '२. कोणताही पुरावा हटवू नका',
    emergencyStep2Desc: 'SMS, WhatsApp चॅट, कॉल लॉग, लिंक, स्क्रीनशॉट आणि UTR क्रमांक जपून ठेवा. आधी तुमचे पुरावा कार्ड डाउनलोड करा.',
    emergencyStep3Title: '३. 1930 वर कॉल करा आणि ऑनलाइन तक्रार नोंदवा',
    emergencyStep3Desc: 'तात्काळ 1930 (राष्ट्रीय सायबर गुन्हे हेल्पलाइन) वर कॉल करा आणि cybercrime.gov.in वर तक्रार नोंदवा.',
    call1930Now: '1930 हेल्पलाइनवर कॉल करा',
    openCybercrimePortal: 'cybercrime.gov.in वर तक्रार करा',
    close: 'बंद करा',
    recentScans: 'अलीकडील स्कॅन',
    screenshotNoKeyError: 'AI द्वारे स्क्रीनशॉट वाचण्यासाठी सेटिंग्जमध्ये Gemini API की जोडा.',
    disclaimer: 'ScamShield मार्गदर्शन देते, कायदेशीर सल्ला नाही. नेहमी तुमच्या बँकेशी किंवा अधिकृत अ‍ॅपवरून खात्री करा. फसवणूक झाल्यास cybercrime.gov.in किंवा 1930 वर कळवा.',
  },
  te: {
    tagline: 'స్కామ్ & ముప్పు విశ్లేషణ కన్సోల్',
    emergencyBtn: 'రిపోర్ట్ / 1930',
    aiSettings: 'సెట్టింగ్స్',
    quickDemo: 'నమూనా కేసులు',
    inputSource: 'ఇన్‌పుట్ మూలం',
    helplineTitle: '1930 సైబర్ హెల్ప్‌లైన్',
    helplineBody: 'డబ్బు కట్ అయినట్లయితే లేదా OTP షేర్ చేసినట్లయితే, లావాదేవీలను ఆపడానికి వెంటనే 1930 కు రిపోర్ట్ చేయండి.',
    noRecentScans: 'ఇంకా స్కాన్‌లు నమోదు కాలేదు.',
    tabText: 'సందేశం / SMS',
    tabUrl: 'URL',
    tabImage: 'స్క్రీన్‌షాట్',
    textPlaceholder: 'పరిశీలన కోసం అనుమానాస్పద SMS, WhatsApp లేదా ఇమెయిల్ టెక్స్ట్ పేస్ట్ చేయండి...',
    urlPlaceholder: 'https://example.com/...',
    uploadPrompt: 'పరిశీలన కోసం స్క్రీన్‌షాట్ ఎంచుకోండి',
    uploadHint: 'PNG, JPG, WEBP',
    maskWarning: 'అప్‌లోడ్ చేసే ముందు OTP లేదా బ్యాంక్ వివరాలను దాచండి.',
    scanNow: 'విశ్లేషించండి',
    analysing: 'విశ్లేషిస్తోంది...',
    offlineHint: 'ఆఫ్‌లైన్ రూల్ ఇంజిన్ యాక్టివ్‌గా ఉంది. AI విశ్లేషణ కోసం సెట్టింగ్స్‌లో Gemini API కీని జోడించండి.',
    resultsTitle: 'విశ్లేషణ నివేదిక',
    verdictLabel: 'నిర్ధారణ',
    verdictSafe: 'సురక్షితం',
    verdictSuspicious: 'అనుమానాస్పదం',
    verdictHigh: 'అధిక ప్రమాదం',
    verifiedByAi: 'AI విశ్లేషణ ద్వారా ధృవీకరించబడింది',
    riskScore: 'ప్రమాద స్కోర్',
    aiAnalysisTitle: 'AI సరళమైన భాషలో విశ్లేషణ',
    noExplanation: 'వివరణ అందించబడలేదు.',
    redFlagsTitle: 'గుర్తించిన ప్రమాద సంకేతాలు',
    noneBadge: 'ఏవీ లేవు',
    noFlagsText: 'సాధారణ స్కామ్ నమూనాలు ఏవీ కనబడలేదు. అయినా అప్రమత్తంగా ఉండండి — ప్రతిరోజూ కొత్త మోసాలు వస్తాయి.',
    whatToDoNext: 'తర్వాత ఏం చేయాలి',
    reportBannerBefore: 'సైబర్ మోసాన్ని ఇక్కడ నివేదించండి:',
    reportBannerOr: 'లేదా కాల్ చేయండి',
    reportBannerAfter: '(జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్).',
    downloadEvidence: 'సాక్ష్య కార్డు డౌన్‌లోడ్ చేయండి',
    printPdf: 'ప్రింట్ / PDF సేవ్ చేయండి',
    evidenceTitle: 'SCAMSHIELD సైబర్ క్రైమ్ సాక్ష్య కార్డు',
    evidenceSubtitle: 'సైబర్ మోసం ఫిర్యాదు కోసం సిద్ధం చేయబడింది (cybercrime.gov.in / 1930)',
    evidenceTimestamp: 'సమయం (Timestamp)',
    evidenceVerdict: 'నిర్ధారణ',
    evidenceScore: 'ప్రమాద స్కోర్',
    evidenceContent: 'మాస్క్ చేసిన సందేశం / URL',
    evidenceRedFlags: 'గుర్తించిన ప్రమాద సంకేతాలు',
    evidenceNextSteps: 'తదుపరి భద్రతా చర్యలు',
    evidenceFooter: 'ScamShield ద్వారా రూపొందించబడింది • గోప్యత కోసం సున్నిత నంబర్లు దాచబడ్డాయి • cybercrime.gov.in లేదా 1930 లో ఫిర్యాదు చేయండి',
    emergencyModalTitle: 'సైబర్ మోసం అత్యవసర సహాయం',
    emergencyModalSubtitle: 'డబ్బు బదిలీలను ఆపడానికి మరియు సాక్ష్యాలను కాపాడడానికి వెంటనే స్పందించండి.',
    emergencyStep1Title: '1. బ్యాంక్ / UPI ను వెంటనే ఫ్రీజ్ చేయండి',
    emergencyStep1Desc: 'మీ కార్డ్, నెట్‌బ్యాంకింగ్ లేదా UPI ID ని బ్లాక్ చేయడానికి వెంటనే బ్యాంక్ హెల్ప్‌లైన్‌కు కాల్ చేయండి లేదా అధికారిక యాప్ ఉపయోగించండి.',
    emergencyStep2Title: '2. ఏ సాక్ష్యాన్ని తొలగించవద్దు',
    emergencyStep2Desc: 'SMS, WhatsApp చాట్, కాల్ లాగ్, లింక్, స్క్రీన్‌షాట్ మరియు UTR నంబర్‌ను భద్రపరచండి. ముందుగా సాక్ష్య కార్డును డౌన్‌లోడ్ చేయండి.',
    emergencyStep3Title: '3. 1930 కు కాల్ చేసి ఆన్‌లైన్‌లో ఫిర్యాదు చేయండి',
    emergencyStep3Desc: 'వెంటనే 1930 (జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్) కు కాల్ చేసి cybercrime.gov.in లో ఫిర్యాదు నమోదు చేయండి.',
    call1930Now: '1930 హెల్ప్‌లైన్‌కు కాల్ చేయండి',
    openCybercrimePortal: 'cybercrime.gov.in లో ఫిర్యాదు చేయండి',
    close: 'మూసివేయండి',
    recentScans: 'ఇటీవలి స్కాన్‌లు',
    screenshotNoKeyError: 'AI తో స్క్రీన్‌షాట్‌ను చదవడానికి సెట్టింగ్స్‌లో Gemini API కీని జోడించండి.',
    disclaimer: 'ScamShield మార్గదర్శకత్వం మాత్రమే ఇస్తుంది, న్యాయ సలహా కాదు. ఎల్లప్పుడూ మీ బ్యాంక్ లేదా అధికారిక యాప్ ద్వారా నిర్ధారించుకోండి. మోసం జరిగితే cybercrime.gov.in లేదా 1930 కు తెలియజేయండి.',
  },
};

interface FlagTranslation {
  title: string;
  detail: (matched?: string) => string;
}

export const FLAG_TRANSLATIONS: Record<LanguageCode, Record<RuleFlagId, FlagTranslation>> = {
  en: {
    urgency: {
      title: 'Urgency and pressure tactics',
      detail: (m) => `Uses words like "${m ?? 'urgent'}" to make you act before you think. Real companies give you time.`,
    },
    otp: {
      title: 'Asks for OTP, PIN or password',
      detail: () => 'No bank, wallet or government agency will ever ask you to share an OTP, PIN or password. This is a classic theft attempt.',
    },
    kyc: {
      title: 'Fake "KYC / account update" warning',
      detail: () => 'Threatens to block or expire your account unless you "update KYC". Banks ask for KYC inside their own app or branch — never through a link in a message.',
    },
    upi: {
      title: 'UPI collect / prize trap',
      detail: () => 'Asks you to approve a "collect request" or pay a fee to receive money. Scammers reverse the process — money only leaves your account when you approve a collect request.',
    },
    prize: {
      title: 'Prize or lottery lure',
      detail: (m) => `Mentions "${m ?? 'prize'}" — you never win a contest you never entered. This bait is used to steal money or personal details.`,
    },
    bank_details: {
      title: 'Asks for bank or card details',
      detail: () => 'Wants your bank, card or net-banking details. Sharing these hands over full control of your money.',
    },
    shortener: {
      title: 'Shortened (hidden) link',
      detail: (m) => `Uses a link shortener like ${m ?? 'bit.ly'} that hides the real destination. Scammers use these to disguise fake websites.`,
    },
    apk_link: {
      title: 'Dangerous Android app (.apk) link',
      detail: (m) => `Contains or links to an "${m ?? '.apk'}" installer file. Scammers send fake bank/challan .apk apps that steal SMS OTPs and empty bank accounts.`,
    },
    bad_tld: {
      title: 'Untrustworthy web address',
      detail: (m) => `"${m ?? ''}" uses an unusual domain extension (like .xyz or .top) that legitimate Indian banks and government portals rarely use.`,
    },
    ip_address: {
      title: 'Raw numeric IP address',
      detail: (m) => `"${m ?? ''}" is a raw numeric IP address instead of a proper domain name — legitimate companies never send links like this.`,
    },
    official_impersonation: {
      title: 'Claims to be an official bank or government site',
      detail: (m) => `"${m ?? ''}" references an official bank or government name. Scammers mimic real names — always open the official app yourself instead of clicking.`,
    },
    random_domain: {
      title: 'Random-looking domain name',
      detail: (m) => `"${m ?? ''}" has an unusual mix of letters and numbers that real companies do not use. Likely a temporary phishing site.`,
    },
    callback_scam: {
      title: 'Personal mobile number masquerading as support',
      detail: (m) => `Lists a personal 10-digit mobile number (${m ?? 'mobile'}) for support/helpline. Official Indian banks and utilities use 1800 toll-free numbers or shortcodes, never personal mobile numbers.`,
    },
    remote_access: {
      title: 'Requests remote-access app',
      detail: (m) => `Mentions "${m ?? 'AnyDesk / TeamViewer'}". Scammers use screen-sharing apps to watch OTPs and drain bank accounts.`,
    },
  },
  hi: {
    urgency: {
      title: 'जल्दबाज़ी और दबाव डालने की चाल',
      detail: (m) => `"${m ?? 'तुरंत'}" जैसे शब्दों का उपयोग करके आपको बिना सोचे-समझे कदम उठाने के लिए डराया जा रहा है। असली कंपनियाँ समय देती हैं।`,
    },
    otp: {
      title: 'OTP, PIN या पासवर्ड माँगना',
      detail: () => 'कोई भी बैंक, वॉलेट या सरकारी संस्था आपसे कभी OTP, PIN या पासवर्ड साझा करने को नहीं कहती। यह सीधी चोरी की कोशिश है।',
    },
    kyc: {
      title: 'नकली "KYC / खाता अपडेट" चेतावनी',
      detail: () => '"KYC अपडेट" न करने पर खाता बंद होने की धमकी दी जा रही है। बैंक KYC केवल अपने आधिकारिक ऐप या शाखा में कराते हैं — SMS लिंक से कभी नहीं।',
    },
    upi: {
      title: 'UPI कलेक्ट / इनाम का जाल',
      detail: () => 'पैसे पाने के लिए "कलेक्ट रिक्वेस्ट" स्वीकार करने या फीस देने को कहा जा रहा है। पैसे प्राप्त करने के लिए कभी UPI PIN नहीं डालना होता।',
    },
    prize: {
      title: 'इनाम या लॉटरी का लालच',
      detail: (m) => `"${m ?? 'इनाम'}" का ज़िक्र है — जिस प्रतियोगिता में आपने भाग नहीं लिया, उसमें आप जीत नहीं सकते। यह पैसे या जानकारी चुराने का जाल है।`,
    },
    bank_details: {
      title: 'बैंक या कार्ड विवरण की माँग',
      detail: () => 'आपका बैंक, कार्ड या नेटबैंकिंग विवरण माँगा जा रहा है। इसे साझा करने से आपके खाते का पूरा नियंत्रण ठगों के पास जा सकता है।',
    },
    shortener: {
      title: 'छोटा (छिपा हुआ) लिंक',
      detail: (m) => `${m ?? 'bit.ly'} जैसे लिंक शॉर्टनर का उपयोग असली वेबसाइट छुपाने के लिए किया गया है। ठग इसका इस्तेमाल नकली वेबसाइट छिपाने में करते हैं।`,
    },
    apk_link: {
      title: 'खतरनाक Android ऐप (.apk) फाइल',
      detail: (m) => `इसमें "${m ?? '.apk'}" इंस्टॉलर फाइल है। ठग नकली बैंक या चालान .apk भेजकर फोन से OTP चुराते हैं। इसे कभी इंस्टॉल न करें।`,
    },
    bad_tld: {
      title: 'संदिग्ध वेब डोमेन',
      detail: (m) => `"${m ?? ''}" एक असामान्य डोमेन (.xyz या .top जैसा) उपयोग करता है जिसका इस्तेमाल असली भारतीय बैंक या सरकारी साइटें नहीं करतीं।`,
    },
    ip_address: {
      title: 'सीधा नंबर वाला IP पता',
      detail: (m) => `"${m ?? ''}" एक नाम के बजाय सीधा IP नंबर है — असली कंपनियाँ ऐसे लिंक कभी नहीं भेजतीं।`,
    },
    official_impersonation: {
      title: 'आधिकारिक बैंक या सरकारी साइट जैसा दिखने का दावा',
      detail: (m) => `"${m ?? ''}" आधिकारिक नाम का इस्तेमाल कर रहा है। लिंक पर क्लिक करने के बजाय हमेशा खुद आधिकारिक ऐप खोलें।`,
    },
    random_domain: {
      title: 'अजीब या नकली दिखने वाला डोमेन',
      detail: (m) => `"${m ?? ''}" में अक्षरों और नंबरों का अजीब मेल है, जो अस्थायी फ़िशिंग वेबसाइट का संकेत हो सकता है।`,
    },
    callback_scam: {
      title: 'सहायता के नाम पर निजी मोबाइल नंबर',
      detail: (m) => `सहायता के लिए एक निजी 10-अंकीय मोबाइल नंबर (${m ?? 'मोबाइल'}) दिया गया है। असली भारतीय बैंक केवल 1800 टोल-फ्री नंबर का उपयोग करते हैं।`,
    },
    remote_access: {
      title: 'रिमोट-एक्सेस ऐप इंस्टॉल करने को कहना',
      detail: (m) => `"${m ?? 'AnyDesk / TeamViewer'}" का ज़िक्र है। ठग स्क्रीन-शेयरिंग ऐप से OTP देखकर पैसे चुराते हैं।`,
    },
  },
  bn: {
    urgency: {
      title: 'তাড়াহুড়ো ও ভয় দেখানোর কৌশল',
      detail: (m) => `"${m ?? 'জরুরি'}"-এর মতো শব্দ ব্যবহার করে আপনাকে ভাবার সময় না দিয়ে দ্রুত পদক্ষেপ নিতে চাপ দেওয়া হচ্ছে। আসল প্রতিষ্ঠান সময় দেয়।`,
    },
    otp: {
      title: 'OTP, PIN বা পাসওয়ার্ড চাওয়া হচ্ছে',
      detail: () => 'কোনো ব্যাংক, ওয়ালেট বা সরকারি সংস্থা কখনোই OTP, PIN বা পাসওয়ার্ড চায় না। এটি স্পষ্টতই চুরির চেষ্টা।',
    },
    kyc: {
      title: 'ভুয়া "KYC / অ্যাকাউন্ট আপডেট" সতর্কতা',
      detail: () => '"KYC আপডেট" না করলে অ্যাকাউন্ট বন্ধ হয়ে যাবে বলে ভয় দেখানো হচ্ছে। ব্যাংক কেবল নিজস্ব অ্যাপ বা শাখায় KYC করে, SMS লিঙ্কে নয়।',
    },
    upi: {
      title: 'UPI কালেক্ট / পুরস্কারের ফাঁদ',
      detail: () => 'টাকা পাওয়ার জন্য "কালেক্ট রিকোয়েস্ট" অনুমোদন করতে বা ফি দিতে বলা হচ্ছে। টাকা পেতে কখনোই UPI PIN দিতে হয় না।',
    },
    prize: {
      title: 'পুরস্কার বা লটারির লোভ',
      detail: (m) => `"${m ?? 'পুরস্কার'}" উল্লেখ করা হয়েছে — যে প্রতিযোগিতায় আপনি অংশ নেননি, তাতে জিততে পারেন না। এটি তথ্য বা টাকা চুরির ফাঁদ।`,
    },
    bank_details: {
      title: 'ব্যাংক বা কার্ডের তথ্য চাওয়া হচ্ছে',
      detail: () => 'আপনার ব্যাংক, কার্ড বা নেটব্যাংকিং তথ্য চাওয়া হচ্ছে। এগুলো দিলে আপনার টাকার সম্পূর্ণ নিয়ন্ত্রণ প্রতারকদের হাতে চলে যাবে।',
    },
    shortener: {
      title: 'সংক্ষিপ্ত (লুকানো) লিঙ্ক',
      detail: (m) => `${m ?? 'bit.ly'}-এর মতো লিঙ্ক শর্টনার আসল ঠিকানা লুকিয়ে রাখে। প্রতারকরা ভুয়া ওয়েবসাইট আড়াল করতে এটি ব্যবহার করে।`,
    },
    apk_link: {
      title: 'বিপজ্জনক Android অ্যাপ (.apk) লিঙ্ক',
      detail: (m) => `এতে "${m ?? '.apk'}" ইনস্টলার ফাইল রয়েছে। প্রতারকরা ভুয়া ব্যাংক/চালান .apk পাঠিয়ে SMS OTP চুরি করে। কখনোই এটি ইনস্টল করবেন না।`,
    },
    bad_tld: {
      title: 'অবিশ্বস্ত ওয়েব ঠিকানা',
      detail: (m) => `"${m ?? ''}"-এ অস্বাভাবিক ডোমেইন (.xyz বা .top) ব্যবহার করা হয়েছে, যা আসল ভারতীয় ব্যাংক বা সরকারি সাইট ব্যবহার করে না।`,
    },
    ip_address: {
      title: 'সরাসরি সংখ্যাযুক্ত IP ঠিকানা',
      detail: (m) => `"${m ?? ''}" ডোমেইন নামের বদলে একটি IP নম্বর — আসল প্রতিষ্ঠান কখনো এমন লিঙ্ক পাঠায় না।`,
    },
    official_impersonation: {
      title: 'সরকারি বা ব্যাংকের অফিসিয়াল সাইটের ভান',
      detail: (m) => `"${m ?? ''}" অফিসিয়াল নামের মতো দেখাচ্ছে। লিঙ্কে ক্লিক না করে নিজেই অফিসিয়াল অ্যাপ বা ওয়েবসাইট খুলুন।`,
    },
    random_domain: {
      title: 'এলোমেলো ও সন্দেহজনক ডোমেইন নাম',
      detail: (m) => `"${m ?? ''}"-এ অক্ষর ও সংখ্যার অদ্ভুত মিশ্রণ রয়েছে, যা সাধারণত অস্থায়ী ফিশিং সাইটের লক্ষণ।`,
    },
    callback_scam: {
      title: 'সাপোর্টের নামে ব্যক্তিগত মোবাইল নম্বর',
      detail: (m) => `সাহায্যের জন্য একটি ব্যক্তিগত ১০-সংখ্যার মোবাইল নম্বর (${m ?? 'মোবাইল'}) দেওয়া হয়েছে। আসল ভারতীয় ব্যাংক ১৮০০ টোল-ফ্রি নম্বর ব্যবহার করে।`,
    },
    remote_access: {
      title: 'রিমোট-অ্যাক্সেস অ্যাপ ব্যবহারের অনুরোধ',
      detail: (m) => `"${m ?? 'AnyDesk / TeamViewer'}" উল্লেখ করা হয়েছে। প্রতারকরা স্ক্রিন শেয়ারিংয়ের মাধ্যমে OTP দেখে টাকা চুরি করে।`,
    },
  },
  mr: {
    urgency: {
      title: 'घाई आणि दबाव आणण्याची युक्ती',
      detail: (m) => `"${m ?? 'तातडीने'}" सारखे शब्द वापरून तुम्हाला विचार न करता पाऊल उचलण्यास भाग पाडले जात आहे. खऱ्या कंपन्या वेळ देतात.`,
    },
    otp: {
      title: 'OTP, PIN किंवा पासवर्डची मागणी',
      detail: () => 'कोणतीही बँक, वॉलेट किंवा सरकारी संस्था कधीही OTP, PIN किंवा पासवर्ड मागत नाही. हा स्पष्ट चोरीचा प्रयत्न आहे.',
    },
    kyc: {
      title: 'बनावट "KYC / खाते अपडेट" इशारा',
      detail: () => '"KYC अपडेट" न केल्यास खाते बंद होईल अशी धमकी दिली जात आहे. बँका KYC फक्त त्यांच्या अधिकृत अ‍ॅप किंवा शाखेतून करतात — मेसेजमधील लिंकवरून कधीच नाही.',
    },
    upi: {
      title: 'UPI कलेक्ट / बक्षिसाचा सापळा',
      detail: () => 'पैसे मिळवण्यासाठी "कलेक्ट रिक्वेस्ट" मंजूर करण्यास किंवा शुल्क भरण्यास सांगितले जात आहे. पैसे मिळवण्यासाठी कधीही UPI PIN टाकावा लागत नाही.',
    },
    prize: {
      title: 'बक्षीस किंवा लॉटरीचे आमिष',
      detail: (m) => `"${m ?? 'बक्षीस'}" चा उल्लेख आहे — ज्या स्पर्धेत तुम्ही भागच घेतला नाही, ती तुम्ही जिंकू शकत नाही. हा पैसे किंवा माहिती चोरण्याचा सापळा आहे.`,
    },
    bank_details: {
      title: 'बँक किंवा कार्ड तपशीलाची मागणी',
      detail: () => 'तुमचे बँक, कार्ड किंवा नेटबँकिंग तपशील मागितले जात आहेत. हे दिल्यास तुमच्या पैशांचे संपूर्ण नियंत्रण फसवणूक करणाऱ्यांकडे जाईल.',
    },
    shortener: {
      title: 'लहान (लपवलेली) लिंक',
      detail: (m) => `${m ?? 'bit.ly'} सारखी शॉर्ट लिंक खरी वेबसाइट लपवते. बनावट वेबसाइट लपवण्यासाठी फसवणूक करणारे याचा वापर करतात.`,
    },
    apk_link: {
      title: 'धोकादायक Android अ‍ॅप (.apk) लिंक',
      detail: (m) => `यामध्ये "${m ?? '.apk'}" फाइल आहे. ठग बनावट बँक किंवा चलन .apk पाठवून फोनमधील OTP चोरतात. हे अ‍ॅप कधीही इन्स्टॉल करू नका.`,
    },
    bad_tld: {
      title: 'अविश्वसनीय वेब पत्ता',
      detail: (m) => `"${m ?? ''}" मध्ये .xyz किंवा .top सारखे असामान्य डोमेन वापरले आहे, जे खऱ्या भारतीय बँका किंवा सरकारी साइट्स वापरत नाहीत.`,
    },
    ip_address: {
      title: 'थेट अंकीय IP पत्ता',
      detail: (m) => `"${m ?? ''}" हा वेबसाइटच्या नावाऐवजी थेट IP क्रमांक आहे — खऱ्या कंपन्या अशा लिंक कधीच पाठवत नाहीत.`,
    },
    official_impersonation: {
      title: 'अधिकृत बँक किंवा सरकारी साइट असल्याचा दावा',
      detail: (m) => `"${m ?? ''}" अधिकृत नावाचा वापर करत आहे. लिंकवर क्लिक करण्याऐवजी स्वतः अधिकृत अ‍ॅप उघडून तपासा.`,
    },
    random_domain: {
      title: 'विचित्र दिसणारे डोमेन नाव',
      detail: (m) => `"${m ?? ''}" मध्ये अक्षरे आणि अंकांची विचित्र रचना आहे — ही तात्पुरती फिशिंग साइट असण्याची शक्यता आहे.`,
    },
    callback_scam: {
      title: 'मदतीच्या नावाखाली वैयक्तिक मोबाईल क्रमांक',
      detail: (m) => `मदतीसाठी वैयक्तिक १०-अंकी मोबाईल क्रमांक (${m ?? 'मोबाईल'}) दिला आहे. खऱ्या भारतीय बँका १८०० टोल-फ्री क्रमांक वापरतात.`,
    },
    remote_access: {
      title: 'रिमोट-अ‍ॅक्सेस अ‍ॅपची मागणी',
      detail: (m) => `"${m ?? 'AnyDesk / TeamViewer'}" चा उल्लेख आहे. ठग स्क्रीन-शेअरिंग अ‍ॅपद्वारे OTP पाहून पैसे चोरतात.`,
    },
  },
  te: {
    urgency: {
      title: 'అత్యవసరం మరియు ఒత్తిడి చేసే ఎత్తుగడ',
      detail: (m) => `"${m ?? 'వెంటనే'}" వంటి పదాలను ఉపయోగించి మీరు ఆలోచించకుండా తొందరపడేలా చేస్తున్నారు. నిజమైన సంస్థలు సమయం ఇస్తాయి.`,
    },
    otp: {
      title: 'OTP, PIN లేదా పాస్‌వర్డ్ అడగడం',
      detail: () => 'ఏ బ్యాంకు, వాలెట్ లేదా ప్రభుత్వ సంస్థ ఎప్పుడూ OTP, PIN లేదా పాస్‌వర్డ్ అడగదు. ఇది స్పష్టంగా దొంగతనం చేసే ప్రయత్నం.',
    },
    kyc: {
      title: 'నకిలీ "KYC / ఖాతా అప్‌డేట్" హెచ్చరిక',
      detail: () => '"KYC అప్‌డేట్" చేయకపోతే ఖాతా బ్లాక్ అవుతుందని బెదిరిస్తున్నారు. బ్యాంకులు KYC ని తమ అధికారిక యాప్ లేదా బ్రాంచ్‌లో మాత్రమే చేస్తాయి — మెసేజ్ లింక్ ద్వారా కాదు.',
    },
    upi: {
      title: 'UPI కలెక్ట్ / బహుమతి వల',
      detail: () => 'డబ్బు పొందడానికి "కలెక్ట్ రిక్వెస్ట్" ఆమోదించమని లేదా ఫీజు కట్టమని అడుగుతున్నారు. డబ్బు స్వీకరించడానికి ఎప్పుడూ UPI PIN ఎంటర్ చేయాల్సిన అవసరం లేదు.',
    },
    prize: {
      title: 'బహుమతి లేదా లాటరీ ఆశ',
      detail: (m) => `"${m ?? 'బహుమతి'}" గురించి ఉంది — మీరు పాల్గొనని పోటీలో ఎప్పుడూ గెలవరు. ఇది డబ్బు లేదా వ్యక్తిగత వివరాలు దొంగిలించే వల.`,
    },
    bank_details: {
      title: 'బ్యాంక్ లేదా కార్డ్ వివరాలు అడగడం',
      detail: () => 'మీ బ్యాంక్, కార్డ్ లేదా నెట్‌బ్యాంకింగ్ వివరాలు అడుగుతున్నారు. వీటిని ఇస్తే మీ డబ్బుపై పూర్తి నియంత్రణ మోసగాళ్ల చేతికి వెళ్తుంది.',
    },
    shortener: {
      title: 'కుదించిన (దాచిన) లింక్',
      detail: (m) => `${m ?? 'bit.ly'} వంటి లింక్ షార్టనర్ అసలు వెబ్‌సైట్‌ను దాస్తుంది. నకిలీ సైట్లను దాచడానికి మోసగాళ్లు వీటిని వాడతారు.`,
    },
    apk_link: {
      title: 'ప్రమాదకరమైన Android యాప్ (.apk) లింక్',
      detail: (m) => `ఇందులో "${m ?? '.apk'}" ఇన్‌స్టాలర్ ఫైల్ ఉంది. మోసగాళ్లు నకిలీ బ్యాంక్/చలాన్ .apk యాప్‌లు పంపి OTP లను దొంగిలిస్తారు. దీనిని ఎప్పుడూ ఇన్‌స్టాల్ చేయవద్దు.`,
    },
    bad_tld: {
      title: 'నమ్మదగని వెబ్ చిరునామా',
      detail: (m) => `"${m ?? ''}" లో .xyz లేదా .top వంటి అసాధారణ డొమైన్ ఉంది; నిజమైన భారతీయ బ్యాంకులు లేదా ప్రభుత్వ సైట్లు వీటిని వాడవు.`,
    },
    ip_address: {
      title: 'నేరుగా సంఖ్యలతో ఉన్న IP చిరునామా',
      detail: (m) => `"${m ?? ''}" వెబ్‌సైట్ పేరుకు బదులు IP నంబర్ మాత్రమే — నిజమైన సంస్థలు ఇలాంటి లింక్‌లు ఎప్పుడూ పంపవు.`,
    },
    official_impersonation: {
      title: 'అధికారిక బ్యాంక్ లేదా ప్రభుత్వ సైట్‌లా నటించడం',
      detail: (m) => `"${m ?? ''}" అధికారిక పేరును సూచిస్తోంది. లింక్‌పై క్లిక్ చేయకుండా మీరే నేరుగా అధికారిక యాప్‌ను తెరవండి.`,
    },
    random_domain: {
      title: 'అనుమానాస్పదంగా కనిపించే డొమైన్ పేరు',
      detail: (m) => `"${m ?? ''}" లో అక్షరాలు మరియు అంకెల వింత కలయిక ఉంది — ఇది తాత్కాలిక ఫిషింగ్ సైట్ కావచ్చు.`,
    },
    callback_scam: {
      title: 'సపోర్ట్ పేరుతో వ్యక్తిగత మొబైల్ నంబర్',
      detail: (m) => `సపోర్ట్ కోసం వ్యక్తిగత 10-అంకెల మొబైల్ నంబర్ (${m ?? 'మొబైల్'}) ఇచ్చారు. నిజమైన భారతీయ బ్యాంకులు 1800 టోల్-ఫ్రీ నంబర్లను మాత్రమే వాడతాయి.`,
    },
    remote_access: {
      title: 'రిమోట్-యాక్సెస్ యాప్ అభ్యర్థన',
      detail: (m) => `"${m ?? 'AnyDesk / TeamViewer'}" గురించి ఉంది. మోసగాళ్లు స్క్రీన్-షేరింగ్ యాప్ ద్వారా OTP చూసి డబ్బు దొంగిలిస్తారు.`,
    },
  },
};

export const SAFETY_STEPS_TRANSLATIONS: Record<
  LanguageCode,
  { safe: string[]; suspicious: string[]; high: string[]; otpExtra: string; linkExtra: string }
> = {
  en: {
    safe: [
      'Still confirm through the official app before trusting it fully.',
      'Never share OTPs, PINs or passwords — a real bank will never ask.',
      'If anything feels off, call the number printed on your card or statement.',
    ],
    suspicious: [
      'Do not click the link — open the official app or type the website address yourself.',
      'If you already clicked, do not enter any details or install any file; close the page immediately.',
      'Verify with your bank or provider using the number on their official website.',
      'Forward suspicious SMS to 1909 (spam reporting) or report at cybercrime.gov.in.',
    ],
    high: [
      'Do NOT click any link, download any .apk, or reply to the message.',
      'Block and report the sender in your messaging app right away.',
      'If you already entered details or shared an OTP, call your bank immediately and freeze your account/card.',
      'Report the scam at cybercrime.gov.in or call 1930 (National Cyber Crime Helpline) immediately.',
    ],
    otpExtra: 'OTP/PIN theft is a cybercrime — never read out or enter codes requested over SMS/call.',
    linkExtra: 'Keep screenshots of the message and URL before deleting, in case you need to file a complaint.',
  },
  hi: {
    safe: [
      'पूरी तरह भरोसा करने से पहले आधिकारिक ऐप के माध्यम से पुष्टि जरूर करें।',
      'कभी भी OTP, PIN या पासवर्ड साझा न करें — असली बैंक कभी नहीं पूछता।',
      'यदि कुछ भी अजीब लगे, तो अपने कार्ड या स्टेटमेंट पर छपे नंबर पर कॉल करें।',
    ],
    suspicious: [
      'लिंक पर क्लिक न करें — खुद आधिकारिक ऐप खोलें या वेबसाइट का पता टाइप करें।',
      'यदि आपने पहले ही क्लिक कर दिया है, तो कोई विवरण न डालें और न ही कोई फाइल इंस्टॉल करें; पेज तुरंत बंद करें।',
      'आधिकारिक वेबसाइट पर दिए नंबर से अपने बैंक या सेवा प्रदाता से पुष्टि करें।',
      'संदिग्ध SMS को 1909 पर फॉरवर्ड करें या cybercrime.gov.in पर रिपोर्ट करें।',
    ],
    high: [
      'किसी भी लिंक पर क्लिक न करें, कोई .apk डाउनलोड न करें और संदेश का जवाब न दें।',
      'अपने मैसेजिंग ऐप में भेजने वाले को तुरंत ब्लॉक और रिपोर्ट करें।',
      'यदि आपने पहले ही विवरण या OTP साझा कर दिया है, तो तुरंत अपने बैंक को कॉल करके खाता/कार्ड फ्रीज़ कराएं।',
      'तुरंत cybercrime.gov.in पर रिपोर्ट करें या 1930 (राष्ट्रीय साइबर अपराध हेल्पलाइन) पर कॉल करें।',
    ],
    otpExtra: 'OTP/PIN चोरी एक साइबर अपराध है — किसी अनजान कॉल या संदेश पर कोड कभी न बताएं।',
    linkExtra: 'शिकायत दर्ज करने के लिए संदेश हटाने से पहले स्क्रीनशॉट और URL सुरक्षित रखें।',
  },
  bn: {
    safe: [
      'সম্পূর্ণ বিশ্বাস করার আগে অফিসিয়াল অ্যাপের মাধ্যমে যাচাই করে নিন।',
      'কখনোই OTP, PIN বা পাসওয়ার্ড শেয়ার করবেন না — আসল ব্যাংক কখনো চায় না।',
      'কিছু সন্দেহজনক মনে হলে আপনার কার্ড বা স্টেটমেন্টে থাকা নম্বরে কল করুন।',
    ],
    suspicious: [
      'লিঙ্কে ক্লিক করবেন না — নিজেই অফিসিয়াল অ্যাপ খুলুন বা ওয়েবসাইটের ঠিকানা টাইপ করুন।',
      'ইতিমধ্যে ক্লিক করে থাকলে কোনো তথ্য দেবেন না বা ফাইল ইনস্টল করবেন না; পেজটি এখনই বন্ধ করুন।',
      'অফিসিয়াল ওয়েবসাইটে দেওয়া নম্বরে কল করে ব্যাংক বা সংস্থার সাথে যাচাই করুন।',
      'সন্দেহজনক SMS ১৯০৯ নম্বরে ফরওয়ার্ড করুন অথবা cybercrime.gov.in-এ রিপোর্ট করুন।',
    ],
    high: [
      'কোনো লিঙ্কে ক্লিক করবেন না, কোনো .apk ডাউনলোড করবেন না এবং উত্তর দেবেন না।',
      'আপনার মেসেজিং অ্যাপে প্রেরককে অবিলম্বে ব্লক ও রিপোর্ট করুন।',
      'ইতিমধ্যে তথ্য বা OTP দিয়ে থাকলে এখনই ব্যাংকে কল করে অ্যাকাউন্ট/কার্ড ফ্রিজ করুন।',
      'অবিলম্বে cybercrime.gov.in-এ রিপোর্ট করুন অথবা ১৯৩০ (জাতীয় সাইবার ক্রাইম হেল্পলাইন)-এ কল করুন।',
    ],
    otpExtra: 'OTP/PIN চুরি একটি সাইবার অপরাধ — কল বা SMS-এ চাওয়া কোড কখনোই বলবেন না।',
    linkExtra: 'অভিযোগ দায়েরের প্রয়োজনে বার্তা মোছার আগে স্ক্রিনশট ও লিঙ্ক সংরক্ষণ করুন।',
  },
  mr: {
    safe: [
      'पूर्ण विश्वास ठेवण्यापूर्वी अधिकृत अ‍ॅपद्वारे खात्री करून घ्या.',
      'कधीही OTP, PIN किंवा पासवर्ड शेअर करू नका — खरी बँक कधीही विचारत नाही.',
      'काही संशयास्पद वाटल्यास तुमच्या कार्डवर किंवा स्टेटमेंटवर दिलेल्या नंबरवर कॉल करा.',
    ],
    suspicious: [
      'लिंकवर क्लिक करू नका — स्वतः अधिकृत अ‍ॅप उघडा किंवा वेबसाइटचा पत्ता टाइप करा.',
      'आधीच क्लिक केले असल्यास कोणताही तपशील भरू नका किंवा फाइल इन्स्टॉल करू नका; पेज लगेच बंद करा.',
      'अधिकृत वेबसाइटवरील नंबरवर कॉल करून बँक किंवा संस्थेशी खात्री करा.',
      'संशयास्पद SMS 1909 वर फॉरवर्ड करा किंवा cybercrime.gov.in वर तक्रार करा.',
    ],
    high: [
      'कोणत्याही लिंकवर क्लिक करू नका, कोणतीही .apk फाइल डाउनलोड करू नका आणि उत्तर देऊ नका.',
      'तुमच्या मेसेजिंग अ‍ॅपमध्ये पाठवणाऱ्याला तात्काळ ब्लॉक आणि रिपोर्ट करा.',
      'तुम्ही आधीच तपशील किंवा OTP दिला असल्यास, लगेच बँकेला कॉल करून खाते/कार्ड गोठवा (Freeze).',
      'तात्काळ cybercrime.gov.in वर तक्रार करा किंवा 1930 (राष्ट्रीय सायबर गुन्हे हेल्पलाइन) वर कॉल करा.',
    ],
    otpExtra: 'OTP/PIN चोरी हा सायबर गुन्हा आहे — अनोळखी कॉल किंवा मेसेजवरून कोड कधीही सांगू नका.',
    linkExtra: 'तक्रार नोंदवण्यासाठी संदेश हटवण्यापूर्वी स्क्रीनशॉट आणि URL जपून ठेवा.',
  },
  te: {
    safe: [
      'పూర్తిగా నమ్మే ముందు అధికారిక యాప్ ద్వారా తప్పనిసరిగా నిర్ధారించుకోండి.',
      'ఎప్పుడూ OTP, PIN లేదా పాస్‌వర్డ్ పంచుకోవద్దు — నిజమైన బ్యాంక్ ఎప్పటికీ అడగదు.',
      'ఏదైనా అనుమానంగా అనిపిస్తే, మీ కార్డు లేదా స్టేట్‌మెంట్‌పై ఉన్న నంబర్‌కు కాల్ చేయండి.',
    ],
    suspicious: [
      'లింక్‌పై క్లిక్ చేయవద్దు — మీరే అధికారిక యాప్ తెరవండి లేదా వెబ్‌సైట్ చిరునామాను టైప్ చేయండి.',
      'ఇప్పటికే క్లిక్ చేసి ఉంటే, ఎటువంటి వివరాలు ఇవ్వవద్దు లేదా ఫైల్ ఇన్‌స్టాల్ చేయవద్దు; పేజీని వెంటనే మూసివేయండి.',
      'అధికారిక వెబ్‌సైట్‌లోని నంబర్ ద్వారా మీ బ్యాంక్ లేదా సంస్థతో నిర్ధారించుకోండి.',
      'అనుమానాస్పద SMS ను 1909 కు ఫార్వార్డ్ చేయండి లేదా cybercrime.gov.in లో నివేదించండి.',
    ],
    high: [
      'ఏ లింక్‌పైనా క్లిక్ చేయవద్దు, .apk ఫైల్ డౌన్‌లోడ్ చేయవద్దు, మరియు రిప్లై ఇవ్వవద్దు.',
      'మీ మెసేజింగ్ యాప్‌లో పంపినవారిని వెంటనే బ్లాక్ చేసి రిపోర్ట్ చేయండి.',
      'మీరు ఇప్పటికే వివరాలు లేదా OTP ఇచ్చి ఉంటే, వెంటనే మీ బ్యాంక్‌కు కాల్ చేసి ఖాతా/కార్డును ఫ్రీజ్ చేయండి.',
      'వెంటనే cybercrime.gov.in లో ఫిర్యాదు చేయండి లేదా 1930 (జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్) కు కాల్ చేయండి.',
    ],
    otpExtra: 'OTP/PIN దొంగతనం సైబర్ నేరం — అపరిచితులు అడిగే కోడ్‌లను ఎప్పుడూ చెప్పవద్దు.',
    linkExtra: 'ఫిర్యాదు చేయడానికి సందేశాన్ని తొలగించే ముందు స్క్రీన్‌షాట్ మరియు URL ను భద్రపరచండి.',
  },
};
