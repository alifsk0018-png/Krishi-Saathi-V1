'use strict';

/**
 * Krishi Saathi — Farmer Login & Registration Client
 * Uses KSCore for CSRF-protected requests, ECDH+AES-256-GCM payload encryption,
 * accessible form validation, 6-language UI translation, and 3D canvas rendering.
 */
(() => {
  const LOGIN_I18N = {
    en: {
      helplineLabel: 'Kisan Call Centre (Toll-Free):',
      emailLabel: 'Email:',
      securityChip: 'Encrypted secure login',
      securityChipE2E: 'E2E AES-256 Encrypted',
      languageLabel: 'Language:',
      sceneEyebrow: 'Welcome to Krishi Saathi',
      welcomeTitle: 'Your farm, mandi and procurement details in one secure place',
      welcomeSub: 'Log in with your mobile number and PIN to check MSP rates, book procurement slots, and keep your Farm Hisab safe.',
      sceneHint: 'Drag or move your pointer to turn the 3D farm',
      featureMandi: 'MSP & mandi reference rates',
      featureSlots: 'Procurement slot booking',
      featureVoice: 'Voice help in 6 languages',
      featureSecure: 'Encrypted farm records',
      cardTitleLogin: 'Farmer log in',
      cardTitleRegister: 'New farmer account',
      tabLogin: 'Log in',
      tabRegister: 'New farmer',
      mobileLabel: '10-digit mobile number',
      mobileHint: 'Indian mobile number without +91',
      errMobile: 'Enter a valid 10-digit mobile number starting with 6–9.',
      pinLabel: 'PIN',
      pinHint: '4 to 6 digits',
      errPin: 'Enter your 4–6 digit PIN.',
      loginBtn: 'Log in',
      nameLabel: 'Full name',
      errName: 'Enter your full name (at least 2 letters).',
      createPinLabel: 'Create a PIN',
      createPinHint: '4–6 digits. Avoid easy PINs like 1234 or 1111.',
      errPinNew: 'Use 4–6 digits and avoid easy PINs like 1234 or 1111.',
      confirmPinLabel: 'Re-enter PIN',
      errConfirm: 'Both PINs must match.',
      prefLangLabel: 'Preferred language',
      registerBtn: 'Create account',
      forgotPinText: 'Forgot your PIN? Email us at',
      showPin: 'Show PIN',
      hidePin: 'Hide PIN'
    },
    hi: {
      helplineLabel: 'किसान कॉल सेंटर (टोल-फ्री):',
      emailLabel: 'ईमेल:',
      securityChip: 'एन्क्रिप्टेड सुरक्षित लॉगिन',
      securityChipE2E: 'E2E AES-256 एन्क्रिप्टेड',
      languageLabel: 'भाषा:',
      sceneEyebrow: 'कृषि साथी में आपका स्वागत है',
      welcomeTitle: 'आपकी खेती, मंडी और खरीद जानकारी एक सुरक्षित स्थान पर',
      welcomeSub: 'MSP दरें देखने, खरीद स्लॉट बुक करने और कृषि हिसाब सुरक्षित रखने के लिए मोबाइल नंबर और PIN से लॉग इन करें।',
      sceneHint: '3D खेत को घुमाने के लिए पॉइंटर घुमाएं या ड्रैग करें',
      featureMandi: 'MSP और मंडी संदर्भ दरें',
      featureSlots: 'खरीद स्लॉट बुकिंग',
      featureVoice: '6 भाषाओं में वॉइस सहायता',
      featureSecure: 'एन्क्रिप्टेड कृषि रिकॉर्ड',
      cardTitleLogin: 'किसान लॉग इन',
      cardTitleRegister: 'नया किसान खाता',
      tabLogin: 'लॉग इन',
      tabRegister: 'नया किसान',
      mobileLabel: '10 अंकों का मोबाइल नंबर',
      mobileHint: '+91 के बिना भारतीय मोबाइल नंबर',
      errMobile: '6–9 से शुरू होने वाला 10 अंकों का सही मोबाइल नंबर दर्ज करें।',
      pinLabel: 'PIN',
      pinHint: '4 से 6 अंक',
      errPin: 'अपना 4–6 अंकों का PIN दर्ज करें।',
      loginBtn: 'लॉग इन करें',
      nameLabel: 'पूरा नाम',
      errName: 'अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।',
      createPinLabel: 'PIN बनाएं',
      createPinHint: '4–6 अंक। 1234 या 1111 जैसे आसान PIN न रखें।',
      errPinNew: '4–6 अंक चुनें और 1234 या 1111 जैसे आसान PIN से बचें।',
      confirmPinLabel: 'PIN दोबारा दर्ज करें',
      errConfirm: 'दोनों PIN एक जैसे होने चाहिए।',
      prefLangLabel: 'पसंदीदा भाषा',
      registerBtn: 'खाता बनाएं',
      forgotPinText: 'PIN भूल गए? हमें ईमेल करें',
      showPin: 'PIN दिखाएं',
      hidePin: 'PIN छिपाएं'
    },
    bn: {
      helplineLabel: 'কিষান কল সেন্টার (টোল-ফ্রি):',
      emailLabel: 'ইমেল:',
      securityChip: 'এনক্রিপ্টেড নিরাপদ লগইন',
      securityChipE2E: 'E2E AES-256 এনক্রিপ্টেড',
      languageLabel: 'ভাষা:',
      sceneEyebrow: 'কৃষি সাথীতে স্বাগতম',
      welcomeTitle: 'আপনার খামার, মান্ডি ও ক্রয়ের সব তথ্য এক নিরাপদ স্থানে',
      welcomeSub: 'MSP দর দেখতে, ক্রয় স্লট বুক করতে ও কৃষি হিসাব সুরক্ষিত রাখতে মোবাইল নম্বর এবং PIN দিয়ে লগ ইন করুন।',
      sceneHint: '3D খামার ঘোরাতে পয়েন্টার সরান বা ড্র্যাগ করুন',
      featureMandi: 'MSP ও মান্ডি রেফারেন্স দর',
      featureSlots: 'ক্রয় স্লট বুকিং',
      featureVoice: '৬টি ভাষায় ভয়েস সহায়তা',
      featureSecure: 'এনক্রিপ্টেড খামার রেকর্ড',
      cardTitleLogin: 'কৃষক লগ ইন',
      cardTitleRegister: 'নতুন কৃষক অ্যাকাউন্ট',
      tabLogin: 'লগ ইন',
      tabRegister: 'নতুন কৃষক',
      mobileLabel: '১০ সংখ্যার মোবাইল নম্বর',
      mobileHint: '+91 ছাড়া ভারতীয় মোবাইল নম্বর',
      errMobile: '৬–৯ দিয়ে শুরু হওয়া ১০ সংখ্যার সঠিক মোবাইল নম্বর লিখুন।',
      pinLabel: 'PIN',
      pinHint: '৪ থেকে ৬ সংখ্যা',
      errPin: 'আপনার ৪–৬ সংখ্যার PIN লিখুন।',
      loginBtn: 'লগ ইন করুন',
      nameLabel: 'পূর্ণ নাম',
      errName: 'আপনার পূর্ণ নাম লিখুন (কমপক্ষে ২ অক্ষর)।',
      createPinLabel: 'PIN তৈরি করুন',
      createPinHint: '৪–৬ সংখ্যা। 1234 বা 1111-এর মতো সহজ PIN দেবেন না।',
      errPinNew: '৪–৬ সংখ্যা দিন এবং 1234 বা 1111 এড়িয়ে চলুন।',
      confirmPinLabel: 'পুনরায় PIN দিন',
      errConfirm: 'দুটি PIN অবশ্যই মিলতে হবে।',
      prefLangLabel: 'পছন্দের ভাষা',
      registerBtn: 'অ্যাকাউন্ট তৈরি করুন',
      forgotPinText: 'PIN ভুলে গেছেন? ইমেল করুন',
      showPin: 'PIN দেখুন',
      hidePin: 'PIN লুকান'
    },
    mr: {
      helplineLabel: 'किसान कॉल सेंटर (टोल-फ्री):',
      emailLabel: 'ईमेल:',
      securityChip: 'एन्क्रिप्टेड सुरक्षित लॉगिन',
      securityChipE2E: 'E2E AES-256 एन्क्रिप्टेड',
      languageLabel: 'भाषा:',
      sceneEyebrow: 'कृषी साथीमध्ये स्वागत आहे',
      welcomeTitle: 'तुमचे शेत, बाजार आणि खरेदी माहिती एका सुरक्षित ठिकाणी',
      welcomeSub: 'MSP दर पाहण्यासाठी, खरेदी स्लॉट बुक करण्यासाठी आणि शेती हिशोब सुरक्षित ठेवण्यासाठी मोबाईल नंबर आणि PIN ने लॉग इन करा.',
      sceneHint: '3D शेत फिरवण्यासाठी पॉइंटर हलवा किंवा ड्रॅग करा',
      featureMandi: 'MSP आणि बाजार संदर्भ दर',
      featureSlots: 'खरेदी स्लॉट बुकिंग',
      featureVoice: '6 भाषांमध्ये व्हॉइस मदत',
      featureSecure: 'एन्क्रिप्टेड शेत नोंदी',
      cardTitleLogin: 'शेतकरी लॉग इन',
      cardTitleRegister: 'नवीन शेतकरी खाते',
      tabLogin: 'लॉग इन',
      tabRegister: 'नवीन शेतकरी',
      mobileLabel: '10 अंकी मोबाईल नंबर',
      mobileHint: '+91 शिवाय भारतीय मोबाईल नंबर',
      errMobile: '6–9 ने सुरू होणारा 10 अंकी वैध मोबाईल नंबर टाका.',
      pinLabel: 'PIN',
      pinHint: '4 ते 6 अंक',
      errPin: 'तुमचा 4–6 अंकी PIN टाका.',
      loginBtn: 'लॉग इन करा',
      nameLabel: 'पूर्ण नाव',
      errName: 'तुमचे पूर्ण नाव टाका (किमान 2 अक्षरे).',
      createPinLabel: 'PIN तयार करा',
      createPinHint: '4–6 अंक. 1234 किंवा 1111 सारखे सोपे PIN टाळा.',
      errPinNew: '4–6 अंक वापरा आणि 1234 किंवा 1111 सारखे सोपे PIN टाळा.',
      confirmPinLabel: 'PIN पुन्हा टाका',
      errConfirm: 'दोन्ही PIN सारखेच असणे आवश्यक आहे.',
      prefLangLabel: 'पसंतीची भाषा',
      registerBtn: 'खाते तयार करा',
      forgotPinText: 'PIN विसरलात? ईमेल करा',
      showPin: 'PIN दाखवा',
      hidePin: 'PIN लपवा'
    },
    as: {
      helplineLabel: 'কিষাণ কল চেণ্টাৰ (টোল-ফ্ৰী):',
      emailLabel: 'ইমেইল:',
      securityChip: 'এনক্ৰিপ্টেড সুৰক্ষিত লগইন',
      securityChipE2E: 'E2E AES-256 এনক্ৰিপ্টেড',
      languageLabel: 'ভাষা:',
      sceneEyebrow: 'কৃষি সাথীলৈ স্বাগতম',
      welcomeTitle: 'আপোনাৰ খেতি, বজাৰ আৰু ক্ৰয়ৰ তথ্য এটা সুৰক্ষিত স্থানত',
      welcomeSub: 'MSP দৰ চাবলৈ, ক্ৰয় স্লট বুক কৰিবলৈ আৰু কৃষি হিচাপ সুৰক্ষিত ৰাখিবলৈ মোবাইল নম্বৰ আৰু PIN দি লগ ইন কৰক।',
      sceneHint: '3D খেতি ঘূৰাবলৈ পইণ্টাৰ লৰচৰ বা ড্ৰেগ কৰক',
      featureMandi: 'MSP আৰু বজাৰ দৰ',
      featureSlots: 'ক্ৰয় স্লট বুকিং',
      featureVoice: '৬টা ভাষাত ভয়চ সহায়',
      featureSecure: 'এনক্ৰিপ্টেড খেতি নথি',
      cardTitleLogin: 'কৃষক লগ ইন',
      cardTitleRegister: 'নতুন কৃষক একাউণ্ট',
      tabLogin: 'লগ ইন',
      tabRegister: 'নতুন কৃষক',
      mobileLabel: '১০ অংকৰ মোবাইল নম্বৰ',
      mobileHint: '+91 নোহোৱাকৈ ভাৰতীয় মোবাইল নম্বৰ',
      errMobile: '৬–৯ ৰে আৰম্ভ হোৱা ১০ অংকৰ শুদ্ধ মোবাইল নম্বৰ দিয়ক।',
      pinLabel: 'PIN',
      pinHint: '৪ পৰা ৬ অংক',
      errPin: 'আপোনাৰ ৪–৬ অংকৰ PIN দিয়ক।',
      loginBtn: 'লগ ইন কৰক',
      nameLabel: 'সম্পূৰ্ণ নাম',
      errName: 'আপোনাৰ সম্পূৰ্ণ নাম লিখক (অন্ততঃ ২টা আখৰ)।',
      createPinLabel: 'PIN বনাওক',
      createPinHint: '৪–৬ অংক। 1234 বা 1111 দৰে সহজ PIN নিদিব।',
      errPinNew: '৪–৬ অংক ব্যৱহাৰ কৰক আৰু 1234 বা 1111 এৰি চলক।',
      confirmPinLabel: 'পুনৰ PIN দিয়ক',
      errConfirm: 'দুয়োটা PIN একে হ’ব লাগিব।',
      prefLangLabel: 'পছন্দৰ ভাষা',
      registerBtn: 'একাউণ্ট বনাওক',
      forgotPinText: 'PIN পাহৰিলে? ইমেইল কৰক',
      showPin: 'PIN চাওক',
      hidePin: 'PIN লুকুৱাওক'
    },
    od: {
      helplineLabel: 'କିଷାନ କଲ୍ ସେଣ୍ଟର (ଟୋଲ୍-ଫ୍ରି):',
      emailLabel: 'ଇମେଲ୍:',
      securityChip: 'ଏନକ୍ରିପ୍ଟେଡ୍ ସୁରକ୍ଷিত ଲଗଇନ୍',
      securityChipE2E: 'E2E AES-256 ଏନକ୍ରିପ୍ଟେଡ୍',
      languageLabel: 'ଭାଷা:',
      sceneEyebrow: 'କୃଷି ସାଥୀକୁ ସ୍ୱାଗତ',
      welcomeTitle: 'ଆପଣଙ୍କ ଚାଷ, ମଣ୍ଡି ଓ କ୍ରୟ ତଥ୍ୟ ଗୋଟିଏ ସୁରକ୍ଷିତ ସ୍ଥାନରେ',
      welcomeSub: 'MSP ଦର ଦେଖିବା, କ୍ରୟ ସ୍ଲଟ୍ ବୁକ୍ କରିବା ଏବଂ କୃଷି ହିସାବ ସୁରକ୍ଷিত ରଖିବା ପାଇଁ ମୋବାଇଲ୍ ନମ୍ବର ଓ PIN ସହ ଲଗଇନ୍ କରନ୍ତୁ।',
      sceneHint: '3D ଚାଷ ଜମି ଘୂରାଇବା ପାଇଁ ପଏଣ୍ଟର୍ ଚଳାନ୍ତୁ କିମ୍ବା ଡ୍ରାଗ୍ କରନ୍ତୁ',
      featureMandi: 'MSP ଓ ମଣ୍ଡି ସନ୍ଦର୍ଭ ଦର',
      featureSlots: 'କ୍ରୟ ସ୍ଲଟ୍ ବୁକିଂ',
      featureVoice: '୬ଟି ଭାଷାରେ ଭଏସ୍ ସହାୟତା',
      featureSecure: 'ଏନକ୍ରିପ୍ଟେଡ୍ ଚାଷ ରେକର୍ଡ',
      cardTitleLogin: 'ଚାଷୀ ଲଗଇନ୍',
      cardTitleRegister: 'ନୂଆ ଚାଷୀ ଖାତା',
      tabLogin: 'ଲଗଇନ୍',
      tabRegister: 'ନୂଆ ଚାଷୀ',
      mobileLabel: '୧୦ ଅଙ୍କର ମୋବାଇଲ୍ ନମ୍ବର',
      mobileHint: '+91 ବିନା ଭାରତୀୟ ମୋବାଇଲ୍ ନମ୍ବର',
      errMobile: '୬–୯ ରୁ ଆରମ୍ଭ ହେଉଥିବା ୧୦ ଅଙ୍କର ସଠିକ ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।',
      pinLabel: 'PIN',
      pinHint: '୪ ରୁ ୬ ଅଙ୍କ',
      errPin: 'ଆପଣଙ୍କ ୪–୬ ଅଙ୍କର PIN ଦିଅନ୍ତୁ।',
      loginBtn: 'ଲଗଇନ୍ କରନ୍ତୁ',
      nameLabel: 'ପୂର୍ଣ୍ଣ ନାମ',
      errName: 'ଆପଣଙ୍କ ପୂର୍ଣ୍ଣ ନାମ ଲେଖନ୍ତୁ (ଅତିକମରେ ୨ ଅକ୍ଷର)।',
      createPinLabel: 'PIN ତିଆରି କରନ୍ତୁ',
      createPinHint: '୪–୬ ଅଙ୍କ। 1234 କିମ୍ବା 1111 ଭଳି ସହଜ PIN ଦିଅନ୍ତୁ ନାହିଁ।',
      errPinNew: '୪–୬ ଅଙ୍କ ବ୍ୟବହାର କରନ୍ତୁ ଏବଂ 1234 କିମ୍ବା 1111 ଏଡ଼ାନ୍ତୁ।',
      confirmPinLabel: 'PIN ପୁଣି ଦିଅନ୍ତୁ',
      errConfirm: 'ଦୁଇଟି PIN ସମାନ ହେବା ଆବଶ्यକ।',
      prefLangLabel: 'ପସନ୍ଦର ଭାଷା',
      registerBtn: 'ଖାତା ଖୋଲନ୍ତୁ',
      forgotPinText: 'PIN ଭୁଲିଗଲେ କି? ଇମେଲ୍ କରନ୍ତୁ',
      showPin: 'PIN ଦେଖାନ୍ତୁ',
      hidePin: 'PIN ଲୁଚାନ୍ତୁ'
    }
  };

  let activeLang = localStorage.getItem('ks_lang') || 'en';
  if (!LOGIN_I18N[activeLang]) activeLang = 'en';
  let activeMode = 'login';

  function tr(key) {
    return (LOGIN_I18N[activeLang] && LOGIN_I18N[activeLang][key]) || LOGIN_I18N.en[key] || key;
  }

  function applyLoginLanguage(lang) {
    activeLang = LOGIN_I18N[lang] ? lang : 'en';
    localStorage.setItem('ks_lang', activeLang);
    document.documentElement.lang = activeLang;

    const langSelect = document.getElementById('login-lang-select');
    if (langSelect) langSelect.value = activeLang;
    const regLang = document.getElementById('reg-lang');
    if (regLang) regLang.value = activeLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = tr(el.dataset.i18n);
      if (val) el.textContent = val;
    });

    const titleEl = document.getElementById('auth-card-title');
    if (titleEl) {
      titleEl.textContent = tr(activeMode === 'register' ? 'cardTitleRegister' : 'cardTitleLogin');
    }

    const secEl = document.getElementById('login-security-label');
    if (secEl && window.KSCore?.hasE2E()) {
      secEl.textContent = tr('securityChipE2E');
    }

    document.querySelectorAll('.pin-toggle').forEach((btn) => {
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      btn.textContent = tr(pressed ? 'hidePin' : 'showPin');
    });
  }

  function isWeakPin(pin) {
    if (/^(\d)\1+$/.test(pin)) return true;
    const digits = pin.split('').map(Number);
    const asc = digits.every((d, i) => i === 0 || d === digits[i - 1] + 1);
    const desc = digits.every((d, i) => i === 0 || d === digits[i - 1] - 1);
    return asc || desc;
  }

  function switchMode(mode) {
    activeMode = mode === 'register' ? 'register' : 'login';
    const isRegister = activeMode === 'register';

    const loginBtn = document.getElementById('mode-login-btn');
    const regBtn = document.getElementById('mode-register-btn');
    const loginForm = document.getElementById('login-form');
    const regForm = document.getElementById('register-form');
    const titleEl = document.getElementById('auth-card-title');

    if (loginBtn) loginBtn.setAttribute('aria-pressed', String(!isRegister));
    if (regBtn) regBtn.setAttribute('aria-pressed', String(isRegister));
    if (loginForm) loginForm.hidden = isRegister;
    if (regForm) regForm.hidden = !isRegister;
    if (titleEl) titleEl.textContent = tr(isRegister ? 'cardTitleRegister' : 'cardTitleLogin');

    window.KSCore?.forms.hideFormFeedback('login-feedback');
    window.KSCore?.forms.hideFormFeedback('register-feedback');

    if (isRegister) {
      document.getElementById('reg-name')?.focus();
    } else {
      document.getElementById('login-mobile')?.focus();
    }
  }

  /** Interactive 3D terraced farm canvas on the login stage. */
  function initLogin3DScene() {
    const canvas = document.getElementById('login-3d-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let inView = true;
    let rafId = null;

    function updatePtr(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((clientY - rect.top) / rect.height - 0.5) * 2;
    }

    canvas.addEventListener('pointermove', (e) => updatePtr(e.clientX, e.clientY));
    canvas.addEventListener('pointerleave', () => {
      pointerX = 0;
      pointerY = 0;
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView && !reducedMotion && !rafId) rafId = requestAnimationFrame(renderFrame);
      }).observe(canvas);
    }

    function project(x, y, z, w, h, yaw, pitch) {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const rx = x * cy - z * sy;
      const rz = x * sy + z * cy;
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const ry = y * cp - rz * sp;
      const fz = y * sp + rz * cp + 430;
      const scale = 390 / Math.max(90, fz);
      return { sx: w * 0.5 + rx * scale, sy: h * 0.57 - ry * scale, scale };
    }

    function renderFrame(ts) {
      const t = ts * 0.001;
      smoothX += (pointerX - smoothX) * 0.07;
      smoothY += (pointerY - smoothY) * 0.07;

      const w = canvas.width;
      const h = canvas.height;
      const yaw = smoothX * 0.25 + (reducedMotion ? 0 : Math.sin(t * 0.4) * 0.04);
      const pitch = -0.2 + smoothY * 0.08;
      const horizonY = h * (0.44 + smoothY * 0.025);

      const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
      sky.addColorStop(0, '#D4E9D6');
      sky.addColorStop(0.6, '#F4EAD0');
      sky.addColorStop(1, '#F8D79E');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, horizonY + 4);

      const sunX = w * 0.78 - smoothX * 20;
      const sunY = h * 0.2 - smoothY * 10;
      ctx.fillStyle = '#E89B2D';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#7AA483';
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 6);
      ctx.quadraticCurveTo(w * 0.3 - smoothX * 10, horizonY - 34, w * 0.62, horizonY - 6);
      ctx.quadraticCurveTo(w * 0.85 - smoothX * 10, horizonY - 30, w, horizonY + 4);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      const fieldGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      fieldGrad.addColorStop(0, '#5E9260');
      fieldGrad.addColorStop(0.55, '#356B45');
      fieldGrad.addColorStop(1, '#1E462F');
      ctx.fillStyle = fieldGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);

      // Terraced crop rows and swaying paddy/mustard stalks
      for (let row = -5; row <= 5; row++) {
        const xW = row * 54;
        const p1 = project(xW, -55, -180, w, h, yaw, pitch);
        const p2 = project(xW, -55, 210, w, h, yaw, pitch);
        ctx.strokeStyle = row === 0 ? 'rgba(130, 198, 224, 0.55)' : 'rgba(220, 240, 195, 0.32)';
        ctx.lineWidth = Math.max(1.5, (row === 0 ? 7 : 3) * p1.scale);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();

        if (row !== 0) {
          for (let z = 160; z >= -140; z -= 48) {
            const sway = reducedMotion ? 0 : Math.sin(t * 2 + row + z * 0.03) * 6;
            const b = project(xW, -55, z, w, h, yaw, pitch);
            const tip = project(xW + sway, -20, z, w, h, yaw, pitch);
            ctx.strokeStyle = '#9ED07E';
            ctx.lineWidth = Math.max(1.2, 2.2 * b.scale);
            ctx.beginPath();
            ctx.moveTo(b.sx, b.sy);
            ctx.lineTo(tip.sx, tip.sy);
            ctx.stroke();

            ctx.fillStyle = row > 1 ? '#ECC05B' : '#A9DA84';
            ctx.beginPath();
            ctx.arc(tip.sx, tip.sy, Math.max(1.8, 3.2 * tip.scale), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reducedMotion && inView && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    });

    rafId = requestAnimationFrame(renderFrame);
  }

  async function init() {
    const core = window.KSCore;
    if (!core) return;

    core.forms.registerValidator('pin-strength', (val) =>
      isWeakPin(val) ? tr('errPinNew') : ''
    );
    core.forms.init({ skipIds: ['login-lang-select', 'reg-lang'] });

    applyLoginLanguage(activeLang);
    initLogin3DScene();

    document.getElementById('login-lang-select')?.addEventListener('change', (e) => {
      applyLoginLanguage(e.target.value);
    });
    document.getElementById('mode-login-btn')?.addEventListener('click', () => switchMode('login'));
    document.getElementById('mode-register-btn')?.addEventListener('click', () => switchMode('register'));

    document.querySelectorAll('.pin-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('aria-controls'));
        if (!input) return;
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.setAttribute('aria-pressed', String(!showing));
        btn.textContent = tr(showing ? 'showPin' : 'hidePin');
      });
    });

    try {
      const sess = await core.apiJson('/api/auth/session');
      if (sess.authenticated) {
        window.location.replace('/');
        return;
      }
      if (sess.csrfToken) {
        core.setCsrfToken(sess.csrfToken);
        const e2eReady = await core.initE2E();
        if (e2eReady) {
          const secEl = document.getElementById('login-security-label');
          if (secEl) secEl.textContent = tr('securityChipE2E');
        }
      }
    } catch {
      // Fallback remains functional via CSRF once fetched
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!core.forms.validateWholeForm(loginForm)) {
          core.forms.showFormFeedback('login-feedback', tr('errPin'), true);
          return;
        }
        const btn = loginForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        try {
          const res = await core.apiJson('/api/auth/login', {
            method: 'POST',
            body: {
              mobile: document.getElementById('login-mobile').value.trim(),
              pin: document.getElementById('login-pin').value
            }
          });
          core.forms.showFormFeedback('login-feedback', res.message || 'Logged in.', false);
          window.location.replace(res.redirect || '/');
        } catch (err) {
          core.forms.applyServerFieldErrors(loginForm, err.fields, { keepText: true });
          core.forms.showFormFeedback('login-feedback', err.message, true);
          if (btn) btn.disabled = false;
        }
      });
    }

    const regForm = document.getElementById('register-form');
    if (regForm) {
      regForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!core.forms.validateWholeForm(regForm)) {
          core.forms.showFormFeedback('register-feedback', tr('errPinNew'), true);
          return;
        }
        const btn = regForm.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true;
        try {
          const chosenLang = document.getElementById('reg-lang')?.value || activeLang;
          localStorage.setItem('ks_lang', chosenLang);
          localStorage.setItem('ks_saathi_lang', chosenLang);
          const res = await core.apiJson('/api/auth/register', {
            method: 'POST',
            body: {
              name: document.getElementById('reg-name').value.trim(),
              mobile: document.getElementById('reg-mobile').value.trim(),
              pin: document.getElementById('reg-pin').value,
              confirmPin: document.getElementById('reg-pin-confirm').value,
              language: chosenLang
            }
          });
          core.forms.showFormFeedback('register-feedback', res.message || 'Account created.', false);
          window.location.replace(res.redirect || '/');
        } catch (err) {
          core.forms.applyServerFieldErrors(regForm, err.fields, { keepText: true });
          core.forms.showFormFeedback('register-feedback', err.message, true);
          if (btn) btn.disabled = false;
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
