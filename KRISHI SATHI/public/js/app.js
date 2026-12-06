'use strict';

(() => {
  /* ========================================================================
     Multilingual UI Dictionary (6 Indian Languages)
     ======================================================================== */
  const I18N = {
    en: {
      brandName: 'Krishi Saathi',
      brandTagline: 'Farm, Mandi & Procurement Companion',
      languageLabel: 'Language:',
      menuBtn: 'Menu',
      navHome: 'Home',
      navProcurement: 'Procurement',
      navMarkets: 'Mandi Rates',
      navWeather: 'Weather',
      navCropCare: 'Crop Care',
      navHisab: 'Farm Hisab',
      navSaathi: 'Ask Saathi',
      navProfile: 'My Farm',
      greetingDefault: 'Namaste — plan your harvest, mandi visit, and field work in one place',
      greetingNamed: 'Namaste, {name} — here is today’s update for your farm',
      homeIntro:
        'Check crop-wise MSP and regulated mandi reference prices, reserve a procurement visit slot, inspect local farm weather before irrigating, and speak with Saathi in your own language.',
      ctaBookSlot: 'Book Procurement Slot',
      ctaVoiceSaathi: 'Speak with Saathi AI',
      ctaCheckMandi: 'Compare Mandi Rates',
      chooseCropHeading: 'Your Primary Crop',
      chooseCropSub: 'Selecting a crop updates MSP estimates, mandi comparisons, Saathi’s agronomy context, and field checklists across every page.',
      todaySummaryHeading: 'Today on Your Farm',
      cardProcurementTitle: 'Procurement Slot',
      cardProcurementLink: 'Manage procurement slot →',
      cardMandiTitle: 'MSP & Mandi Benchmark',
      cardMandiLink: 'View West Bengal mandis →',
      cardWeatherTitle: 'Local Farm Weather',
      cardWeatherLink: 'See 5-day farm forecast →',
      cardCareTitle: 'Crop Care & Leaf Check',
      cardCareLink: 'Open crop checklist & leaf check →',
      cardHisabTitle: 'Farm Hisab (Ledger)',
      cardHisabLink: 'Update income & expenses →',
      cardSaathiTitle: 'Multilingual Voice Saathi',
      cardSaathiMetric: 'Voice + 6 Languages',
      cardSaathiLink: 'Open Voice Saathi →',
      procHeading: 'Crop Procurement & Slot Booking',
      marketsHeading: 'Regulated Mandi Reference Prices',
      weatherHeading: 'Farm Weather & Spraying Advisory',
      careHeading: 'Crop Care Checklist & Leaf Symptom Check',
      hisabHeading: 'Farm Hisab — Income & Expense Ledger',
      saathiHeading: 'Ask Saathi — Voice & Text Farming Assistant',
      profileHeading: 'My Farm Profile & Data Security',
      logoutBtn: 'Log out',
      saathiWelcome:
        'Namaste! I am Saathi. You can type or tap Voice Input to ask me about MSP prices, seed rates, NPK fertiliser doses, pest symptoms, weather, or your procurement slot—and I will answer in your chosen language.',
      voicePreviewSample: 'Namaste! I am Saathi, your farming companion. Tell me how I can help with your crop today.'
    },
    hi: {
      brandName: 'कृषि साथी',
      brandTagline: 'खेती, मंडी और खरीद सहायक',
      languageLabel: 'भाषा:',
      menuBtn: 'मेनू',
      navHome: 'होम',
      navProcurement: 'खरीद बुकिंग',
      navMarkets: 'मंडी भाव',
      navWeather: 'मौसम',
      navCropCare: 'फसल देखभाल',
      navHisab: 'कृषि हिसाब',
      navSaathi: 'साथी AI',
      navProfile: 'मेरा खेत',
      greetingDefault: 'नमस्ते — अपनी फसल, मंडी और खेत के काम की योजना एक जगह बनाएं',
      greetingNamed: 'नमस्ते, {name} — आज आपके खेत का सारांश यहां है',
      homeIntro:
        'फसलवार MSP और मंडी संदर्भ भाव देखें, खरीद केंद्र का स्लॉट बुक करें, सिंचाई से पहले मौसम जांचें और अपनी भाषा में साथी से बात करें।',
      ctaBookSlot: 'खरीद स्लॉट बुक करें',
      ctaVoiceSaathi: 'साथी AI से बोलें',
      ctaCheckMandi: 'मंडी भाव देखें',
      chooseCropHeading: 'आपकी मुख्य फसल',
      chooseCropSub: 'फसल चुनने पर MSP अनुमान, मंडी तुलना, साथी सलाह और देखभाल चेकलिस्ट अपने-आप अपडेट हो जाती है।',
      todaySummaryHeading: 'आज आपके खेत के लिए',
      cardProcurementTitle: 'खरीद स्लॉट',
      cardProcurementLink: 'खरीद स्लॉट प्रबंधित करें →',
      cardMandiTitle: 'MSP और मंडी दर',
      cardMandiLink: 'पश्चिम बंगाल मंडियां देखें →',
      cardWeatherTitle: 'स्थानीय मौसम सलाह',
      cardWeatherLink: '5-दिन का मौसम देखें →',
      cardCareTitle: 'फसल देखभाल और पत्ती जांच',
      cardCareLink: 'चेकलिस्ट और पत्ती जांच खोलें →',
      cardHisabTitle: 'कृषि हिसाब (खाता)',
      cardHisabLink: 'आय और खर्च जोड़ें →',
      cardSaathiTitle: 'बहुभाषी वॉइस साथी',
      cardSaathiMetric: 'आवाज़ + 6 भाषाएं',
      cardSaathiLink: 'वॉइस साथी खोलें →',
      procHeading: 'फसल खरीद और स्लॉट बुकिंग',
      marketsHeading: 'नियंत्रित मंडी संदर्भ भाव',
      weatherHeading: 'मौसम और छिड़काव सलाह',
      careHeading: 'फसल देखभाल चेकलिस्ट और पत्ती लक्षण जांच',
      hisabHeading: 'कृषि हिसाब — आय और खर्च खाता',
      saathiHeading: 'साथी से पूछें — वॉइस और टेक्स्ट कृषि सहायक',
      profileHeading: 'मेरा खेत प्रोफ़ाइल और सुरक्षा',
      logoutBtn: 'लॉग आउट',
      saathiWelcome:
        'नमस्ते! मैं साथी हूँ। आप लिखकर या वॉइस इनपुट दबाकर MSP भाव, बीज दर, खाद की मात्रा, कीट पहचान, मौसम या खरीद स्लॉट के बारे में पूछ सकते हैं।',
      voicePreviewSample: 'नमस्ते! मैं साथी हूँ, आपकी खेती सहायक। आज मैं आपकी फसल में कैसे मदद करूँ?'
    },
    bn: {
      brandName: 'কৃষি সাথী',
      brandTagline: 'খামার, মান্ডি ও ক্রয় সহায়ক',
      languageLabel: 'ভাষা:',
      menuBtn: 'মেনু',
      navHome: 'হোম',
      navProcurement: 'ক্রয় বুকিং',
      navMarkets: 'বাজারদর',
      navWeather: 'আবহাওয়া',
      navCropCare: 'ফসলের যত্ন',
      navHisab: 'কৃষি হিসাব',
      navSaathi: 'সাথী AI',
      navProfile: 'আমার খামার',
      greetingDefault: 'নমস্কার — আপনার ফসল, মান্ডি ও জমির কাজের পরিকল্পনা এক জায়গায় করুন',
      greetingNamed: 'নমস্কার, {name} — আজকের খামার আপডেট এখানে দেখুন',
      homeIntro:
        'ফসলভিত্তিক MSP ও মান্ডির রেফারেন্স দর দেখুন, ক্রয়কেন্দ্রের স্লট বুক করুন, সেচের আগে আবহাওয়া পরীক্ষা করুন এবং নিজের ভাষায় সাথীর সঙ্গে কথা বলুন।',
      ctaBookSlot: 'ক্রয় স্লট বুক করুন',
      ctaVoiceSaathi: 'সাথী AI-এর সাথে কথা বলুন',
      ctaCheckMandi: 'বাজারদর তুলনা করুন',
      chooseCropHeading: 'আপনার প্রধান ফসল',
      chooseCropSub: 'ফসল বেছে নিলে MSP হিসাব, মান্ডি তুলনা, সাথী পরামর্শ ও পরিচর্যা তালিকা আপডেট হবে।',
      todaySummaryHeading: 'আজ আপনার খামারে',
      cardProcurementTitle: 'ক্রয় স্লট',
      cardProcurementLink: 'ক্রয় স্লট দেখুন →',
      cardMandiTitle: 'MSP ও মান্ডি দর',
      cardMandiLink: 'পশ্চিমবঙ্গের মান্ডি দেখুন →',
      cardWeatherTitle: 'স্থানীয় আবহাওয়া',
      cardWeatherLink: '৫ দিনের পূর্বাভাস দেখুন →',
      cardCareTitle: 'ফসলের যত্ন ও পাতা পরীক্ষা',
      cardCareLink: 'চেকলিস্ট ও পাতা পরীক্ষা →',
      cardHisabTitle: 'কৃষি হিসাব',
      cardHisabLink: 'আয় ও খরচ লিখুন →',
      cardSaathiTitle: 'ভয়েস সাথী AI',
      cardSaathiMetric: 'ভয়েস + ৬টি ভাষা',
      cardSaathiLink: 'ভয়েস সাথী খুলুন →',
      procHeading: 'ফসল ক্রয় ও স্লট বুকিং',
      marketsHeading: 'নিয়ন্ত্রিত মান্ডি রেফারেন্স দর',
      weatherHeading: 'খামার আবহাওয়া ও স্প্রে পরামর্শ',
      careHeading: 'ফসলের যত্ন ও পাতার লক্ষণ পরীক্ষা',
      hisabHeading: 'কৃষি হিসাব — আয় ও ব্যয় খাতা',
      saathiHeading: 'সাথীকে জিজ্ঞাসা করুন — ভয়েস ও টেক্সট সহায়ক',
      profileHeading: 'আমার খামার প্রোফাইল ও নিরাপত্তা',
      logoutBtn: 'লগ আউট',
      saathiWelcome:
        'নমস্কার! আমি সাথী। আপনি লিখে বা ভয়েস ইনপুট টিপে MSP দর, বীজের হার, সারের মাত্রা, পাতার রোগ, আবহাওয়া বা ক্রয় স্লট সম্পর্কে জিজ্ঞাসা করতে পারেন।',
      voicePreviewSample: 'নমস্কার! আমি সাথী, আপনার কৃষি সহায়ক। আজ আপনার ফসলের জন্য কীভাবে সাহায্য করতে পারি?'
    },
    mr: {
      brandName: 'कृषी साथी',
      brandTagline: 'शेती, बाजार आणि खरेदी सहाय्यक',
      languageLabel: 'भाषा:',
      menuBtn: 'मेनू',
      navHome: 'होम',
      navProcurement: 'खरेदी बुकिंग',
      navMarkets: 'बाजारभाव',
      navWeather: 'हवामान',
      navCropCare: 'पीक काळजी',
      navHisab: 'शेती हिशोब',
      navSaathi: 'साथी AI',
      navProfile: 'माझे शेत',
      greetingDefault: 'नमस्कार — तुमचा हंगाम, बाजार भेट आणि शेतातील कामाचे नियोजन एकाच ठिकाणी करा',
      greetingNamed: 'नमस्कार, {name} — आजचा तुमच्या शेताचा आढावा',
      homeIntro:
        'पीकनिहाय MSP आणि बाजार संदर्भ दर तपासा, खरेदी केंद्राचा स्लॉट बुक करा, सिंचनापूर्वी हवामान पहा आणि तुमच्या भाषेत साथीशी बोला.',
      ctaBookSlot: 'खरेदी स्लॉट बुक करा',
      ctaVoiceSaathi: 'साथी AI शी बोला',
      ctaCheckMandi: 'बाजारभाव पहा',
      chooseCropHeading: 'तुमचे मुख्य पीक',
      todaySummaryHeading: 'आज तुमच्या शेतासाठी',
      procHeading: 'पीक खरेदी आणि स्लॉट बुकिंग',
      marketsHeading: 'नियंत्रित बाजार संदर्भ दर',
      weatherHeading: 'शेती हवामान आणि फवारणी सल्ला',
      careHeading: 'पीक काळजी यादी आणि पान तपासणी',
      hisabHeading: 'शेती हिशोब — उत्पन्न आणि खर्च',
      saathiHeading: 'साथीला विचारा — व्हॉइस आणि मजकूर सहाय्यक',
      profileHeading: 'माझे शेत प्रोफाइल आणि सुरक्षा',
      logoutBtn: 'लॉग आउट',
      saathiWelcome:
        'नमस्कार! मी साथी आहे. MSP दर, बियाणे प्रमाण, खत मात्रा, कीड नियंत्रण, हवामान किंवा खरेदी स्लॉटबद्दल लिहून किंवा बोलून विचारा.',
      voicePreviewSample: 'नमस्कार! मी साथी आहे, तुमची शेती सहाय्यक. आज मी तुम्हाला कशी मदत करू शकते?'
    },
    as: {
      brandName: 'কৃষি সাথী',
      brandTagline: 'খেতি, বজাৰ আৰু ক্ৰয় সহায়ক',
      languageLabel: 'ভাষা:',
      menuBtn: 'মেনু',
      navHome: 'হোম',
      navProcurement: 'ক্ৰয় বুকিং',
      navMarkets: 'বজাৰ দৰ',
      navWeather: 'বতৰ',
      navCropCare: 'শস্যৰ যত্ন',
      navHisab: 'কৃষি হিচাপ',
      navSaathi: 'সাথী AI',
      navProfile: 'মোৰ খেতি',
      greetingDefault: 'নমস্কাৰ — শস্য বিক্ৰী, বজাৰ দৰ আৰু খেতিৰ কাম একে ঠাইতে পৰিকল্পনা কৰক',
      greetingNamed: 'নমস্কাৰ, {name} — আজিৰ আপোনাৰ খেতিৰ তথ্য',
      homeIntro:
        'শস্য অনুসৰি MSP আৰু বজাৰ দৰ চাওক, ক্ৰয় কেন্দ্ৰৰ স্লট বুক কৰক, সিঞ্চনৰ আগতে বতৰ চাওক আৰু নিজৰ ভাষাত সাথীৰ সৈতে কথা পাতক।',
      ctaBookSlot: 'ক্ৰয় স্লট বুক কৰক',
      ctaVoiceSaathi: 'সাথী AI-ৰ সৈতে কথা পাতক',
      ctaCheckMandi: 'বজাৰ দৰ চাওক',
      chooseCropHeading: 'আপোনাৰ মুখ্য শস্য',
      todaySummaryHeading: 'আজি আপোনাৰ খেতিত',
      procHeading: 'শস্য ক্ৰয় আৰু স্লট বুকিং',
      marketsHeading: 'নিয়ন্ত্ৰিত বজাৰ দৰ',
      weatherHeading: 'খেতিৰ বতৰ আৰু স্প্ৰে পৰামৰ্শ',
      careHeading: 'শস্যৰ যত্ন আৰু পাত পৰীক্ষা',
      hisabHeading: 'কৃষি হিচাপ — আয় আৰু ব্যয়',
      saathiHeading: 'সাথীক সোধক — ভয়চ আৰু টেক্সট সহায়ক',
      profileHeading: 'মোৰ খেতি প্ৰফাইল আৰু সুৰক্ষা',
      logoutBtn: 'লগ আউট',
      saathiWelcome:
        'নমস্কাৰ! মই সাথী। MSP দৰ, বীজৰ হাৰ, সাৰৰ মাত্ৰা, বতৰ বা ক্ৰয় স্লটৰ বিষয়ে লিখি বা মাইক টিপি সোধক।',
      voicePreviewSample: 'নমস্কাৰ! মই সাথী, আপোনাৰ কৃষি সহায়ক।'
    },
    od: {
      brandName: 'କୃଷି ସାଥୀ',
      brandTagline: 'ଚାଷ, ମଣ୍ଡି ଓ କ୍ରୟ ସହାୟକ',
      languageLabel: 'ଭାଷା:',
      menuBtn: 'ମେନୁ',
      navHome: 'ହୋମ୍',
      navProcurement: 'କ୍ରୟ ବୁକିଂ',
      navMarkets: 'ମଣ୍ଡି ଦର',
      navWeather: 'ପାଣିପାଗ',
      navCropCare: 'ଫସଲ ଯତ୍ନ',
      navHisab: 'କୃଷି ହିସାବ',
      navSaathi: 'ସାଥୀ AI',
      navProfile: 'ମୋ ଚାଷ ଜମି',
      greetingDefault: 'ନମସ୍କାର — ଆପଣଙ୍କ ଫସଲ, ମଣ୍ଡି ଓ ଚାଷ କାମର ଯୋଜନା ଗୋଟିଏ ସ୍ଥାନରେ କରନ୍ତୁ',
      greetingNamed: 'ନମସ୍କାର, {name} — ଆଜିର ଆପଣଙ୍କ ଚାଷ ସୂଚନା',
      homeIntro:
        'ଫସଲ ଅନୁସାରେ MSP ଓ ମଣ୍ଡି ଦର ଦେଖନ୍ତୁ, କ୍ରୟ କେନ୍ଦ୍ର ସ୍ଲଟ୍ ବୁକ୍ କରନ୍ତୁ, ଜଳସେଚନ ପୂର୍ବରୁ ପାଣିପାଗ ଦେଖନ୍ତୁ ଏବଂ ନିଜ ଭାଷାରେ ସାଥୀ ସହ କଥା ହୁଅନ୍ତୁ।',
      ctaBookSlot: 'କ୍ରୟ ସ୍ଲଟ୍ ବୁକ୍ କରନ୍ତୁ',
      ctaVoiceSaathi: 'ସାଥୀ AI ସହ କଥା ହୁଅନ୍ତୁ',
      ctaCheckMandi: 'ମଣ୍ଡି ଦର ଦେଖନ୍ତୁ',
      chooseCropHeading: 'ଆପଣଙ୍କ ମୁଖ୍ୟ ଫସଲ',
      todaySummaryHeading: 'ଆଜି ଆପଣଙ୍କ ଚାଷ ଜମିରେ',
      procHeading: 'ଫସଲ କ୍ରୟ ଓ ସ୍ଲଟ୍ ବୁକିଂ',
      marketsHeading: 'ନିୟନ୍ତ୍ରିତ ମଣ୍ଡି ସନ୍ଦର୍ଭ ଦର',
      weatherHeading: 'ଚାଷ ପାଣିପାଗ ଓ ସ୍ପ୍ରେ ପରାମର୍ଶ',
      careHeading: 'ଫସଲ ଯତ୍ନ ଓ ପତ୍ର ଲକ୍ଷଣ ଯାଞ୍ଚ',
      hisabHeading: 'କୃଷି ହିସାବ — ଆୟ ଓ ଖର୍ଚ୍ଚ',
      saathiHeading: 'ସାଥୀଙ୍କୁ ପଚାରନ୍ତୁ — ଭଏସ୍ ଓ ଟେକ୍ସଟ୍ ସହାୟକ',
      profileHeading: 'ମୋ ଚାଷ ପ୍ରୋଫାଇଲ୍ ଓ ସୁରକ୍ଷା',
      logoutBtn: 'ଲଗ୍ ଆଉଟ୍',
      saathiWelcome:
        'ନମସ୍କାର! ମୁଁ ସାଥୀ। MSP ଦର, ବିହନ ହାର, ସାର ମାତ୍ରା, ପାଣିପାଗ କିମ୍ବା କ୍ରୟ ସ୍ଲଟ୍ ବିଷୟରେ ଲେଖି କିମ୍ବା ମାଇକ୍ ଦବାଇ ପଚାରନ୍ତୁ।',
      voicePreviewSample: 'ନମସ୍କାର! ମୁଁ ସାଥୀ, ଆପଣଙ୍କ କୃଷି ସହାୟକ।'
    }
  };

  const LANG_TO_BCP47 = {
    en: 'en-IN',
    hi: 'hi-IN',
    bn: 'bn-IN',
    mr: 'mr-IN',
    as: 'as-IN',
    od: 'or-IN'
  };

  /* ========================================================================
     Application State
     ======================================================================== */
  const state = {
    route: 'home',
    lang: localStorage.getItem('ks_lang') || 'en',
    saathiLang: localStorage.getItem('ks_saathi_lang') || localStorage.getItem('ks_lang') || 'en',
    csrfToken: '',
    e2eAesKey: null,
    crops: [],
    districts: [],
    symptoms: [],
    selectedCrop: localStorage.getItem('ks_crop') || 'rice',
    selectedDistrictId: localStorage.getItem('ks_district') || 'nadia',
    gpsCoords: null,
    profile: null,
    bookings: [],
    centres: [],
    schedule: [],
    hisab: { entries: [], summary: { totalExpense: 0, totalSale: 0, netBalance: 0 } },
    checklist: { crop: 'rice', stage: '', tasks: [], completedMap: {} },
    weather: null,
    chatMessages: [],
    compressedPhotoDataUrl: '',
    saathiOrbMode: 'idle', // 'idle' | 'listening' | 'speaking'
    isListening: false
  };

  const ROUTE_TO_VIEW = {
    '/': 'home',
    '/index.html': 'home',
    '/procurement': 'procurement',
    '/markets': 'markets',
    '/weather': 'weather',
    '/crop-care': 'crop-care',
    '/hisab': 'hisab',
    '/saathi': 'saathi',
    '/profile': 'profile',
    '/help': 'procurement'
  };

  const VIEW_TO_PATH = {
    home: '/',
    procurement: '/procurement',
    markets: '/markets',
    weather: '/weather',
    'crop-care': '/crop-care',
    hisab: '/hisab',
    saathi: '/saathi',
    profile: '/profile'
  };

  /* ========================================================================
     Helpers & Shared Core Delegation (KSCore)
     ======================================================================== */
  const core = window.KSCore;

  function tr(key, langOverride) {
    const l = langOverride || state.lang;
    return (I18N[l] && I18N[l][key]) || I18N.en[key] || key;
  }

  function escHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function formatINR(num) {
    return '₹' + Math.round(Number(num || 0)).toLocaleString('en-IN');
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  async function initEndToEndEncryption(csrfToken) {
    if (!core || !csrfToken) return;
    core.setCsrfToken(csrfToken);
    const active = await core.initE2E();
    const chipLabel = document.getElementById('security-chip-label');
    if (chipLabel && active) {
      chipLabel.textContent = 'E2E AES-256 Encrypted';
    }
  }

  function apiJson(url, options = {}) {
    return core.apiJson(url, options);
  }

  function getCropObj(cropId) {
    return state.crops.find((c) => c.id === cropId) || state.crops[0] || {
      id: 'rice',
      msp: 2369,
      priceType: 'msp',
      baseMarketPrice: 2410,
      moistureLimit: '17% max moisture',
      names: { en: 'Paddy (Rice)' }
    };
  }

  function getCropName(cropId) {
    const c = getCropObj(cropId);
    return (c.names && (c.names[state.lang] || c.names.en)) || cropId;
  }

  function getActiveCoords() {
    if (state.gpsCoords) return state.gpsCoords;
    const dist = state.districts.find((d) => d.id === state.selectedDistrictId) || state.districts[0];
    if (dist) return { lat: dist.lat, lon: dist.lon, label: dist.name };
    return { lat: 23.471, lon: 88.556, label: 'Nadia, West Bengal' };
  }

  /* ========================================================================
     Opening 3D Interactive Farm Panorama Canvas
     ======================================================================== */
  function initFarm3DScene() {
    const canvas = document.getElementById('farm-3d-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let inViewport = true;
    let animId = null;

    function updatePointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((clientY - rect.top) / rect.height - 0.5) * 2;
    }

    canvas.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY));
    canvas.addEventListener('pointerleave', () => {
      pointerX = 0;
      pointerY = 0;
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        inViewport = Boolean(entries[0]?.isIntersecting);
      });
      obs.observe(canvas);
    }

    function project3D(x, y, z, w, h, camYaw, camPitch) {
      // Rotate around Y (yaw) and X (pitch)
      const cosY = Math.cos(camYaw);
      const sinY = Math.sin(camYaw);
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;

      const cosP = Math.cos(camPitch);
      const sinP = Math.sin(camPitch);
      const ry = y * cosP - rz * sinP;
      const fz = y * sinP + rz * cosP + 420;

      const fov = 370;
      const scale = fov / Math.max(80, fz);
      return {
        sx: w * 0.5 + rx * scale,
        sy: h * 0.56 - ry * scale,
        scale
      };
    }

    function drawFrame(ts) {
      const t = ts * 0.001;
      smoothX += (pointerX - smoothX) * 0.07;
      smoothY += (pointerY - smoothY) * 0.07;

      const w = canvas.width;
      const h = canvas.height;
      const camYaw = smoothX * 0.24 + (reducedMotion ? 0 : Math.sin(t * 0.45) * 0.04);
      const camPitch = -0.22 + smoothY * 0.1;
      const horizonY = h * (0.46 + smoothY * 0.03);

      // 1. Warm sunlit sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#D9EBD9');
      skyGrad.addColorStop(0.55, '#F4EBD2');
      skyGrad.addColorStop(1, '#F8DBA4');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, horizonY + 4);

      // 2. Golden sun with soft depth halo
      const sunX = w * 0.78 - smoothX * 18;
      const sunY = h * 0.22 - smoothY * 10;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 64);
      sunGlow.addColorStop(0, 'rgba(244, 172, 62, 0.95)');
      sunGlow.addColorStop(0.45, 'rgba(244, 172, 62, 0.32)');
      sunGlow.addColorStop(1, 'rgba(244, 172, 62, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 64, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#E89B2D';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 21, 0, Math.PI * 2);
      ctx.fill();

      // 3. Layered parallax distant hills
      ctx.fillStyle = '#7AA384';
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 6);
      ctx.quadraticCurveTo(w * 0.22 - smoothX * 10, horizonY - 28, w * 0.52, horizonY - 4);
      ctx.quadraticCurveTo(w * 0.8 - smoothX * 10, horizonY - 34, w, horizonY + 2);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // 4. Ground soil & irrigated terrace base
      const groundGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      groundGrad.addColorStop(0, '#5A8D5E');
      groundGrad.addColorStop(0.5, '#3A6E48');
      groundGrad.addColorStop(1, '#234B33');
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);

      // 5. 3D Perspective-Projected Crop Furrows & Swaying Stalks
      for (let row = -5; row <= 5; row++) {
        const xWorld = row * 46;
        const pNear = project3D(xWorld, -55, -180, w, h, camYaw, camPitch);
        const pFar = project3D(xWorld, -55, 220, w, h, camYaw, camPitch);

        ctx.strokeStyle = row % 2 === 0 ? 'rgba(216, 236, 190, 0.34)' : 'rgba(24, 52, 34, 0.38)';
        ctx.lineWidth = Math.max(1.5, 4 * pNear.scale * 0.6);
        ctx.beginPath();
        ctx.moveTo(pNear.sx, pNear.sy);
        ctx.lineTo(pFar.sx, pFar.sy);
        ctx.stroke();

        // Draw 3D swaying crop stalks along rows on the left & centre
        if (row <= 1) {
          for (let z = 180; z >= -150; z -= 42) {
            const sway = reducedMotion ? 0 : Math.sin(t * 2.1 + row * 0.8 + z * 0.03) * 6;
            const base = project3D(xWorld, -55, z, w, h, camYaw, camPitch);
            const tip = project3D(xWorld + sway, -18, z, w, h, camYaw, camPitch);

            ctx.strokeStyle = '#9ED07E';
            ctx.lineWidth = Math.max(1.2, 2.4 * base.scale);
            ctx.beginPath();
            ctx.moveTo(base.sx, base.sy);
            ctx.quadraticCurveTo((base.sx + tip.sx) * 0.5, base.sy - 10 * base.scale, tip.sx, tip.sy);
            ctx.stroke();

            // Golden grain head
            ctx.fillStyle = '#ECC05B';
            ctx.beginPath();
            ctx.ellipse(tip.sx, tip.sy, Math.max(1.8, 3.2 * tip.scale), Math.max(3, 5.5 * tip.scale), 0.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 6. 3D Isometric Krishak Bazar Procurement Barn (right terrace)
      const bx = 128;
      const by = -52;
      const bz = 20;
      const bw = 64;
      const bh = 46;
      const bd = 44;

      const fBL = project3D(bx - bw, by, bz - bd, w, h, camYaw, camPitch);
      const fBR = project3D(bx + bw, by, bz - bd, w, h, camYaw, camPitch);
      const fTR = project3D(bx + bw, by + bh, bz - bd, w, h, camYaw, camPitch);
      const fTL = project3D(bx - bw, by + bh, bz - bd, w, h, camYaw, camPitch);
      const bBR = project3D(bx + bw, by, bz + bd, w, h, camYaw, camPitch);
      const bTR = project3D(bx + bw, by + bh, bz + bd, w, h, camYaw, camPitch);
      const roofFront = project3D(bx, by + bh + 28, bz - bd, w, h, camYaw, camPitch);
      const roofBack = project3D(bx, by + bh + 28, bz + bd, w, h, camYaw, camPitch);

      // Barn side wall (shaded)
      ctx.fillStyle = '#DED7C4';
      ctx.beginPath();
      ctx.moveTo(fBR.sx, fBR.sy);
      ctx.lineTo(bBR.sx, bBR.sy);
      ctx.lineTo(bTR.sx, bTR.sy);
      ctx.lineTo(fTR.sx, fTR.sy);
      ctx.closePath();
      ctx.fill();

      // Barn front wall (lit)
      ctx.fillStyle = '#FFFDF7';
      ctx.strokeStyle = '#1F4D3A';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(fBL.sx, fBL.sy);
      ctx.lineTo(fBR.sx, fBR.sy);
      ctx.lineTo(fTR.sx, fTR.sy);
      ctx.lineTo(fTL.sx, fTL.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Barn doorway
      const dBL = project3D(bx - 16, by, bz - bd - 1, w, h, camYaw, camPitch);
      const dTR = project3D(bx + 16, by + 30, bz - bd - 1, w, h, camYaw, camPitch);
      ctx.fillStyle = '#2B5B43';
      ctx.fillRect(dBL.sx, dTR.sy, dTR.sx - dBL.sx, dBL.sy - dTR.sy);

      // Pitched 3D roof
      ctx.fillStyle = '#1B4735';
      ctx.beginPath();
      ctx.moveTo(fTL.sx - 5, fTL.sy + 2);
      ctx.lineTo(roofFront.sx, roofFront.sy);
      ctx.lineTo(fTR.sx + 5, fTR.sy + 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#143628';
      ctx.beginPath();
      ctx.moveTo(roofFront.sx, roofFront.sy);
      ctx.lineTo(roofBack.sx, roofBack.sy);
      ctx.lineTo(bTR.sx + 4, bTR.sy + 2);
      ctx.lineTo(fTR.sx + 5, fTR.sy + 2);
      ctx.closePath();
      ctx.fill();

      // Stacked 3D Harvest Grain Sacks in front of shed
      const sacks = [
        { x: bx - 46, y: by + 8, z: bz - bd - 18 },
        { x: bx - 28, y: by + 8, z: bz - bd - 18 },
        { x: bx - 37, y: by + 20, z: bz - bd - 18 }
      ];
      for (const s of sacks) {
        const p = project3D(s.x, s.y, s.z, w, h, camYaw, camPitch);
        ctx.fillStyle = '#D5A25A';
        ctx.strokeStyle = '#6E4B1F';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(p.sx - 10 * p.scale, p.sy - 7 * p.scale, 20 * p.scale, 13 * p.scale, 4);
        ctx.fill();
        ctx.stroke();
      }

      // 7. 3D Rotating Farm Wind Vane / Turbine
      const towerBase = project3D(210, -50, 90, w, h, camYaw, camPitch);
      const towerTop = project3D(210, 42, 90, w, h, camYaw, camPitch);
      ctx.strokeStyle = '#436451';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(towerBase.sx, towerBase.sy);
      ctx.lineTo(towerTop.sx, towerTop.sy);
      ctx.stroke();

      const bladeAngle = reducedMotion ? 0.5 : t * 1.8;
      for (let i = 0; i < 3; i++) {
        const ang = bladeAngle + (i * Math.PI * 2) / 3;
        ctx.strokeStyle = '#FFFDF7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(towerTop.sx, towerTop.sy);
        ctx.lineTo(towerTop.sx + Math.cos(ang) * 20, towerTop.sy + Math.sin(ang) * 20);
        ctx.stroke();
      }

      if (!reducedMotion && inViewport && !document.hidden && state.route === 'home') {
        animId = requestAnimationFrame(drawFrame);
      } else {
        animId = null;
      }
    }

    function ensureRunning() {
      if (!animId) {
        animId = requestAnimationFrame(drawFrame);
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && state.route === 'home') ensureRunning();
    });

    window.__kickFarm3D = ensureRunning;
    ensureRunning();
  }

  /* ========================================================================
     Ask Saathi 3D Voice Resonance Sphere Canvas
     ======================================================================== */
  function initSaathiOrb3D() {
    const canvas = document.getElementById('saathi-3d-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let animId = null;

    function drawOrb(ts) {
      const t = ts * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;

      ctx.fillStyle = '#122E21';
      ctx.fillRect(0, 0, w, h);

      const mode = state.saathiOrbMode;
      const baseRadius = mode === 'speaking' ? 50 + Math.sin(t * 9) * 6 : mode === 'listening' ? 50 + Math.sin(t * 6) * 5 : 46 + Math.sin(t * 2) * 2;
      const primaryCol = mode === 'listening' ? '#F3B34C' : mode === 'speaking' ? '#9EE39A' : '#7BC488';

      // Soft core glow
      const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, baseRadius * 1.45);
      glow.addColorStop(0, mode === 'listening' ? 'rgba(243, 179, 76, 0.45)' : 'rgba(158, 227, 154, 0.42)');
      glow.addColorStop(1, 'rgba(18, 46, 33, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // 3D Latitude & Longitude Harmonic Rings
      const rings = 5;
      for (let r = 0; r < rings; r++) {
        const tiltX = t * (mode === 'idle' ? 0.6 : 1.5) + (r * Math.PI) / rings;
        const tiltY = t * 0.45 + r * 0.6;
        ctx.strokeStyle = r % 2 === 0 ? primaryCol : 'rgba(247, 244, 236, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let a = 0; a <= 48; a++) {
          const theta = (a / 48) * Math.PI * 2;
          const wave = mode === 'idle' ? 1 : 1 + Math.sin(theta * 4 + t * 8) * 0.08;
          const rad = baseRadius * wave;
          const x = Math.cos(theta) * rad;
          const y = Math.sin(theta) * Math.cos(tiltX) * rad;
          const z = Math.sin(theta) * Math.sin(tiltX) * rad;

          const rx = x * Math.cos(tiltY) - z * Math.sin(tiltY);
          const rz = x * Math.sin(tiltY) + z * Math.cos(tiltY);
          const perspective = 180 / (180 + rz);
          const sx = cx + rx * perspective;
          const sy = cy + y * perspective;
          if (a === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      if (!reducedMotion && !document.hidden && state.route === 'saathi') {
        animId = requestAnimationFrame(drawOrb);
      } else {
        animId = null;
      }
    }

    function ensureOrbRunning() {
      if (!animId) animId = requestAnimationFrame(drawOrb);
    }

    window.__kickSaathiOrb3D = ensureOrbRunning;
    ensureOrbRunning();
  }

  /* ========================================================================
     Sweet Natural Multilingual Voice Synthesis & Speech Recognition
     ======================================================================== */
  const SWEET_VOICE_KEYWORDS = [
    'swara', 'neerja', 'tanishaa', 'aarohi', 'shruti', 'kalpana', 'heera',
    'veena', 'lekha', 'nabanita', 'subhashini', 'natural', 'online', 'neural',
    'google हिन्दी', 'google বাংলা', 'aria', 'jenny', 'zira', 'female'
  ];

  function scoreVoiceSweetness(voice, targetLang) {
    const vLang = (voice.lang || '').toLowerCase();
    const vName = (voice.name || '').toLowerCase();
    const prefix = targetLang.slice(0, 2).toLowerCase();
    const bcp = (LANG_TO_BCP47[targetLang] || 'en-IN').toLowerCase();

    let score = 0;
    if (vLang === bcp) score += 100;
    else if (vLang.startsWith(prefix)) score += 75;
    else if (['as', 'od', 'mr'].includes(targetLang) && (vLang === 'hi-in' || vLang === 'bn-in')) score += 35;
    else if (vLang === 'en-in') score += 20;
    else return -1;

    for (let i = 0; i < SWEET_VOICE_KEYWORDS.length; i++) {
      if (vName.includes(SWEET_VOICE_KEYWORDS[i])) {
        score += 45 - i;
      }
    }
    if (vName.includes('male') && !vName.includes('female')) {
      score -= 25;
    }
    return score;
  }

  function populateVoiceDropdown() {
    const sel = document.getElementById('saathi-voice-select');
    if (!sel || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    const prev = sel.value || 'auto';

    const ranked = voices
      .map((v) => ({ voice: v, score: scoreVoiceSweetness(v, state.saathiLang) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    sel.innerHTML =
      '<option value="auto">Warm Natural Female Voice (Auto)</option>' +
      ranked
        .map((x) => `<option value="${escHtml(x.voice.name)}">${escHtml(x.voice.name)} (${escHtml(x.voice.lang)})</option>`)
        .join('');

    if ([...sel.options].some((o) => o.value === prev)) {
      sel.value = prev;
    }
  }

  function pickBestVoice(langCode) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) return null;

    const chosenName = document.getElementById('saathi-voice-select')?.value;
    if (chosenName && chosenName !== 'auto') {
      const exact = voices.find((v) => v.name === chosenName);
      if (exact) return exact;
    }

    let best = null;
    let bestScore = -1;
    for (const v of voices) {
      const sc = scoreVoiceSweetness(v, langCode);
      if (sc > bestScore) {
        bestScore = sc;
        best = v;
      }
    }
    return best || voices.find((v) => v.lang.toLowerCase().includes('in')) || voices[0];
  }

  function updateSaathiStateUi(mode, customText) {
    state.saathiOrbMode = mode;
    const label = document.getElementById('saathi-state-label');
    const stopBtn = document.getElementById('saathi-stop-voice-btn');
    if (stopBtn) stopBtn.hidden = mode !== 'speaking';
    if (label) {
      if (customText) {
        label.textContent = customText;
      } else if (mode === 'listening') {
        label.textContent = 'Listening to your voice…';
      } else if (mode === 'speaking') {
        label.textContent = 'Saathi is speaking…';
      } else {
        label.textContent = 'Ready to listen & speak';
      }
    }
    if (window.__kickSaathiOrb3D) window.__kickSaathiOrb3D();
  }

  function stopSaathiSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    updateSaathiStateUi('idle');
  }

  function speakSweetly(text, langOverride) {
    if (!('speechSynthesis' in window) || !text) return;
    const targetLang = langOverride || state.saathiLang || state.lang;
    window.speechSynthesis.cancel();

    // Clean symbols so speech sounds warm and conversational
    const spokenClean = String(text)
      .replace(/₹\s*(\d[\d,]*)/g, '$1 rupees ')
      .replace(/\bqtl\b/gi, 'quintals')
      .replace(/[→•*#_`]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Split long paragraphs on sentence boundaries so browsers never truncate mid-utterance
    const sentences = spokenClean.match(/[^.!?।]+[.!?।]?/g) || [spokenClean];
    const voice = pickBestVoice(targetLang);
    const bcp47 = LANG_TO_BCP47[targetLang] || 'en-IN';

    let idx = 0;
    updateSaathiStateUi('speaking');

    function speakNext() {
      if (idx >= sentences.length) {
        updateSaathiStateUi('idle');
        return;
      }
      const part = sentences[idx++].trim();
      if (!part) {
        speakNext();
        return;
      }
      const utter = new SpeechSynthesisUtterance(part);
      utter.lang = voice?.lang || bcp47;
      if (voice) utter.voice = voice;
      // Warm, clear, pleasant female-leaning cadence
      utter.pitch = 1.07;
      utter.rate = 0.96;
      utter.volume = 1.0;
      utter.onend = speakNext;
      utter.onerror = () => updateSaathiStateUi('idle');
      window.speechSynthesis.speak(utter);
    }

    speakNext();
  }

  function toggleVoiceRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const feedback = document.getElementById('saathi-voice-feedback');
    const micBtn = document.getElementById('saathi-voice-btn');
    const micLabel = document.getElementById('saathi-mic-label');
    const inputEl = document.getElementById('saathi-input');

    if (!SpeechRec) {
      if (feedback) {
        feedback.textContent = 'Voice input requires Chrome or Edge. You can still type your question and hear Saathi’s voice answers!';
        feedback.hidden = false;
      }
      return;
    }

    if (state.isListening && window.__activeRecognition) {
      try {
        window.__activeRecognition.stop();
      } catch {
        // Ignore
      }
      return;
    }

    stopSaathiSpeech();
    const rec = new SpeechRec();
    window.__activeRecognition = rec;
    rec.lang = LANG_TO_BCP47[state.saathiLang] || 'en-IN';
    rec.interimResults = true;
    rec.continuous = false;

    state.isListening = true;
    if (micBtn) micBtn.setAttribute('aria-pressed', 'true');
    if (micLabel) micLabel.textContent = 'Listening…';
    if (feedback) {
      feedback.textContent = `Listening in ${rec.lang} — speak your farming question clearly…`;
      feedback.hidden = false;
    }
    updateSaathiStateUi('listening');

    let finalTranscript = '';

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0]?.transcript || '';
        if (event.results[i].isFinal) finalTranscript += piece;
        else interim += piece;
      }
      if (inputEl) {
        inputEl.value = (finalTranscript || interim).trim();
      }
    };

    rec.onerror = (ev) => {
      if (feedback) {
        feedback.textContent =
          ev.error === 'not-allowed'
            ? 'Microphone access was blocked. Allow microphone permission in your browser settings to speak.'
            : 'Could not catch audio clearly. Tap Voice Input to try again, or type your question.';
        feedback.hidden = false;
      }
    };

    rec.onend = () => {
      state.isListening = false;
      if (micBtn) micBtn.setAttribute('aria-pressed', 'false');
      if (micLabel) micLabel.textContent = 'Voice Input';
      updateSaathiStateUi('idle');

      const captured = (finalTranscript || inputEl?.value || '').trim();
      if (captured && finalTranscript.trim()) {
        if (feedback) feedback.hidden = true;
        if (inputEl) inputEl.value = '';
        sendSaathiQuestion(captured, true);
      }
    };

    try {
      rec.start();
    } catch {
      state.isListening = false;
      updateSaathiStateUi('idle');
    }
  }

  /* ========================================================================
     Accessible Form Validation Delegation (via KSCore.forms)
     ======================================================================== */
  const srAnnouncer = document.getElementById('sr-announcer');
  const validateSingleControl = (input, announce = false) => core.forms.validateSingleControl(input, announce);
  const clearFieldState = (input) => core.forms.clearFieldState(input);
  const validateWholeForm = (form) => core.forms.validateWholeForm(form);
  const applyServerFieldErrors = (form, fieldMap) => core.forms.applyServerFieldErrors(form, fieldMap);
  const showFormFeedback = (elId, message, isError = false) => core.forms.showFormFeedback(elId, message, isError);

  function initFormValidationListeners() {
    core.forms.init({
      skipIds: [
        'lang-select',
        'market-crop-select',
        'market-district-select',
        'weather-district-select',
        'care-crop-select',
        'saathi-lang-select',
        'saathi-voice-select'
      ]
    });
  }

  /* ========================================================================
     Navigation & Mobile Menu
     ======================================================================== */
  const navContainer = document.querySelector('.site-nav');
  const menuToggleBtn = document.getElementById('menu-toggle');

  function setMobileMenuOpen(open) {
    if (!navContainer || !menuToggleBtn) return;
    navContainer.classList.toggle('is-open', open);
    menuToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function navigateTo(viewName, pushHistory = true) {
    const validView = VIEW_TO_PATH[viewName] ? viewName : 'home';
    state.route = validView;

    document.querySelectorAll('.app-view').forEach((sec) => {
      sec.hidden = sec.id !== `view-${validView}`;
    });

    document.querySelectorAll('#primary-menu a[data-nav]').forEach((link) => {
      if (link.dataset.nav === validView) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    // Always close the mobile menu after selecting a link
    setMobileMenuOpen(false);

    if (pushHistory) {
      const targetPath = VIEW_TO_PATH[validView] || '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ view: validView }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const activeSection = document.getElementById(`view-${validView}`);
    const activeHeading = activeSection?.querySelector('h1');
    if (activeHeading) {
      const titlePrefix = activeHeading.textContent.trim();
      document.title = `${titlePrefix} — Krishi Saathi`;
      if (pushHistory && srAnnouncer) {
        srAnnouncer.textContent = titlePrefix;
      }
    }

    if (validView === 'home' && window.__kickFarm3D) window.__kickFarm3D();
    if (validView === 'saathi' && window.__kickSaathiOrb3D) window.__kickSaathiOrb3D();
    if (validView === 'markets') loadMarketsData();
    if (validView === 'weather') loadWeatherData();
    if (validView === 'procurement') loadCentresData();
    if (validView === 'crop-care') loadChecklistForCrop(state.selectedCrop);
  }

  function initNavigation() {
    if (menuToggleBtn) {
      menuToggleBtn.addEventListener('click', () => {
        const isOpen = menuToggleBtn.getAttribute('aria-expanded') === 'true';
        setMobileMenuOpen(!isOpen);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navContainer && navContainer.classList.contains('is-open')) {
        setMobileMenuOpen(false);
        if (menuToggleBtn) menuToggleBtn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (navContainer && navContainer.classList.contains('is-open')) {
        if (!e.target.closest('.site-nav')) {
          setMobileMenuOpen(false);
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1040 && navContainer && navContainer.classList.contains('is-open')) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-nav]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      navigateTo(link.dataset.nav, true);
    });

    window.addEventListener('popstate', () => {
      const view = ROUTE_TO_VIEW[window.location.pathname] || 'home';
      navigateTo(view, false);
    });
  }

  /* ========================================================================
     UI Rendering & Synchronisation
     ======================================================================== */
  function applyTranslations() {
    document.documentElement.lang = state.lang;
    const langSelect = document.getElementById('lang-select');
    if (langSelect) langSelect.value = state.lang;
    const saathiLangSel = document.getElementById('saathi-lang-select');
    if (saathiLangSel) saathiLangSel.value = state.saathiLang;
    const profLang = document.getElementById('prof-lang');
    if (profLang && !state.profile) profLang.value = state.lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const text = tr(key);
      if (text) el.textContent = text;
    });

    populateCropSelectors();
    renderHomeCropPicker();
    renderHomeSummary();
    populateVoiceDropdown();
  }

  function populateCropSelectors() {
    const selectorIds = ['msp-crop', 'book-crop', 'market-crop-select', 'care-crop-select', 'check-crop', 'prof-crop'];
    for (const id of selectorIds) {
      const sel = document.getElementById(id);
      if (!sel) continue;
      const prev = sel.value || state.selectedCrop;
      sel.innerHTML = state.crops
        .map((c) => `<option value="${escHtml(c.id)}">${escHtml(getCropName(c.id))}</option>`)
        .join('');
      sel.value = state.crops.some((c) => c.id === prev) ? prev : state.selectedCrop;
    }
  }

  function populateDistrictSelectors() {
    const ids = ['market-district-select', 'weather-district-select'];
    for (const id of ids) {
      const sel = document.getElementById(id);
      if (!sel) continue;
      sel.innerHTML = state.districts
        .map((d) => `<option value="${escHtml(d.id)}">${escHtml(d.name)}</option>`)
        .join('');
      sel.value = state.selectedDistrictId;
    }
  }

  function populateSymptomSelector() {
    const sel = document.getElementById('check-symptom');
    if (!sel) return;
    sel.innerHTML =
      '<option value="">— Select visible symptom —</option>' +
      state.symptoms.map((s) => `<option value="${escHtml(s.id)}">${escHtml(s.label)}</option>`).join('');
  }

  function renderHomeCropPicker() {
    const grid = document.getElementById('home-crop-grid');
    const badge = document.getElementById('active-crop-badge');
    if (badge) {
      badge.textContent = `Selected: ${getCropName(state.selectedCrop)}`;
    }
    if (!grid) return;
    grid.innerHTML = state.crops
      .map((c) => {
        const active = c.id === state.selectedCrop;
        const rateNote = c.msp ? `MSP ${formatINR(c.msp)}/qtl` : `Ref ${formatINR(c.baseMarketPrice)}/qtl`;
        return `
          <button
            type="button"
            class="crop-btn"
            data-crop-pick="${escHtml(c.id)}"
            aria-pressed="${active ? 'true' : 'false'}"
          >
            <strong>${escHtml(getCropName(c.id))}</strong>
            <small>${escHtml(rateNote)}</small>
          </button>
        `;
      })
      .join('');
  }

  function renderHomeSummary() {
    const heading = document.getElementById('home-heading');
    const locLine = document.getElementById('home-location-line');
    const coords = getActiveCoords();

    if (locLine) {
      locLine.textContent = state.profile?.village || coords.label;
    }
    if (heading) {
      if (state.profile?.name) {
        heading.textContent = tr('greetingNamed').replace('{name}', state.profile.name.split(' ')[0]);
      } else {
        heading.textContent = tr('greetingDefault');
      }
    }

    const activeBookings = state.bookings.filter((b) => b.status !== 'Cancelled');
    const bookMetric = document.getElementById('home-booking-metric');
    const bookDetail = document.getElementById('home-booking-detail');
    if (bookMetric && bookDetail) {
      if (activeBookings.length > 0) {
        const b = activeBookings[0];
        bookMetric.textContent = `Token ${b.token}`;
        bookDetail.textContent = `${b.centreName} · ${b.visitDate} (${b.slotTime}) · ${b.quantityQuintals} qtl`;
      } else {
        bookMetric.textContent = 'No slot booked';
        bookDetail.textContent = 'Reserve a date and time slot before bringing produce to a Krishak Bazar yard.';
      }
    }

    const cropObj = getCropObj(state.selectedCrop);
    const rate = cropObj.msp || cropObj.baseMarketPrice;
    const priceMetric = document.getElementById('home-price-metric');
    const priceDetail = document.getElementById('home-price-detail');
    const hudRate = document.getElementById('hud-crop-rate');
    if (hudRate) hudRate.textContent = `${formatINR(rate)} / qtl`;
    if (priceMetric && priceDetail) {
      priceMetric.textContent = `${formatINR(rate)} / quintal`;
      priceDetail.textContent = cropObj.msp
        ? `Notified MSP for ${getCropName(cropObj.id)} (${cropObj.moistureLimit}).`
        : `Mandi reference benchmark for ${getCropName(cropObj.id)} (${cropObj.moistureLimit}).`;
    }

    const weatherMetric = document.getElementById('home-weather-metric');
    const weatherDetail = document.getElementById('home-weather-detail');
    const hudWeather = document.getElementById('hud-weather-now');
    if (state.weather) {
      const condText = `${state.weather.current.tempC}°C · ${weatherCodeLabel(state.weather.current.weatherCode)}`;
      if (weatherMetric) weatherMetric.textContent = condText;
      if (weatherDetail) weatherDetail.textContent = state.weather.advisory.headline;
      if (hudWeather) hudWeather.textContent = condText;
    }

    const careMetric = document.getElementById('home-care-metric');
    const careDetail = document.getElementById('home-care-detail');
    if (careMetric && careDetail) {
      const total = state.checklist.tasks.length;
      const done = state.checklist.tasks.filter((t) => state.checklist.completedMap[t.id]).length;
      careMetric.textContent = `${done} / ${total} tasks done`;
      careDetail.textContent = `${getCropName(state.checklist.crop)} — ${state.checklist.stage}`;
    }

    const hisabMetric = document.getElementById('home-hisab-metric');
    const hisabDetail = document.getElementById('home-hisab-detail');
    if (hisabMetric && hisabDetail) {
      const s = state.hisab.summary;
      const prefix = s.netBalance >= 0 ? '+' : '-';
      hisabMetric.textContent = s.netBalance === 0 ? '₹0 net balance' : `${prefix}${formatINR(Math.abs(s.netBalance))} net`;
      hisabDetail.textContent = `Sales: ${formatINR(s.totalSale)} · Expenses: ${formatINR(s.totalExpense)}`;
    }
  }

  function updateMspEstimatorDisplay() {
    const cropId = document.getElementById('msp-crop')?.value || state.selectedCrop;
    const qtyRaw = Number(document.getElementById('msp-qty')?.value || 10);
    const qty = Number.isFinite(qtyRaw) && qtyRaw > 0 ? qtyRaw : 0;
    const cropObj = getCropObj(cropId);
    const rate = cropObj.msp || cropObj.baseMarketPrice;
    const total = Math.round(rate * qty);

    const rateEl = document.getElementById('msp-rate-line');
    const totalEl = document.getElementById('msp-total-line');
    const qualEl = document.getElementById('msp-quality-line');
    if (rateEl) {
      rateEl.textContent = cropObj.msp
        ? `Notified MSP for ${getCropName(cropId)}: ${formatINR(rate)} / quintal`
        : `Mandi reference benchmark for ${getCropName(cropId)}: ${formatINR(rate)} / quintal`;
    }
    if (totalEl) totalEl.textContent = `Estimated gross value (${qty} qtl): ${formatINR(total)}`;
    if (qualEl) qualEl.textContent = `Quality requirement: ${cropObj.moistureLimit}`;
  }

  /* ========================================================================
     Procurement Centres & Bookings
     ======================================================================== */
  async function loadCentresData() {
    try {
      const coords = getActiveCoords();
      const dateVal = document.getElementById('book-date')?.value || todayIso();
      const data = await apiJson(
        `/api/centres?lat=${encodeURIComponent(coords.lat)}&lon=${encodeURIComponent(coords.lon)}&date=${encodeURIComponent(dateVal)}`
      );
      state.centres = data.centres || [];
      state.schedule = data.schedule || [];
      renderCentresAndBookingSelects();
      renderScheduleTable();
      renderProcurementJourney();
    } catch {
      // Keep UI usable
    }
  }

  function renderCentresAndBookingSelects() {
    const centreSel = document.getElementById('book-centre');
    const slotSel = document.getElementById('book-slot');
    const statusNote = document.getElementById('centres-location-status');
    const coords = getActiveCoords();

    if (statusNote) {
      statusNote.textContent = `Sorted by distance from ${coords.label}.`;
    }

    if (centreSel && state.centres.length > 0) {
      const currentVal = centreSel.value;
      centreSel.innerHTML = state.centres
        .map((c) => {
          const distText = c.distanceKm != null ? ` (${c.distanceKm} km)` : '';
          return `<option value="${escHtml(c.id)}">${escHtml(c.name)} — ${escHtml(c.district)}${escHtml(distText)}</option>`;
        })
        .join('');
      if (state.centres.some((c) => c.id === currentVal)) {
        centreSel.value = currentVal;
      }
      updateBookingSlotsForCentre(centreSel.value, slotSel);
    }

    const grid = document.getElementById('centres-grid');
    if (grid) {
      grid.innerHTML = state.centres
        .map((c) => {
          const acceptedNames = c.acceptedCrops.map((id) => getCropName(id)).join(', ');
          const distLabel = c.distanceKm != null ? `${c.distanceKm} km away` : c.district;
          return `
            <article class="card card-3d">
              <div class="section-header section-header--tight">
                <h3>${escHtml(c.name)}</h3>
                <span class="status-pill">${escHtml(c.remainingSlots)} slots open</span>
              </div>
              <p class="muted small-text">${escHtml(c.district)} · ${escHtml(distLabel)} · ${escHtml(c.hours)}</p>
              <p class="small-text"><strong>Crops:</strong> ${escHtml(acceptedNames)}</p>
              <button type="button" class="btn btn-secondary btn-sm" data-choose-centre="${escHtml(c.id)}">
                Select This Centre
              </button>
            </article>
          `;
        })
        .join('');
    }
  }

  function updateBookingSlotsForCentre(centreId, slotSelectEl) {
    const sel = slotSelectEl || document.getElementById('book-slot');
    if (!sel) return;
    const centre = state.centres.find((c) => c.id === centreId) || state.centres[0];
    const slots = centre ? centre.slots : ['08:00 AM – 10:30 AM', '10:30 AM – 01:00 PM', '02:00 PM – 04:30 PM'];
    const prev = sel.value;
    sel.innerHTML = slots.map((s) => `<option value="${escHtml(s)}">${escHtml(s)}</option>`).join('');
    if (slots.includes(prev)) sel.value = prev;
  }

  function renderScheduleTable() {
    const tbody = document.getElementById('proc-schedule-body');
    if (!tbody) return;
    tbody.innerHTML = state.schedule
      .map(
        (row) => `
          <tr>
            <td><strong>${escHtml(row.label)}</strong></td>
            <td>${escHtml(row.hours)}</td>
            <td>${escHtml(row.crops)}</td>
            <td>${escHtml(row.status)}</td>
          </tr>
        `
      )
      .join('');
  }

  function renderProcurementJourney() {
    const container = document.getElementById('procurement-journey');
    const pill = document.getElementById('journey-status-pill');
    const subtitle = document.getElementById('journey-subtitle');
    if (!container) return;

    const active = state.bookings.find((b) => b.status !== 'Cancelled') || null;
    if (!active) {
      if (pill) pill.textContent = 'Ready to book';
      if (subtitle) {
        subtitle.textContent = 'Reserve a centre time slot below to generate your digital token and track queue progress.';
      }
      container.innerHTML =
        '<p class="muted">No active token yet. Book a slot in the form above to see live queue wait estimates and payment milestones.</p>';
      return;
    }

    const centreInfo = state.centres.find((c) => c.id === active.centreId);
    const queueAhead = centreInfo ? Math.max(1, centreInfo.bookedCount) : 8;
    const estWaitMin = Math.min(90, queueAhead * 4);
    if (pill) pill.textContent = `Token ${active.token}`;
    if (subtitle) {
      subtitle.textContent = `${active.centreName} · ${active.visitDate} (${active.slotTime}) · Est. wait ~${estWaitMin} min (${queueAhead} ahead)`;
    }

    const steps = [
      { label: '1. Slot Booked', detail: `Token ${active.token} confirmed`, state: 'is-done' },
      { label: '2. Yard Queue', detail: `~${estWaitMin} min est. wait`, state: 'is-current' },
      { label: '3. FAQ Moisture Check', detail: 'Bring clean, dry produce', state: '' },
      { label: '4. Weighment Slip', detail: `Est. ${formatINR(active.estimatedValue)}`, state: '' },
      { label: '5. Direct Bank Credit', detail: 'Aadhaar-linked passbook', state: '' }
    ];

    container.innerHTML = `<ol class="journey-stepper">${steps
      .map(
        (s) =>
          `<li class="journey-step ${s.state}"><strong>${escHtml(s.label)}</strong><span>${escHtml(s.detail)}</span></li>`
      )
      .join('')}</ol>`;
  }

  function renderBookingsList() {
    renderProcurementJourney();
    const wrap = document.getElementById('bookings-list');
    if (!wrap) return;
    if (state.bookings.length === 0) {
      wrap.innerHTML = '<p class="muted">You have not booked any procurement slots yet. Fill in the booking form above to generate your visit token.</p>';
      return;
    }
    wrap.innerHTML = state.bookings
      .map((b) => {
        const isCancelled = b.status === 'Cancelled';
        return `
          <div class="record-item">
            <div class="record-main">
              <strong>
                <span class="token-badge">${escHtml(b.token)}</span>
                ${escHtml(b.centreName)}
              </strong>
              <p class="record-meta">
                ${escHtml(getCropName(b.crop))} · ${escHtml(b.quantityQuintals)} qtl · Est. ${escHtml(formatINR(b.estimatedValue))} ·
                Date: ${escHtml(b.visitDate)} (${escHtml(b.slotTime)})
              </p>
              <p class="record-meta">
                Farmer: ${escHtml(b.farmerName)} · Phone: <a href="tel:+91${escHtml(b.mobile)}">+91 ${escHtml(b.mobile)}</a> ·
                Status: <strong>${escHtml(b.status)}</strong>
              </p>
            </div>
            <div class="record-side">
              ${
                !isCancelled
                  ? `<button type="button" class="btn btn-danger btn-sm" data-cancel-booking="${b.id}">Cancel Slot</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ========================================================================
     Mandi Reference Prices
     ======================================================================== */
  async function loadMarketsData() {
    const cropSel = document.getElementById('market-crop-select');
    const cropId = cropSel?.value || state.selectedCrop;
    const coords = getActiveCoords();
    try {
      const data = await apiJson(
        `/api/markets?crop=${encodeURIComponent(cropId)}&lat=${encodeURIComponent(coords.lat)}&lon=${encodeURIComponent(coords.lon)}`
      );
      renderMarkets(data, coords.label);
    } catch {
      // Ignore transient errors
    }
  }

  function renderMarkets(data, locLabel) {
    const locNote = document.getElementById('market-location-note');
    const mspSum = document.getElementById('market-msp-summary');
    const barsEl = document.getElementById('market-bars');
    const tbody = document.getElementById('market-table-body');
    const srcNote = document.getElementById('market-source-note');

    if (locNote) locNote.textContent = `Showing regulated e-NAM / Krishak Bazar yards sorted near ${locLabel}.`;
    if (mspSum) {
      mspSum.textContent = data.crop.msp
        ? `${getCropName(data.crop.id)} — Notified MSP: ${formatINR(data.crop.msp)} / quintal · ${data.crop.moistureLimit}`
        : `${getCropName(data.crop.id)} — Horticulture crop (no notified MSP) · ${data.crop.moistureLimit}`;
    }
    if (srcNote) srcNote.textContent = data.sourceNote;

    const markets = data.markets || [];
    const maxPrice = Math.max(...markets.map((m) => m.modalPrice), 1);

    if (barsEl) {
      barsEl.innerHTML = markets
        .map((m) => {
          const pct = Math.max(25, Math.round((m.modalPrice / maxPrice) * 100));
          return `
            <div class="bar-row">
              <div class="bar-label-line">
                <span><strong>${escHtml(m.name)}</strong> (${escHtml(m.district)})</span>
                <strong>${escHtml(formatINR(m.modalPrice))}/qtl</strong>
              </div>
              <progress class="ks-progress market-progress ${m.isHighest ? 'is-top' : ''}" max="100" value="${pct}" aria-label="${escHtml(m.name)} ${escHtml(formatINR(m.modalPrice))} per quintal"></progress>
            </div>
          `;
        })
        .join('');
    }

    if (tbody) {
      tbody.innerHTML = markets
        .map(
          (m) => `
            <tr>
              <td><strong>${escHtml(m.name)}</strong></td>
              <td>${escHtml(m.district)}</td>
              <td>${m.distanceKm != null ? `${escHtml(m.distanceKm)} km` : '—'}</td>
              <td><strong>${escHtml(formatINR(m.modalPrice))}</strong></td>
            </tr>
          `
        )
        .join('');
    }
  }

  /* ========================================================================
     Weather & Advisory
     ======================================================================== */
  function weatherCodeLabel(code) {
    const c = Number(code);
    if (c === 0) return 'Clear sky';
    if (c === 1 || c === 2) return 'Partly cloudy';
    if (c === 3) return 'Overcast';
    if (c === 45 || c === 48) return 'Fog / mist';
    if (c >= 51 && c <= 67) return 'Light to moderate rain';
    if (c >= 80 && c <= 82) return 'Rain showers';
    if (c >= 95) return 'Thunderstorm';
    return 'Moderate clouds';
  }

  async function loadWeatherData() {
    const coords = getActiveCoords();
    try {
      const data = await apiJson(
        `/api/weather?lat=${encodeURIComponent(coords.lat)}&lon=${encodeURIComponent(coords.lon)}&name=${encodeURIComponent(coords.label)}`
      );
      state.weather = data;
      renderWeatherView(data);
      renderHomeSummary();
    } catch {
      // Handled gracefully
    }
  }

  function renderWeatherView(w) {
    const placeEl = document.getElementById('weather-place-label');
    const badgeEl = document.getElementById('weather-source-badge');
    const tempEl = document.getElementById('weather-temp-now');
    const condEl = document.getElementById('weather-cond-now');
    const feelsEl = document.getElementById('weather-feels-now');
    const humEl = document.getElementById('weather-humidity');
    const windEl = document.getElementById('weather-wind');
    const rainEl = document.getElementById('weather-rain-today');
    const updEl = document.getElementById('weather-updated-note');
    const advPanel = document.getElementById('weather-advisory-panel');
    const advHead = document.getElementById('weather-advice-headline');
    const advList = document.getElementById('weather-advice-list');
    const grid = document.getElementById('weather-forecast-grid');

    if (placeEl) placeEl.textContent = w.location.name;
    if (badgeEl) badgeEl.textContent = w.source === 'open_meteo_live' ? 'Live Open-Meteo' : 'Seasonal Estimate';
    if (tempEl) tempEl.textContent = `${w.current.tempC}°C`;
    if (condEl) condEl.textContent = weatherCodeLabel(w.current.weatherCode);
    if (feelsEl) feelsEl.textContent = `Feels like ${w.current.feelsLikeC}°C`;
    if (humEl) humEl.textContent = `${w.current.humidity}%`;
    if (windEl) windEl.textContent = `${w.current.windKmh} km/h`;
    if (rainEl) rainEl.textContent = `${w.daily.rainProb?.[0] ?? 0}%`;
    if (updEl) updEl.textContent = w.sourceLabel;

    if (advPanel) advPanel.classList.toggle('is-caution', w.advisory.tone === 'caution');
    if (advHead) advHead.textContent = w.advisory.headline;
    if (advList) {
      advList.innerHTML = (w.advisory.tips || []).map((tip) => `<li>${escHtml(tip)}</li>`).join('');
    }

    if (grid && w.daily?.time) {
      grid.innerHTML = w.daily.time
        .map((iso, idx) => {
          const d = new Date(`${iso}T12:00:00`);
          const dayLabel = idx === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
          return `
            <div class="forecast-day ${idx === 0 ? 'is-today' : ''}">
              <strong>${escHtml(dayLabel)}</strong>
              <p class="small-text">${escHtml(weatherCodeLabel(w.daily.weatherCode[idx]))}</p>
              <p><strong>${w.daily.maxTemp[idx]}°C</strong> / <span class="muted">${w.daily.minTemp[idx]}°C</span></p>
              <p class="small-text muted">Rain chance: ${w.daily.rainProb[idx]}%</p>
            </div>
          `;
        })
        .join('');
    }
  }

  /* ========================================================================
     Crop Care Checklist & Leaf Symptom Check
     ======================================================================== */
  async function loadChecklistForCrop(cropId) {
    try {
      const data = await apiJson(`/api/checklist?crop=${encodeURIComponent(cropId)}`);
      state.checklist = data;
      renderChecklist();
      renderHomeSummary();
    } catch {
      // Ignore
    }
  }

  function renderChecklist() {
    const stageEl = document.getElementById('checklist-stage-label');
    const pillEl = document.getElementById('checklist-progress-pill');
    const barEl = document.getElementById('checklist-progress-bar');
    const listEl = document.getElementById('checklist-items');
    const careSelect = document.getElementById('care-crop-select');

    if (careSelect) careSelect.value = state.checklist.crop;

    const tasks = state.checklist.tasks || [];
    const doneCount = tasks.filter((t) => state.checklist.completedMap[t.id]).length;
    const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

    if (stageEl) stageEl.textContent = `${getCropName(state.checklist.crop)} · ${state.checklist.stage}`;
    if (pillEl) pillEl.textContent = `${doneCount} / ${tasks.length} completed`;
    if (barEl) barEl.value = pct;

    if (listEl) {
      listEl.innerHTML = tasks
        .map((t) => {
          const checked = Boolean(state.checklist.completedMap[t.id]);
          const cid = `chk-${t.id}`;
          return `
            <li class="task-row ${checked ? 'is-done' : ''}">
              <input type="checkbox" id="${escHtml(cid)}" data-task-id="${escHtml(t.id)}" ${checked ? 'checked' : ''}>
              <label for="${escHtml(cid)}">
                ${escHtml(t.title)}
                <span class="task-reason"><strong>${escHtml(t.timing)}:</strong> ${escHtml(t.reason)}</span>
              </label>
            </li>
          `;
        })
        .join('');
    }
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        reject(new Error('Please choose a valid JPG, PNG, or WebP image file.'));
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        reject(new Error('Image is larger than 8 MB. Please choose a smaller photo.'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the selected image.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Selected file is not a valid image.'));
        img.onload = () => {
          const maxSide = 760;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            const scale = maxSide / Math.max(width, height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  function renderCropDiagnosis(res) {
    const box = document.getElementById('crop-check-result');
    if (!box) return;
    box.innerHTML = `
      <h3>${escHtml(res.issue)}</h3>
      <p class="small-text muted">${escHtml(res.cropName)} · ${escHtml(res.symptomLabel)}</p>
      <p><strong>Why this matters:</strong> ${escHtml(res.why)}</p>
      <h4>Recommended Next Steps</h4>
      <ul class="check-guide-list">
        ${res.dos.map((d) => `<li>${escHtml(d)}</li>`).join('')}
      </ul>
      <h4 class="diagnosis-subhead">What to Avoid</h4>
      <ul class="check-guide-list">
        ${res.donts.map((d) => `<li>${escHtml(d)}</li>`).join('')}
      </ul>
      <p class="notice-inline">
        <strong>Advisory note:</strong> ${escHtml(res.modeLabel)}. Toll-free Kisan Call Centre:
        <a href="tel:18001801551">1800-180-1551</a>.
      </p>
    `;
    box.hidden = false;
  }

  /* ========================================================================
     Farm Hisab & Profile Rendering
     ======================================================================== */
  function renderHisab() {
    const expEl = document.getElementById('hisab-total-expense');
    const saleEl = document.getElementById('hisab-total-sale');
    const netEl = document.getElementById('hisab-net-balance');
    const listEl = document.getElementById('hisab-entries-list');

    const s = state.hisab.summary;
    if (expEl) expEl.textContent = formatINR(s.totalExpense);
    if (saleEl) saleEl.textContent = formatINR(s.totalSale);
    if (netEl) {
      const sign = s.netBalance > 0 ? '+' : s.netBalance < 0 ? '-' : '';
      netEl.textContent = `${sign}${formatINR(Math.abs(s.netBalance))}`;
      netEl.className = `kpi-value ${s.netBalance > 0 ? 'sale-text' : s.netBalance < 0 ? 'expense-text' : ''}`;
    }

    if (!listEl) return;
    if (state.hisab.entries.length === 0) {
      listEl.innerHTML = '<p class="muted">No entries recorded yet. Add your seed, fertiliser, labour costs, or harvest sales using the form.</p>';
      return;
    }

    listEl.innerHTML = state.hisab.entries
      .map((e) => {
        const isSale = e.entryType === 'sale';
        return `
          <div class="record-item">
            <div class="record-main">
              <strong>${escHtml(e.item)}</strong>
              <p class="record-meta">
                ${escHtml(e.category)} · ${escHtml(e.entryDate)}${e.notes ? ` · ${escHtml(e.notes)}` : ''}
              </p>
            </div>
            <div class="record-side">
              <strong class="${isSale ? 'sale-text' : 'expense-text'}">
                ${isSale ? '+' : '-'}${escHtml(formatINR(e.amount))}
              </strong>
              <button type="button" class="btn btn-danger btn-sm" data-delete-hisab="${e.id}">Remove</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function syncProfileToForms() {
    const p = state.profile;
    const summaryBox = document.getElementById('profile-summary-box');

    if (p) {
      const setIfEmpty = (id, val) => {
        const el = document.getElementById(id);
        if (el && !el.value) el.value = val;
      };
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el && val != null) el.value = val;
      };

      setVal('prof-name', p.name);
      setVal('prof-mobile', p.mobile);
      setVal('prof-village', p.village);
      setVal('prof-land', p.landAcres);
      setVal('prof-crop', p.crop);
      setVal('prof-lang', p.language);

      setIfEmpty('book-name', p.name);
      setIfEmpty('book-mobile', p.mobile);
      setIfEmpty('sup-name', p.name);
      setIfEmpty('sup-mobile', p.mobile);

      if (summaryBox) {
        summaryBox.innerHTML = `
          <p><strong>Name:</strong> ${escHtml(p.name)}</p>
          <p><strong>Mobile:</strong> <a href="tel:+91${escHtml(p.mobile)}">+91 ${escHtml(p.mobile)}</a></p>
          <p><strong>Location:</strong> ${escHtml(p.village)}</p>
          <p><strong>Cultivated Land:</strong> ${escHtml(p.landAcres)} acres</p>
          <p><strong>Primary Crop:</strong> ${escHtml(getCropName(p.crop))}</p>
        `;
      }
    } else if (summaryBox) {
      summaryBox.innerHTML =
        '<p class="muted">No farm profile saved yet. Fill in your details on the left so Krishi Saathi can encrypt and remember your crop, village, and contact number for bookings.</p>';
    }
  }

  /* ========================================================================
     Ask Saathi Q&A Conversation & Sweet Voice Output
     ======================================================================== */
  function renderChatLog() {
    const log = document.getElementById('saathi-log');
    if (!log) return;
    if (state.chatMessages.length === 0) {
      state.chatMessages.push({
        from: 'saathi',
        text: tr('saathiWelcome', state.saathiLang),
        lang: state.saathiLang
      });
    }
    const canSpeak = 'speechSynthesis' in window;
    log.innerHTML = state.chatMessages
      .map((m, idx) => {
        if (m.from === 'user') {
          return `<div class="chat-msg from-user">${escHtml(m.text)}</div>`;
        }
        return `
          <div class="chat-msg from-saathi">
            <p>${escHtml(m.text)}</p>
            ${
              canSpeak
                ? `<div class="chat-msg-actions">
                    <button type="button" class="chat-speak-btn" data-speak-idx="${idx}">Listen in Voice</button>
                  </div>`
                : ''
            }
          </div>
        `;
      })
      .join('');
    log.scrollTop = log.scrollHeight;
  }

  async function sendSaathiQuestion(questionText, forceSpeak = false) {
    const clean = String(questionText || '').trim();
    if (!clean) return;
    const replyLang = state.saathiLang || state.lang;
    state.chatMessages.push({ from: 'user', text: clean, lang: replyLang });
    renderChatLog();
    updateSaathiStateUi('idle', 'Saathi is checking your farm details…');

    const coords = getActiveCoords();
    try {
      const data = await apiJson('/api/saathi', {
        method: 'POST',
        body: {
          message: clean,
          language: replyLang,
          lat: coords.lat,
          lon: coords.lon,
          locationName: coords.label
        }
      });
      state.chatMessages.push({ from: 'saathi', text: data.reply, lang: replyLang });
      renderChatLog();

      const autoSpeak = document.getElementById('saathi-autospeak')?.checked;
      if (forceSpeak || autoSpeak) {
        speakSweetly(data.reply, replyLang);
      } else {
        updateSaathiStateUi('idle');
      }
    } catch {
      const fallbackMsg =
        'Sorry, I could not reach the server right now. You can still check MSP, Weather, and Crop Care sections or call 1800-180-1551.';
      state.chatMessages.push({ from: 'saathi', text: fallbackMsg, lang: 'en' });
      renderChatLog();
      updateSaathiStateUi('idle');
    }
  }

  /* ========================================================================
     Browser GPS Helper
     ======================================================================== */
  function requestBrowserGps(onDone, statusElId) {
    const statusEl = statusElId ? document.getElementById(statusElId) : null;
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = 'Geolocation is not supported by this browser. Using selected district.';
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.gpsCoords = {
          lat: Math.round(pos.coords.latitude * 1000) / 1000,
          lon: Math.round(pos.coords.longitude * 1000) / 1000,
          label: `GPS (${pos.coords.latitude.toFixed(2)}°N, ${pos.coords.longitude.toFixed(2)}°E)`
        };
        if (onDone) onDone();
      },
      () => {
        if (statusEl) statusEl.textContent = 'GPS permission not granted. Showing distances from your selected district.';
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 120000 }
    );
  }

  function setGlobalCrop(cropId) {
    if (!state.crops.some((c) => c.id === cropId)) return;
    state.selectedCrop = cropId;
    localStorage.setItem('ks_crop', cropId);
    populateCropSelectors();
    renderHomeCropPicker();
    updateMspEstimatorDisplay();
    loadChecklistForCrop(cropId);
    renderHomeSummary();
  }

  /* ========================================================================
     Interactive Event Handlers
     ======================================================================== */
  function wireInteractiveHandlers() {
    // Site Language Switcher
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', () => {
        state.lang = langSelect.value;
        state.saathiLang = state.lang;
        localStorage.setItem('ks_lang', state.lang);
        localStorage.setItem('ks_saathi_lang', state.saathiLang);
        if (state.chatMessages.length === 1 && state.chatMessages[0].from === 'saathi') {
          state.chatMessages = [];
        }
        applyTranslations();
        renderCentresAndBookingSelects();
        renderBookingsList();
        renderChecklist();
        renderChatLog();
      });
    }

    // Saathi Independent Language & Voice Controls
    const saathiLangSel = document.getElementById('saathi-lang-select');
    if (saathiLangSel) {
      saathiLangSel.addEventListener('change', () => {
        state.saathiLang = saathiLangSel.value;
        localStorage.setItem('ks_saathi_lang', state.saathiLang);
        populateVoiceDropdown();
        if (state.chatMessages.length === 1 && state.chatMessages[0].from === 'saathi') {
          state.chatMessages = [];
          renderChatLog();
        }
      });
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = populateVoiceDropdown;
    }

    document.getElementById('saathi-test-voice-btn')?.addEventListener('click', () => {
      speakSweetly(tr('voicePreviewSample', state.saathiLang), state.saathiLang);
    });

    document.getElementById('saathi-stop-voice-btn')?.addEventListener('click', () => {
      stopSaathiSpeech();
    });

    document.getElementById('saathi-voice-btn')?.addEventListener('click', () => {
      toggleVoiceRecognition();
    });

    async function handleLogout() {
      try {
        const res = await apiJson('/api/auth/logout', { method: 'POST' });
        window.location.replace(res.redirect || '/login');
      } catch {
        window.location.replace('/login');
      }
    }
    document.getElementById('logout-btn')?.addEventListener('click', handleLogout);
    document.getElementById('profile-logout-btn')?.addEventListener('click', handleLogout);

    // Delegated clicks
    document.addEventListener('click', async (e) => {
      const cropBtn = e.target.closest('[data-crop-pick]');
      if (cropBtn) {
        setGlobalCrop(cropBtn.dataset.cropPick);
        return;
      }

      const chooseCentreBtn = e.target.closest('[data-choose-centre]');
      if (chooseCentreBtn) {
        const cId = chooseCentreBtn.dataset.chooseCentre;
        const centreSel = document.getElementById('book-centre');
        if (centreSel) {
          centreSel.value = cId;
          updateBookingSlotsForCentre(cId);
        }
        document.getElementById('booking-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('book-name')?.focus();
        return;
      }

      const cancelBtn = e.target.closest('[data-cancel-booking]');
      if (cancelBtn) {
        const id = cancelBtn.dataset.cancelBooking;
        cancelBtn.disabled = true;
        try {
          const res = await apiJson(`/api/bookings/${id}`, { method: 'DELETE' });
          state.bookings = res.bookings || [];
          renderBookingsList();
          renderHomeSummary();
          loadCentresData();
          showFormFeedback('booking-feedback', res.message || 'Booking cancelled.', false);
        } catch (err) {
          showFormFeedback('booking-feedback', err.message, true);
          cancelBtn.disabled = false;
        }
        return;
      }

      const delHisabBtn = e.target.closest('[data-delete-hisab]');
      if (delHisabBtn) {
        const id = delHisabBtn.dataset.deleteHisab;
        delHisabBtn.disabled = true;
        try {
          const res = await apiJson(`/api/hisab/${id}`, { method: 'DELETE' });
          state.hisab = { entries: res.entries, summary: res.summary };
          renderHisab();
          renderHomeSummary();
        } catch {
          delHisabBtn.disabled = false;
        }
        return;
      }

      const promptChip = e.target.closest('[data-prompt]');
      if (promptChip) {
        sendSaathiQuestion(promptChip.dataset.prompt, false);
        return;
      }

      const speakBtn = e.target.closest('[data-speak-idx]');
      if (speakBtn) {
        const msg = state.chatMessages[Number(speakBtn.dataset.speakIdx)];
        if (msg) {
          speakSweetly(msg.text, msg.lang || state.saathiLang);
        }
      }
    });

    // Checklist checkbox toggle
    document.getElementById('checklist-items')?.addEventListener('change', async (e) => {
      const chk = e.target.closest('input[type="checkbox"][data-task-id]');
      if (!chk) return;
      const taskId = chk.dataset.taskId;
      state.checklist.completedMap[taskId] = chk.checked;
      renderChecklist();
      renderHomeSummary();
      try {
        const res = await apiJson('/api/checklist', {
          method: 'PUT',
          body: { taskId, completed: chk.checked }
        });
        state.checklist.completedMap = res.completedMap;
      } catch {
        // Responsive locally
      }
    });

    document.getElementById('care-crop-select')?.addEventListener('change', (e) => {
      setGlobalCrop(e.target.value);
    });

    document.getElementById('book-centre')?.addEventListener('change', (e) => {
      updateBookingSlotsForCentre(e.target.value);
    });

    document.getElementById('book-date')?.addEventListener('change', () => {
      loadCentresData();
    });

    // MSP Estimator
    const mspForm = document.getElementById('msp-form');
    if (mspForm) {
      document.getElementById('msp-crop')?.addEventListener('change', updateMspEstimatorDisplay);
      mspForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateWholeForm(mspForm)) return;
        updateMspEstimatorDisplay();
      });
      document.getElementById('msp-copy-to-booking')?.addEventListener('click', () => {
        if (!validateWholeForm(mspForm)) return;
        const cVal = document.getElementById('msp-crop').value;
        const qVal = document.getElementById('msp-qty').value;
        const bookCrop = document.getElementById('book-crop');
        const bookQty = document.getElementById('book-qty');
        if (bookCrop) bookCrop.value = cVal;
        if (bookQty) bookQty.value = qVal;
        document.getElementById('booking-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('book-name')?.focus();
      });
    }

    // Procurement Booking Form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateWholeForm(bookingForm)) {
          showFormFeedback('booking-feedback', 'Please check the highlighted fields above.', true);
          return;
        }
        const btn = document.getElementById('book-submit-btn');
        if (btn) btn.disabled = true;
        try {
          const payload = {
            farmerName: document.getElementById('book-name').value.trim(),
            mobile: document.getElementById('book-mobile').value.trim(),
            centreId: document.getElementById('book-centre').value,
            crop: document.getElementById('book-crop').value,
            quantityQuintals: Number(document.getElementById('book-qty').value),
            visitDate: document.getElementById('book-date').value,
            slotTime: document.getElementById('book-slot').value
          };
          const res = await apiJson('/api/bookings', { method: 'POST', body: payload });
          state.bookings = res.bookings || [];
          renderBookingsList();
          renderHomeSummary();
          loadCentresData();
          showFormFeedback('booking-feedback', res.message, false);
        } catch (err) {
          applyServerFieldErrors(bookingForm, err.fields);
          showFormFeedback('booking-feedback', err.message, true);
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }

    // Support Form
    const supportForm = document.getElementById('support-form');
    if (supportForm) {
      supportForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateWholeForm(supportForm)) {
          showFormFeedback('support-feedback', 'Please complete the required fields highlighted above.', true);
          return;
        }
        const submitBtn = supportForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        try {
          const payload = {
            name: document.getElementById('sup-name').value.trim(),
            mobile: document.getElementById('sup-mobile').value.trim(),
            email: document.getElementById('sup-email').value.trim(),
            topic: document.getElementById('sup-topic').value,
            tokenRef: document.getElementById('sup-token').value.trim(),
            message: document.getElementById('sup-message').value.trim()
          };
          const res = await apiJson('/api/support', { method: 'POST', body: payload });
          document.getElementById('sup-message').value = '';
          clearFieldState(document.getElementById('sup-message'));
          showFormFeedback('support-feedback', res.message, false);
        } catch (err) {
          applyServerFieldErrors(supportForm, err.fields);
          showFormFeedback('support-feedback', err.message, true);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    // Market & Weather location controls
    document.getElementById('market-crop-select')?.addEventListener('change', (e) => {
      setGlobalCrop(e.target.value);
      loadMarketsData();
    });

    document.getElementById('market-district-select')?.addEventListener('change', (e) => {
      state.selectedDistrictId = e.target.value;
      state.gpsCoords = null;
      localStorage.setItem('ks_district', state.selectedDistrictId);
      const wSel = document.getElementById('weather-district-select');
      if (wSel) wSel.value = state.selectedDistrictId;
      loadMarketsData();
    });

    document.getElementById('market-gps-btn')?.addEventListener('click', () => {
      requestBrowserGps(() => loadMarketsData(), 'market-location-note');
    });

    document.getElementById('proc-gps-btn')?.addEventListener('click', () => {
      requestBrowserGps(() => loadCentresData(), 'centres-location-status');
    });

    document.getElementById('weather-district-select')?.addEventListener('change', (e) => {
      state.selectedDistrictId = e.target.value;
      state.gpsCoords = null;
      localStorage.setItem('ks_district', state.selectedDistrictId);
      const mSel = document.getElementById('market-district-select');
      if (mSel) mSel.value = state.selectedDistrictId;
      loadWeatherData();
    });

    document.getElementById('weather-gps-btn')?.addEventListener('click', () => {
      requestBrowserGps(() => loadWeatherData(), 'weather-place-label');
    });

    document.getElementById('weather-refresh-btn')?.addEventListener('click', () => {
      loadWeatherData();
    });

    // Leaf Symptom Check photo compression & form
    const photoInput = document.getElementById('check-photo');
    const previewWrap = document.getElementById('photo-preview-wrap');
    const previewImg = document.getElementById('photo-preview-img');
    const removePhotoBtn = document.getElementById('remove-photo-btn');

    if (photoInput) {
      photoInput.addEventListener('change', async () => {
        const file = photoInput.files?.[0];
        if (!file) {
          state.compressedPhotoDataUrl = '';
          if (previewWrap) previewWrap.hidden = true;
          clearFieldState(photoInput);
          return;
        }
        try {
          const dataUrl = await compressImageFile(file);
          state.compressedPhotoDataUrl = dataUrl;
          photoInput.setCustomValidity('');
          validateSingleControl(photoInput, false);
          if (previewImg && previewWrap) {
            previewImg.src = dataUrl;
            previewWrap.hidden = false;
          }
        } catch (err) {
          state.compressedPhotoDataUrl = '';
          photoInput.value = '';
          if (previewWrap) previewWrap.hidden = true;
          const errEl = document.getElementById('check-photo-error');
          if (errEl) errEl.textContent = err.message;
          photoInput.setCustomValidity(err.message);
          validateSingleControl(photoInput, true);
        }
      });
    }

    if (removePhotoBtn && photoInput) {
      removePhotoBtn.addEventListener('click', () => {
        photoInput.value = '';
        state.compressedPhotoDataUrl = '';
        if (previewWrap) previewWrap.hidden = true;
        clearFieldState(photoInput);
      });
    }

    const cropCheckForm = document.getElementById('crop-check-form');
    if (cropCheckForm) {
      cropCheckForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateWholeForm(cropCheckForm)) {
          showFormFeedback('crop-check-feedback', 'Please choose the crop and visible symptom.', true);
          return;
        }
        const btn = cropCheckForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        try {
          const payload = {
            crop: document.getElementById('check-crop').value,
            symptom: document.getElementById('check-symptom').value,
            notes: document.getElementById('check-notes').value.trim(),
            hasPhoto: Boolean(state.compressedPhotoDataUrl)
          };
          const res = await apiJson('/api/crop-check', { method: 'POST', body: payload });
          showFormFeedback('crop-check-feedback', 'Preliminary field check ready below.', false);
          renderCropDiagnosis(res.result);
        } catch (err) {
          applyServerFieldErrors(cropCheckForm, err.fields);
          showFormFeedback('crop-check-feedback', err.message, true);
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }

    // Farm Hisab Form
    const hisabForm = document.getElementById('hisab-form');
    if (hisabForm) {
      hisabForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateWholeForm(hisabForm)) {
          showFormFeedback('hisab-feedback', 'Please complete the required entry details.', true);
          return;
        }
        const btn = hisabForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        try {
          const typeRadio = hisabForm.querySelector('input[name="entryType"]:checked');
          const payload = {
            entryType: typeRadio ? typeRadio.value : 'expense',
            category: document.getElementById('hisab-category').value,
            entryDate: document.getElementById('hisab-date').value,
            item: document.getElementById('hisab-item').value.trim(),
            amount: Number(document.getElementById('hisab-amount').value),
            notes: document.getElementById('hisab-notes').value.trim()
          };
          const res = await apiJson('/api/hisab', { method: 'POST', body: payload });
          state.hisab = { entries: res.entries, summary: res.summary };
          renderHisab();
          renderHomeSummary();
          document.getElementById('hisab-item').value = '';
          document.getElementById('hisab-amount').value = '';
          document.getElementById('hisab-notes').value = '';
          clearFieldState(document.getElementById('hisab-item'));
          clearFieldState(document.getElementById('hisab-amount'));
          showFormFeedback('hisab-feedback', res.message, false);
        } catch (err) {
          applyServerFieldErrors(hisabForm, err.fields);
          showFormFeedback('hisab-feedback', err.message, true);
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }

    // Ask Saathi Form
    const saathiForm = document.getElementById('saathi-form');
    const saathiInput = document.getElementById('saathi-input');

    if (saathiInput) {
      saathiInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.isComposing && !e.shiftKey) {
          e.preventDefault();
          saathiForm?.requestSubmit();
        }
      });
    }

    if (saathiForm && saathiInput) {
      saathiForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateWholeForm(saathiForm)) return;
        const text = saathiInput.value.trim();
        saathiInput.value = '';
        clearFieldState(saathiInput);
        await sendSaathiQuestion(text, false);
      });
    }

    // Profile Form
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
      profileForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateWholeForm(profileForm)) {
          showFormFeedback('profile-feedback', 'Please check the highlighted profile fields.', true);
          return;
        }
        const btn = profileForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        try {
          const payload = {
            name: document.getElementById('prof-name').value.trim(),
            mobile: document.getElementById('prof-mobile').value.trim(),
            village: document.getElementById('prof-village').value.trim(),
            landAcres: Number(document.getElementById('prof-land').value),
            crop: document.getElementById('prof-crop').value,
            language: document.getElementById('prof-lang').value
          };
          const res = await apiJson('/api/profile', { method: 'PUT', body: payload });
          state.profile = res.profile;
          state.lang = res.profile.language;
          state.saathiLang = res.profile.language;
          state.selectedCrop = res.profile.crop;
          localStorage.setItem('ks_lang', state.lang);
          localStorage.setItem('ks_saathi_lang', state.saathiLang);
          localStorage.setItem('ks_crop', state.selectedCrop);
          applyTranslations();
          syncProfileToForms();
          loadChecklistForCrop(state.selectedCrop);
          showFormFeedback('profile-feedback', res.message || 'Your farm profile has been encrypted and saved.', false);
        } catch (err) {
          applyServerFieldErrors(profileForm, err.fields);
          showFormFeedback('profile-feedback', err.message, true);
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }
  }

  /* ========================================================================
     Bootstrap Application
     ======================================================================== */
  async function init() {
    const today = todayIso();
    const bookDate = document.getElementById('book-date');
    if (bookDate) {
      bookDate.min = today;
      bookDate.value = today;
    }
    const hisabDate = document.getElementById('hisab-date');
    if (hisabDate) {
      hisabDate.value = today;
    }

    core?.configure({
      onAuthRequired: () => {
        window.location.replace('/login');
      }
    });

    initFormValidationListeners();
    initNavigation();
    wireInteractiveHandlers();
    initFarm3DScene();
    initSaathiOrb3D();

    try {
      const boot = await apiJson('/api/bootstrap');
      state.csrfToken = boot.csrfToken || '';
      core?.setCsrfToken(state.csrfToken);
      state.crops = boot.crops || [];
      state.districts = boot.districts || [];
      state.symptoms = boot.symptoms || [];
      state.profile = boot.profile || null;
      if (!state.profile && boot.account) {
        const setIfBlank = (id, val) => {
          const el = document.getElementById(id);
          if (el && !el.value && val) el.value = val;
        };
        setIfBlank('prof-name', boot.account.name);
        setIfBlank('prof-mobile', boot.account.mobile);
        setIfBlank('book-name', boot.account.name);
        setIfBlank('book-mobile', boot.account.mobile);
        setIfBlank('sup-name', boot.account.name);
        setIfBlank('sup-mobile', boot.account.mobile);
      }
      state.bookings = boot.bookings || [];
      state.hisab = boot.hisab || state.hisab;
      state.checklist = boot.checklist || state.checklist;

      if (state.profile) {
        state.selectedCrop = state.profile.crop || state.selectedCrop;
        if (!localStorage.getItem('ks_lang') && state.profile.language) {
          state.lang = state.profile.language;
          state.saathiLang = state.profile.language;
        }
      } else if (!localStorage.getItem('ks_lang') && boot.account?.language) {
        state.lang = boot.account.language;
        state.saathiLang = boot.account.language;
      }

      if (boot.csrfToken) {
        await initEndToEndEncryption(boot.csrfToken);
      }
    } catch {
      // Redirect handled by KSCore onAuthRequired if unauthenticated
    }

    populateDistrictSelectors();
    populateSymptomSelector();
    applyTranslations();
    syncProfileToForms();
    updateMspEstimatorDisplay();
    renderBookingsList();
    renderChecklist();
    renderHisab();
    renderChatLog();

    const initialView = ROUTE_TO_VIEW[window.location.pathname] || 'home';
    navigateTo(initialView, false);

    loadWeatherData();
    loadCentresData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
