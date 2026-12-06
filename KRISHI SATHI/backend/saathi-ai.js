'use strict';

const { CROPS, WB_MARKETS } = require('./agronomy-data');

/**
 * Detailed ICAR / KVK-aligned agronomic reference profiles per crop:
 * seed rate per acre, spacing, NPK split schedule, critical irrigation stages, and key pests.
 */
const AGRONOMY_KB = {
  rice: {
    seedPerAcre: '10–12 kg/acre (transplanted) or 16–18 kg/acre (direct-seeded)',
    spacing: '20 cm × 15 cm',
    npkPerAcre: 'N:P:K = 32:16:16 kg/acre (apply full P & K basal; split N into 3 equal doses at basal, active tillering, and panicle initiation)',
    criticalWater: 'Tillering, panicle initiation, and flowering (maintain 2–5 cm shallow water; drain 10 days before harvest)',
    pests: 'Yellow stem borer (dead-heart/white-ear), brown planthopper (hopper-burn at base), leaf blast, and brown spot'
  },
  wheat: {
    seedPerAcre: '40–45 kg/acre (timely sown) or 50 kg/acre (late sown)',
    spacing: '20–22.5 cm row-to-row',
    npkPerAcre: 'N:P:K = 48:24:16 kg/acre (half N + full P & K at sowing; remaining N after first irrigation at CRI stage)',
    criticalWater: 'Crown Root Initiation (21 days after sowing), tillering, jointing, flowering, and dough stage',
    pests: 'Yellow/brown rust pustules, aphids on earheads, and termite in dry sandy soils'
  },
  jute: {
    seedPerAcre: '2.0–2.5 kg/acre (Olitorius / Tossa jute)',
    spacing: '25 cm × 5–7 cm after thinning',
    npkPerAcre: 'N:P:K = 24:12:12 kg/acre + 2 tonnes well-rotted FYM/acre; top-dress N at 3–4 weeks after weeding',
    criticalWater: 'Pre-sowing moisture and 1–2 light irrigations during dry April–May spells; drain stagnant rainwater immediately',
    pests: 'Bihar hairy caterpillar, jute semilooper, yellow mite, and stem rot'
  },
  maize: {
    seedPerAcre: '8–9 kg/acre',
    spacing: '60 cm × 20 cm on ridges',
    npkPerAcre: 'N:P:K = 48:24:16 kg/acre + 10 kg Zinc Sulphate/acre (split N at sowing, knee-high stage, and pre-tasseling)',
    criticalWater: 'Knee-high stage, tasseling, and silking/grain-filling; avoid waterlogging at seedling stage',
    pests: 'Fall armyworm in whorls (window-pane feeding & frass) and stem borer'
  },
  mustard: {
    seedPerAcre: '2.0–2.5 kg/acre',
    spacing: '30 cm × 10 cm (thin at 15–20 days)',
    npkPerAcre: 'N:P:K = 32:16:16 kg/acre + 8–10 kg Sulphur/acre (Sulphur boosts oil content)',
    criticalWater: 'Two critical irrigations: pre-flowering (30–35 DAS) and siliqua/pod filling (60–65 DAS)',
    pests: 'Mustard aphid on flowering shoots, Alternaria blight spots, and white rust'
  },
  pulses: {
    seedPerAcre: '12–15 kg/acre (Masoor / Lentil, Rhizobium + PSB treated)',
    spacing: '25 cm × 5–8 cm',
    npkPerAcre: 'N:P:K = 8:16:8 kg/acre as starter basal dose (legumes fix atmospheric nitrogen)',
    criticalWater: 'One light lifesaving irrigation at pod-formation stage if winter rain fails; never flood',
    pests: 'Pod borer, aphids, and Fusarium wilt (treat seed with Trichoderma before sowing)'
  },
  potato: {
    seedPerAcre: '8–10 quintals/acre of disease-free 30–40 g seed tubers',
    spacing: '60 cm ridges × 20 cm plant-to-plant',
    npkPerAcre: 'N:P:K = 60:40:40 kg/acre (half N + full P & K at planting; remaining N at earthing-up 25–30 DAP)',
    criticalWater: 'Light frequent furrow irrigation up to two-thirds ridge height every 8–12 days; stop 10 days before harvest',
    pests: 'Late blight (dark water-soaked lesions in cool foggy weather), early blight, aphids, and cutworm'
  },
  onion: {
    seedPerAcre: '3.5–4.0 kg/acre nursery seed for transplanting 1 acre',
    spacing: '15 cm × 10 cm on raised beds',
    npkPerAcre: 'N:P:K = 40:20:25 kg/acre + 10 kg Sulphur/acre; stop nitrogen 30 days before harvest',
    criticalWater: 'Light even moisture during bulb initiation and sizing; stop water 12–15 days before lifting',
    pests: 'Thrips (silvery streaks in leaf axils), purple blotch, and Stemphylium blight'
  },
  tomato: {
    seedPerAcre: '120–150 g/acre (hybrids) or 300 g/acre (open-pollinated) raised in nursery',
    spacing: '60 cm × 45 cm on raised beds',
    npkPerAcre: 'N:P:K = 45:30:30 kg/acre + foliar Calcium/Boron during fruiting to prevent blossom-end rot',
    criticalWater: 'Regular moderate root-zone watering; sudden heavy watering after dry spell cracks fruits',
    pests: 'Whitefly-transmitted leaf curl virus, fruit borer, early/late blight, and bacterial wilt'
  },
  groundnut: {
    seedPerAcre: '45–55 kg/acre kernels (seed-treated)',
    spacing: '30 cm × 10 cm',
    npkPerAcre: 'N:P:K = 8:24:16 kg/acre + 160 kg Gypsum/acre applied at pegging/flowering (40–45 DAS)',
    criticalWater: 'Flowering, pegging, and pod development; avoid heavy crusting soil',
    pests: 'Tikka leaf spot, collar rot, leaf miner, and white grub'
  }
};

const CROP_KEYWORDS = [
  { id: 'rice', terms: ['rice', 'paddy', 'boro', 'aman', 'धान', 'चावल', 'ধান', 'চাল', 'भात', 'तांदूळ', 'চাউল', 'ଧାନ', 'ଚାଉଳ'] },
  { id: 'wheat', terms: ['wheat', 'गेहूं', 'गहू', 'গম', 'ঘেঁহু', 'ଗହମ'] },
  { id: 'jute', terms: ['jute', 'tossa', 'जूट', 'पाट', 'পাট', 'ताग', 'ଝୋଟ'] },
  { id: 'maize', terms: ['maize', 'corn', 'मक्का', 'मका', 'ভুট্টা', 'মাকৈ', 'ମକା'] },
  { id: 'mustard', terms: ['mustard', 'rapeseed', 'सरसों', 'मोहरी', 'সরিষা', 'সৰিয়হ', 'ସୋରିଷ'] },
  { id: 'pulses', terms: ['pulse', 'lentil', 'masoor', 'dal', 'मसूर', 'दाल', 'डाळ', 'মসুর', 'ডাল', 'দাইল', 'మসୁର', 'ଡାଲି', 'ମସୁର'] },
  { id: 'potato', terms: ['potato', 'आलू', 'बटाटा', 'আলু', 'ଆଳୁ'] },
  { id: 'onion', terms: ['onion', 'प्याज', 'प्याज़', 'कांदा', 'পেঁয়াজ', 'পিঁয়াজ', 'ପିଆଜ'] },
  { id: 'tomato', terms: ['tomato', 'टमाटर', 'टोमॅटो', 'টমেটো', 'বিলাহী', 'ଟମାଟୋ'] },
  { id: 'groundnut', terms: ['groundnut', 'peanut', 'मूंगफली', 'भुईमूग', 'চিনাবাদাম', 'বাদাম', 'ଚିନାବାଦାମ'] }
];

function detectCropFromQuery(qLower, fallbackCropId) {
  for (const item of CROP_KEYWORDS) {
    if (item.terms.some((t) => qLower.includes(t))) {
      return item.id;
    }
  }
  return fallbackCropId || 'rice';
}

function extractQuantityQuintals(qLower) {
  const m = qLower.match(/(\d+(?:\.\d+)?)\s*(?:quintal|quintals|qtl|क्विंटल|কুইন্টাল|क्विं|କ୍ୱିଣ୍ଟାଲ)/i);
  if (m) {
    const val = Number(m[1]);
    if (Number.isFinite(val) && val > 0 && val <= 5000) return val;
  }
  return null;
}

function localizedTemplate(lang, templates) {
  return templates[lang] || templates.en;
}

async function tryGeminiSaathi(question, lang, contextSummary) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const langNames = {
    en: 'English',
    hi: 'Hindi (Devanagari script)',
    bn: 'Bengali (Bangla script)',
    mr: 'Marathi (Devanagari script)',
    as: 'Assamese (Assamese script)',
    od: 'Odia (Odia script)'
  };
  const targetLang = langNames[lang] || 'English';

  const systemInstruction =
    `You are Saathi, a warm, trustworthy, and accurate Indian agricultural assistant on Krishi Saathi. ` +
    `Reply strictly in ${targetLang} in 3 to 5 clear, spoken-friendly sentences (no markdown asterisks or hashtags so text-to-speech sounds sweet and natural). ` +
    `Ground your answer in the farmer's live context below, never invent fake government claims, and remind farmers to confirm chemical pesticide doses with their local KVK or Kisan Call Centre 1800-180-1551.\n\n` +
    `Live Context:\n${contextSummary}`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: question }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 320 }
        })
      }
    );
    clearTimeout(timer);
    if (!resp.ok) return null;
    const data = await resp.json();
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join(' ').trim();
    return text ? text.replace(/[*#_`]+/g, '') : null;
  } catch {
    return null;
  }
}

async function generateAccurateSaathiReply({ question, lang, profile, bookings, hisabSummary, weather }) {
  const q = String(question || '').trim();
  const qLower = q.toLowerCase();
  const safeLang = ['en', 'hi', 'bn', 'mr', 'as', 'od'].includes(lang) ? lang : 'en';

  const activeCropId = detectCropFromQuery(qLower, profile?.crop || 'rice');
  const cropObj = CROPS.find((c) => c.id === activeCropId) || CROPS[0];
  const cropName = cropObj.names[safeLang] || cropObj.names.en;
  const kb = AGRONOMY_KB[cropObj.id] || AGRONOMY_KB.rice;

  const activeBookings = (bookings || []).filter((b) => b.status !== 'Cancelled');
  const landAcres = profile?.landAcres || 1;
  const unitRate = cropObj.msp || cropObj.baseMarketPrice;
  const topMarkets = WB_MARKETS.slice(0, 3).map((m) => m.name).join(', ');

  const contextSummary = [
    `Farmer: ${profile?.name || 'Guest Farmer'}, Land: ${landAcres} acres, Village: ${profile?.village || 'West Bengal'}`,
    `Crop: ${cropObj.names.en} (${cropName}), Rate: INR ${unitRate}/quintal (${cropObj.msp ? 'Notified MSP' : 'Mandi benchmark'}), Quality: ${cropObj.moistureLimit}`,
    `Agronomy: Seed ${kb.seedPerAcre}; Spacing ${kb.spacing}; NPK ${kb.npkPerAcre}; Critical water: ${kb.criticalWater}; Pests: ${kb.pests}`,
    activeBookings[0]
      ? `Active Booking: Token ${activeBookings[0].token} at ${activeBookings[0].centreName} on ${activeBookings[0].visitDate} (${activeBookings[0].slotTime}) for ${activeBookings[0].quantityQuintals} qtl`
      : `Active Booking: None`,
    `Hisab Summary: Sales INR ${hisabSummary.totalSale}, Expenses INR ${hisabSummary.totalExpense}, Net INR ${hisabSummary.netBalance}`,
    weather
      ? `Weather at ${weather.location?.name}: ${weather.current?.tempC}C, Humidity ${weather.current?.humidity}%, Wind ${weather.current?.windKmh} km/h, Rain chance ${weather.daily?.rainProb?.[0] ?? 0}%. Advisory: ${weather.advisory?.headline}`
      : ''
  ].join('\n');

  // If GEMINI_API_KEY is configured, use live LLM grounded in our agronomy & SQLite context
  const llmAnswer = await tryGeminiSaathi(q, safeLang, contextSummary);
  if (llmAnswer) {
    return { reply: llmAnswer, topic: 'ai_live', crop: cropObj.id, language: safeLang };
  }

  const hasAny = (words) => words.some((w) => qLower.includes(w));

  // 1. Greeting & Assistant Introduction
  if (
    qLower.length <= 28 &&
    hasAny(['hello', 'hi', 'hey', 'namaste', 'namaskar', 'pranam', 'नमस्ते', 'नमस्कार', 'নমস্কার', 'হ্যালো', 'নমস্কাৰ', 'ନମସ୍କାର'])
  ) {
    const namePart = profile?.name ? ` ${profile.name.split(' ')[0]}` : '';
    return {
      topic: 'greeting',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: `Namaste${namePart}! I am Saathi, your farming companion. I can help you with ${cropName} seed rates, fertiliser doses, pest checks, MSP and mandi rates, weather advisories, procurement slots, and your Farm Hisab. What would you like to check today?`,
        hi: `नमस्ते${namePart}! मैं साथी हूँ, आपकी खेती सहायक। मैं ${cropName} के बीज दर, खाद की मात्रा, कीट पहचान, MSP व मंडी भाव, मौसम सलाह, खरीद स्लॉट और कृषि हिसाब में मदद कर सकती हूँ। आज आप क्या जानना चाहते हैं?`,
        bn: `নমস্কার${namePart}! আমি সাথী, আপনার কৃষি সহায়ক। আমি ${cropName}-এর বীজের হার, সারের মাত্রা, রোগ-পোকা দমন, MSP ও মান্ডি দর, আবহাওয়া, ক্রয় স্লট এবং কৃষি হিসাবে সাহায্য করতে পারি। আজ কীভাবে সাহায্য করব?`,
        mr: `नमस्कार${namePart}! मी साथी आहे, तुमची शेती सहाय्यक. मी ${cropName} बियाणे प्रमाण, खत नियोजन, कीड-रोग तपासणी, MSP व बाजारभाव, हवामान आणि खरेदी स्लॉटमध्ये मदत करू शकते. आज तुम्हाला काय तपासायचे आहे?`,
        as: `নমস্কাৰ${namePart}! মই সাথী, আপোনাৰ কৃষি সহায়ক। মই ${cropName}-ৰ বীজৰ হাৰ, সাৰৰ মাত্ৰা, পোক-ৰোগ, MSP আৰু বজাৰ দৰ, বতৰ আৰু ক্ৰয় স্লটত সহায় কৰিব পাৰোঁ। আজি আপুনি কি জানিব বিচাৰে?`,
        od: `ନମସ୍କାର${namePart}! ମୁଁ ସାଥୀ, ଆପଣଙ୍କ କୃଷି ସହାୟକ। ମୁଁ ${cropName} ବିହନ ହାର, ସାର ମାତ୍ରା, ରୋଗ-ପୋକ, MSP ଓ ମଣ୍ଡି ଦର, ପାଣିପାଗ ଏବଂ କ୍ରୟ ସ୍ଲଟ୍ ବିଷୟରେ ସାହାଯ୍ୟ କରିପାରିବି। ଆଜି ଆପଣ କଣ ଜାଣିବାକୁ ଚାହୁଁଛନ୍ତି?`
      })
    };
  }

  // 2. Procurement Slot, Token & Documents
  if (hasAny(['slot', 'token', 'book', 'procurement', 'cpc', 'document', 'passbook', 'खरीद', 'स्लॉट', 'टोकन', 'दस्तावेज', 'ক্রয়', 'স্লট', 'টোকেন', 'নথি', 'खरेदी', 'पावती', 'ক্ৰয়', 'କ୍ରୟ', 'ସ୍ଲଟ୍'])) {
    if (activeBookings.length > 0) {
      const b = activeBookings[0];
      const estValText = Number(b.estimatedValue || 0).toLocaleString('en-IN');
      return {
        topic: 'procurement_booked',
        crop: cropObj.id,
        language: safeLang,
        reply: localizedTemplate(safeLang, {
          en: `Your active booking token is ${b.token} at ${b.centreName} on ${b.visitDate} (${b.slotTime}) for ${b.quantityQuintals} quintals, with an estimated gross value of ₹${estValText}. Please carry your farmer registration ID, bank passbook copy, and dry clean produce meeting ${cropObj.moistureLimit}.`,
          hi: `आपका सक्रिय बुकिंग टोकन ${b.token} है — ${b.centreName} में ${b.visitDate} (${b.slotTime}) को ${b.quantityQuintals} क्विंटल के लिए, जिसका अनुमानित मूल्य ₹${estValText} है। कृपया किसान पंजीकरण कार्ड, बैंक पासबुक की प्रति और साफ-सूखी उपज (${cropObj.moistureLimit}) साथ ले जाएं।`,
          bn: `আপনার সক্রিয় বুকিং টোকেন হলো ${b.token} — ${b.centreName}-এ ${b.visitDate} (${b.slotTime}) তারিখে ${b.quantityQuintals} কুইন্টালের জন্য, আনুমানিক মূল্য ₹${estValText}। কৃষক নিবন্ধন কার্ড, ব্যাংক পাসবুকের কপি এবং শুকনো পরিষ্কার ফসল (${cropObj.moistureLimit}) সঙ্গে নিয়ে যান।`,
          mr: `तुमचा बुकिंग टोकन ${b.token} आहे — ${b.centreName} येथे ${b.visitDate} (${b.slotTime}) रोजी ${b.quantityQuintals} क्विंटलसाठी, अंदाजे मूल्य ₹${estValText}. कृपया शेतकरी नोंदणी कार्ड, बँक पासबुक प्रत आणि स्वच्छ कोरडा माल सोबत न्या.`,
          as: `আপোনাৰ বুকিং টোকেন হৈছে ${b.token} — ${b.centreName}-ত ${b.visitDate} (${b.slotTime}) তাৰিখে ${b.quantityQuintals} কুইণ্টলৰ বাবে, আনুমানিক মূল্য ₹${estValText}। কৃষক পঞ্জীয়ন কাৰ্ড, বেংক পাছবুকৰ কপি আৰু শুকান পৰিষ্কাৰ ফচল লগত নিব।`,
          od: `ଆପଣଙ୍କ ବୁକିଂ ଟୋକନ୍ ହେଉଛି ${b.token} — ${b.centreName} ରେ ${b.visitDate} (${b.slotTime}) ତାରିଖରେ ${b.quantityQuintals} କ୍ୱିଣ୍ଟାଲ୍ ପାଇଁ, ଆନୁମାନିକ ମୂଲ୍ୟ ₹${estValText}। ଦୟାକରି କୃଷକ ପଞ୍ଜୀକରଣ କାର୍ଡ, ବ୍ୟାଙ୍କ ପାସବୁକ୍ ନକଲ ଏବଂ ଶୁଖିଲା ସଫା ଫସଲ ସାଙ୍ଗରେ ନିଅନ୍ତୁ।`
        })
      };
    }
    return {
      topic: 'procurement_guide',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: `You do not have an active procurement slot yet. Open the Procurement page to choose a nearby Krishak Bazar centre, date, and time window. Before visiting, dry your ${cropName} (${cropObj.moistureLimit}) and carry your farmer registration card, identity card, and bank passbook copy.`,
        hi: `अभी आपका कोई खरीद स्लॉट बुक नहीं है। नज़दीकी कृषक बाज़ार केंद्र, तारीख और समय चुनने के लिए 'खरीद बुकिंग' पेज खोलें। केंद्र जाने से पहले ${cropName} को अच्छी तरह सुखाएं (${cropObj.moistureLimit}) और किसान पंजीकरण कार्ड व बैंक पासबुक की प्रति साथ रखें।`,
        bn: `আপনার এখনও কোনো ক্রয় স্লট বুক করা নেই। কাছের কৃষক বাজার কেন্দ্র, তারিখ ও সময় বেছে নিতে 'ক্রয় বুকিং' পৃষ্ঠায় যান। যাওয়ার আগে ${cropName} ভালোভাবে শুকিয়ে নিন (${cropObj.moistureLimit}) এবং কৃষক কার্ড ও ব্যাংক পাসবুকের কপি সঙ্গে রাখুন।`,
        mr: `अजून तुमचा कोणताही खरेदी स्लॉट बुक झालेला नाही. जवळचे खरेदी केंद्र, तारीख आणि वेळ निवडण्यासाठी 'खरेदी बुकिंग' उघडा. जाण्यापूर्वी शेतकरी ओळखपत्र, बँक पासबुक प्रत आणि कोरडा स्वच्छ माल तयार ठेवा.`,
        as: `আপোনাৰ এতিয়ালৈকে কোনো ক্ৰয় স্লট বুক কৰা হোৱা নাই। ওচৰৰ ক্ৰয় কেন্দ্ৰ, তাৰিখ আৰু সময় বাছিবলৈ 'ক্ৰয় বুকিং' খোলক। কৃষক পঞ্জীয়ন পত্ৰ আৰু বেংক পাছবুকৰ কপি লগত ৰাখিব।`,
        od: `ଆପଣଙ୍କର ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି କ୍ରୟ ସ୍ଲଟ୍ ବୁକ୍ ହୋଇନାହିଁ। ନିକଟସ୍ଥ କ୍ରୟ କେନ୍ଦ୍ର, ତାରିଖ ଓ ସମୟ ବାଛିବା ପାଇଁ 'କ୍ରୟ ବୁକିଂ' ପୃଷ୍ଠା ଖୋଲନ୍ତୁ। କୃଷକ ପରିଚୟ ପତ୍ର ଓ ବ୍ୟାଙ୍କ ପାସବୁକ୍ ନକଲ ସାଙ୍ଗରେ ରଖନ୍ତୁ।`
      })
    };
  }

  // 3. Seed Rate, Spacing & Sowing (checked before generic 'rate'/'दर' price terms)
  if (hasAny(['seed', 'sow', 'spacing', 'nursery', 'transplant', 'बीज', 'बुवाई', 'रोपाई', 'বীজ', 'বপন', 'রোপণ', 'बियाणे', 'पेरणी', 'বীজৰ', 'ବିହନ', 'ବୁଣିବା'])) {
    return {
      topic: 'seed_sowing',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: `For ${cropName}, recommended seed rate is ${kb.seedPerAcre} with plant spacing of ${kb.spacing}. Always use certified, treated seed and check germination before sowing across your ${landAcres} acre plot.`,
        hi: `${cropName} के लिए अनुशंसित बीज दर ${kb.seedPerAcre} और कतार/पौधे की दूरी ${kb.spacing} है। बुवाई से पहले प्रमाणित और बीज-उपचारित बीज का ही उपयोग करें।`,
        bn: `${cropName}-এর জন্য অনুমোদিত বীজের হার ${kb.seedPerAcre} এবং রোপণের দূরত্ব ${kb.spacing}। বপনের আগে শোধন করা প্রত্যয়িত বীজ ব্যবহার করুন।`,
        mr: `${cropName} साठी शिफारस केलेले बियाणे प्रमाण ${kb.seedPerAcre} आणि लागवड अंतर ${kb.spacing} आहे. नेहमी प्रमाणित व बीजप्रक्रिया केलेले बियाणे वापरा.`,
        as: `${cropName}-ৰ বাবে অনুমোদিত বীজৰ হাৰ ${kb.seedPerAcre} আৰু ৰোপণৰ ব্যৱধান ${kb.spacing}। সদায় শোধন কৰা প্ৰমাণিত বীজ ব্যৱহাৰ কৰক।`,
        od: `${cropName} ପାଇଁ ଅନୁମୋଦିତ ବିହନ ହାର ${kb.seedPerAcre} ଏବଂ ରୋଇବା ଦୂରତା ${kb.spacing} ଅଟେ। ସର୍ବଦା ବିଶୋଧିତ ପ୍ରମାଣିତ ବିହନ ବ୍ୟବହାର କରନ୍ତୁ।`
      })
    };
  }

  // 4. Fertiliser, NPK, Urea, DAP & Soil Health
  if (hasAny(['fertil', 'urea', 'dap', 'npk', 'potash', 'zinc', 'manure', 'खाद', 'यूरिया', 'डीएपी', 'पोटाश', 'সার', 'ইউরিয়া', 'পটাশ', 'खत', 'युरिया', 'সাৰ', 'ସାର', 'ୟୁରିଆ'])) {
    return {
      topic: 'fertiliser_npk',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: `For ${cropName}, general balanced guidance is ${kb.npkPerAcre}. Adjust doses using your Soil Health Card, never broadcast urea on standing rainwater or right before heavy showers, and combine with well-decomposed organic manure.`,
        hi: `${cropName} के लिए सामान्य संतुलित खाद मार्गदर्शन: ${kb.npkPerAcre}। अपने मृदा स्वास्थ्य कार्ड के अनुसार मात्रा तय करें और भारी बारिश से ठीक पहले यूरिया का छिड़काव न करें।`,
        bn: `${cropName}-এর জন্য সুষম সারের সাধারণ নির্দেশিকা: ${kb.npkPerAcre}। সয়েল হেলথ কার্ড অনুযায়ী মাত্রা ঠিক করুন এবং ভারী বৃষ্টির ঠিক আগে ইউরিয়া ছড়াবেন না।`,
        mr: `${cropName} साठी संतुलित खत मार्गदर्शन: ${kb.npkPerAcre}. मृदा आरोग्य पत्रिकेनुसार मात्रा ठरवा आणि मुसळधार पावसापूर्वी युरिया टाकू नका.`,
        as: `${cropName}-ৰ বাবে সুষম সাৰৰ নিৰ্দেশনা: ${kb.npkPerAcre}। মাটি স্বাস্থ্য কাৰ্ড অনুসৰি মাত্ৰা ঠিক কৰক আৰু বৰষুণৰ আগমুহূৰ্তত ইউৰিয়া নিদিব।`,
        od: `${cropName} ପାଇଁ ସନ୍ତୁଳିତ ସାର ପରାମର୍ଶ: ${kb.npkPerAcre}। ମୃତ୍ତିକା ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ ଅନୁସାରେ ମାତ୍ରା ସ୍ଥିର କରନ୍ତୁ ଏବଂ ପ୍ରବଳ ବର୍ଷା ପୂର୍ବରୁ ୟୁରିଆ ପକାନ୍ତୁ ନାହିଁ।`
      })
    };
  }

  // 5. MSP, Harvest Value Calculation & Mandi Prices
  if (hasAny(['msp', 'price', 'rate', 'mandi', 'market', 'quintal', 'sell', 'भाव', 'दाम', 'मंडी', 'रेट', 'দাম', 'বাজার', 'মান্ডি', 'दर', 'बाजार', 'দৰ', 'বজাৰ', 'ଦର', 'ମଣ୍ଡି'])) {
    const qty = extractQuantityQuintals(qLower) || 10;
    const totalVal = Math.round(unitRate * qty);
    const rateFormatted = `₹${unitRate.toLocaleString('en-IN')}`;
    const totalFormatted = `₹${totalVal.toLocaleString('en-IN')}`;
    const isMsp = Boolean(cropObj.msp);

    return {
      topic: 'msp_mandi',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: isMsp
          ? `The notified MSP for ${cropName} is ${rateFormatted} per quintal (${cropObj.moistureLimit}). For ${qty} quintals, your estimated gross value is ${totalFormatted}. You can also compare nearby regulated yards such as ${topMarkets} on the Mandi Rates page.`
          : `${cropName} does not have a government-notified MSP; the current regulated mandi reference benchmark is ${rateFormatted} per quintal (${totalFormatted} for ${qty} quintals). Check the Mandi Rates page to compare yards before transport.`,
        hi: isMsp
          ? `${cropName} का घोषित न्यूनतम समर्थन मूल्य (MSP) ${rateFormatted} प्रति क्विंटल है (${cropObj.moistureLimit})। ${qty} क्विंटल के लिए अनुमानित सकल मूल्य ${totalFormatted} होता है। 'मंडी भाव' पेज पर नज़दीकी मंडियों के भाव भी देखें।`
          : `${cropName} के लिए सरकारी MSP लागू नहीं है; वर्तमान मंडी संदर्भ दर लगभग ${rateFormatted} प्रति क्विंटल है (${qty} क्विंटल के लिए ${totalFormatted})। उपज भेजने से पहले 'मंडी भाव' पेज पर तुलना करें।`,
        bn: isMsp
          ? `${cropName}-এর সরকারি ন্যূনতম সহায়ক মূল্য (MSP) কুইন্টাল প্রতি ${rateFormatted} (${cropObj.moistureLimit})। ${qty} কুইন্টালের জন্য আনুমানিক মোট মূল্য ${totalFormatted}। 'বাজারদর' পৃষ্ঠায় কাছের মান্ডির দর তুলনা করে নিন।`
          : `${cropName}-এর সরকারি MSP নেই; বর্তমান মান্ডি রেফারেন্স দর কুইন্টাল প্রতি প্রায় ${rateFormatted} (${qty} কুইন্টালে ${totalFormatted})। ফসল পাঠানোর আগে 'বাজারদর' পৃষ্ঠায় যাচাই করুন।`,
        mr: isMsp
          ? `${cropName} साठी घोषित किमान आधारभूत किंमत (MSP) ${rateFormatted} प्रति क्विंटल आहे. ${qty} क्विंटलसाठी अंदाजे एकूण रक्कम ${totalFormatted} होते. अधिक माहितीसाठी 'बाजारभाव' विभाग पहा.`
          : `${cropName} साठी सद्य बाजार संदर्भ दर ${rateFormatted} प्रति क्विंटल आहे (${qty} क्विंटलसाठी ${totalFormatted}). विक्रीपूर्वी 'बाजारभाव' पानावर जवळच्या बाजारांची तुलना करा.`,
        as: isMsp
          ? `${cropName}-ৰ চৰকাৰী ন্যূনতম সহায়ক মূল্য (MSP) প্ৰতি কুইণ্টলত ${rateFormatted}। ${qty} কুইণ্টলৰ আনুমানিক মূল্য ${totalFormatted} হ'ব। 'বজাৰ দৰ' পৃষ্ঠাত ওচৰৰ বজাৰসমূহ তুলনা কৰক।`
          : `${cropName}-ৰ বৰ্তমান বজাৰ সন্দৰ্ভ দৰ প্ৰতি কুইণ্টলত ${rateFormatted} (${qty} কুইণ্টলৰ বাবে ${totalFormatted})। বিক্ৰীৰ আগতে 'বজাৰ দৰ' পৃষ্ঠা চাওক।`,
        od: isMsp
          ? `${cropName} ପାଇଁ ସରକାରୀ ସର୍ବନିମ୍ନ ସହାୟକ ମୂଲ୍ୟ (MSP) କ୍ୱିଣ୍ଟାଲ୍ ପିଛା ${rateFormatted} ଅଟେ। ${qty} କ୍ୱିଣ୍ଟାଲ୍ ପାଇଁ ଆନୁମାନିକ ମୂଲ୍ୟ ${totalFormatted} ହେବ। 'ମଣ୍ଡି ଦର' ପୃଷ୍ଠାରେ ନିକଟସ୍ଥ ବଜାର ତୁଳନା କରନ୍ତୁ।`
          : `${cropName} ପାଇଁ ବର୍ତ୍ତମାନ ମଣ୍ଡି ସନ୍ଦର୍ଭ ଦର କ୍ୱିଣ୍ଟାଲ୍ ପିଛା ${rateFormatted} ଅଟେ (${qty} କ୍ୱିଣ୍ଟାଲ୍ ପାଇଁ ${totalFormatted})। ବିକ୍ରି ପୂର୍ବରୁ 'ମଣ୍ଡି ଦର' ପୃଷ୍ଠା ଦେଖନ୍ତୁ।`
      })
    };
  }

  // 6. Weather, Rain, Irrigation & Spraying
  if (hasAny(['weather', 'rain', 'irrigat', 'water', 'spray', 'wind', 'मौसम', 'बारिश', 'सिंचाई', 'पानी', 'छिड़काव', 'আবহাওয়া', 'বৃষ্টি', 'সেচ', 'স্প্রে', 'हवामान', 'पाऊस', 'सिंचन', 'फवारणी', 'বতৰ', 'বৰষুণ', 'সিঞ্চন', 'ପାଣିପାଗ', 'ବର୍ଷା', 'ଜଳସେଚନ'])) {
    const temp = weather?.current?.tempC ?? 26;
    const rainChance = weather?.daily?.rainProb?.[0] ?? 15;
    const wind = weather?.current?.windKmh ?? 10;
    const holdWater = rainChance >= 60;

    return {
      topic: 'weather_irrigation',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: holdWater
          ? `Local temperature is around ${temp}°C with a ${rainChance}% chance of rain today and wind at ${wind} km/h. Hold irrigation and postpone pesticide or foliar sprays today, and keep field drainage channels open. Critical water stages for ${cropName}: ${kb.criticalWater}.`
          : `Local temperature is ${temp}°C with a low ${rainChance}% rain chance today and wind at ${wind} km/h. Check soil moisture 8–10 cm deep before irrigating ${cropName}, and do any needed foliar work in calm morning or late-afternoon hours.`,
        hi: holdWater
          ? `अभी तापमान ${temp}°C है और आज बारिश की संभावना ${rainChance}% (हवा ${wind} किमी/घंटा) है। आज ${cropName} में सिंचाई और दवा का छिड़काव रोकें तथा खेत की जल-निकासी साफ रखें।`
          : `अभी तापमान ${temp}°C है और बारिश की संभावना केवल ${rainChance}% (हवा ${wind} किमी/घंटा) है। ${cropName} में 8–10 सेमी मिट्टी की नमी देखकर सुबह या शाम शांत हवा में सिंचाई या छिड़काव कर सकते हैं।`,
        bn: holdWater
          ? `বর্তমান তাপমাত্রা ${temp}°C এবং আজ বৃষ্টির সম্ভাবনা ${rainChance}% (বাতাস ${wind} কিমি/ঘণ্টা)। আজ ${cropName}-এ সেচ ও স্প্রে বন্ধ রাখুন এবং জমির নিকাশি নালা পরিষ্কার রাখুন।`
          : `বর্তমান তাপমাত্রা ${temp}°C এবং বৃষ্টির সম্ভাবনা ${rainChance}% (বাতাস ${wind} কিমি/ঘণ্টা)। ${cropName}-এ ৮–১০ সেমি মাটির আর্দ্রতা দেখে সকাল বা বিকেলের শান্ত আবহাওয়ায় সেচ বা স্প্রে করতে পারেন।`,
        mr: holdWater
          ? `सध्या तापमान ${temp}°C असून पावसाची शक्यता ${rainChance}% आहे. आज ${cropName} पिकाला सिंचन आणि फवारणी टाळा व पाण्याचा निचरा मोकळा ठेवा.`
          : `सध्या तापमान ${temp}°C आणि पावसाची शक्यता ${rainChance}% (वारा ${wind} किमी/तास) आहे. जमिनीतील ओलावा तपासून ${cropName} ला सकाळी किंवा संध्याकाळी पाणी/फवारणी करा.`,
        as: holdWater
          ? `বৰ্তমান তাপমাত্ৰা ${temp}°C আৰু আজি বৰষুণৰ সম্ভাৱনা ${rainChance}%। আজি ${cropName}-ত সিঞ্চন আৰু স্প্ৰে নকৰিব আৰু পানী ওলাই যোৱা নলা পৰিষ্কাৰ ৰাখক।`
          : `বৰ্তমান তাপমাত্ৰা ${temp}°C আৰু বৰষুণৰ সম্ভাৱনা ${rainChance}%। মাটিৰ জীপালতা চাই ${cropName}-ত পুৱা বা আবেলি সিঞ্চন কৰিব পাৰে।`,
        od: holdWater
          ? `ବର୍ତ୍ତମାନ ତାପମାତ୍ରା ${temp}°C ଏବଂ ଆଜି ବର୍ଷା ସମ୍ଭାବନା ${rainChance}% ଅଛି। ଆଜି ${cropName} ରେ ଜଳସେଚନ ଓ ସ୍ପ୍ରେ ବନ୍ଦ ରଖନ୍ତୁ ଏବଂ ଜଳ ନିଷ୍କାସନ ନାଳ ସଫା ରଖନ୍ତୁ।`
          : `ବର୍ତ୍ତମାନ ତାପମାତ୍ରା ${temp}°C ଏବଂ ବର୍ଷା ସମ୍ଭାବନା ${rainChance}% ଅଛି। ମାଟିର ଆର୍ଦ୍ରତା ଦେଖି ${cropName} ରେ ସକାଳେ କିମ୍ବା ସନ୍ଧ୍ୟାରେ ଜଳସେଚନ କରିପାରିବେ।`
      })
    };
  }

  // 7. Pests, Diseases & Leaf Symptoms
  if (hasAny(['pest', 'insect', 'spot', 'yellow', 'curl', 'blight', 'wilt', 'rust', 'powder', 'worm', 'disease', 'कीट', 'रोग', 'पीला', 'धब्बे', 'झुलसा', 'পোকা', 'রোগ', 'হলুদ', 'দাগ', 'ধসা', 'कीड', 'तांबेरा', 'পোক', 'ହଳଦିଆ', 'ପୋକ', 'ରୋଗ'])) {
    return {
      topic: 'pest_disease',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: `Key issues to scout in ${cropName} include ${kb.pests}. Inspect undersides of leaves and stems in daylight, use Crop Care → Leaf Symptom Check for DOs and DON'Ts, avoid mixing chemicals, and confirm any pesticide dose with your local KVK or Kisan Call Centre at 1800-180-1551.`,
        hi: `${cropName} में मुख्य कीट व रोग: ${kb.pests}। दिन की रोशनी में पत्तियों के नीचे जांच करें, 'फसल देखभाल' पेज पर लक्षण मिलाएं, दो दवाएं बिना सलाह के न मिलाएं और खुराक की पुष्टि किसान कॉल सेंटर 1800-180-1551 से करें।`,
        bn: `${cropName}-এ প্রধান রোগ ও পোকা: ${kb.pests}। দিনের আলোতে পাতার নিচের দিক পরীক্ষা করুন, 'ফসলের যত্ন' পৃষ্ঠায় লক্ষণ মিলিয়ে দেখুন এবং যেকোনো ওষুধের মাত্রা KVK বা কিষান কল সেন্টারে (1800-180-1551) যাচাই করুন।`,
        mr: `${cropName} मधील प्रमुख कीड व रोग: ${kb.pests}. दिवसा पानांची खालची बाजू तपासा, 'पीक काळजी' विभागात लक्षणे निवडा आणि औषधाची मात्रा KVK किंवा 1800-180-1551 वर खात्री करून घ्या.`,
        as: `${cropName}-ৰ প্ৰধান পোক আৰু ৰোগ: ${kb.pests}। দিনৰ পোহৰত পাতৰ তলফাল পৰীক্ষা কৰক আৰু যিকোনো কীটনাশকৰ মাত্ৰা KVK বা 1800-180-1551 নম্বৰত নিশ্চিত কৰক।`,
        od: `${cropName} ର ମୁଖ୍ୟ ରୋଗ ଓ ପୋକ: ${kb.pests}। ଦିନ ଆଲୋକରେ ପତ୍ରର ତଳ ଭାଗ ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ କୌଣସି ଔଷଧ ପ୍ରୟୋଗ ପୂର୍ବରୁ KVK କିମ୍ବା 1800-180-1551 ରେ ପରାମର୍ଶ ନିଅନ୍ତୁ।`
      })
    };
  }

  // 8. Government Schemes, Insurance & KCC
  if (hasAny(['scheme', 'pm-kisan', 'pm kisan', 'insurance', 'pmfby', 'kcc', 'credit', 'loan', 'krishak bandhu', 'योजना', 'पीएम-किसान', 'बीमा', 'केसीसी', 'ऋण', 'प्रकल्प', 'প্রকল্প', 'পিএম-কিষান', 'বীমা', 'কৃষক বন্ধু', 'विमा', 'আঁচনি', 'পিএম-কিষাণ', 'যোজনা', 'ବୀମା', 'ଯୋଜନା', 'ପିଏମ୍-କିଷାନ'])) {
    return {
      topic: 'schemes',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: `Key farmer support programmes include PM-KISAN income support, Kisan Credit Card (KCC) short-term crop loans with interest subvention on timely repayment, Pradhan Mantri Fasal Bima Yojana (report localized weather crop loss within 72 hours), and West Bengal Krishak Bandhu. Visit your block agriculture office or call 1800-180-1551 with your farmer ID and Aadhaar-linked bank passbook.`,
        hi: `प्रमुख योजनाओं में पीएम-किसान सम्मान निधि, किसान क्रेडिट कार्ड (समय पर भुगतान पर ब्याज छूट), प्रधानमंत्री फसल बीमा योजना (प्राकृतिक नुकसान की सूचना 72 घंटे के भीतर दें) और कृषक बंधु शामिल हैं। अपने ब्लॉक कृषि कार्यालय से संपर्क करें या 1800-180-1551 पर कॉल करें।`,
        bn: `প্রধান সরকারি সহায়তার মধ্যে রয়েছে পিএম-কিষান, কিষান ক্রেডিট কার্ড (সময়মতো পরিশোধে সুদে ছাড়), প্রধানমন্ত্রী ফসল বীমা যোজনা (ক্ষতির ৭২ ঘণ্টার মধ্যে জানান) এবং পশ্চিমবঙ্গের কৃষক বন্ধু প্রকল্প। ব্লক কৃষি অফিসে যোগাযোগ করুন বা 1800-180-1551 নম্বরে কল করুন।`,
        mr: `प्रमुख योजनांमध्ये पीएम-किसान, किसान क्रेडिट कार्ड (वेळेवर परतफेडीवर व्याज सवलत) आणि पंतप्रधान पीक विमा योजना (नुकसान झाल्यास ७२ तासांत कळवा) यांचा समावेश आहे. अधिक माहितीसाठी तालुका कृषी अधिकारी किंवा 1800-180-1551 वर संपर्क साधा.`,
        as: `প্ৰধান আঁচনিসমূহৰ ভিতৰত পিএম-কিষাণ, কিষাণ ক্ৰেডিট কাৰ্ড (KCC) আৰু প্ৰধানমন্ত্ৰী ফচল বীমা যোজনা (ক্ষতিৰ ৭২ ঘণ্টাৰ ভিতৰত জনাওক) অন্তৰ্ভুক্ত। ব্লক কৃষি কাৰ্যালয় বা 1800-180-1551 নম্বৰত যোগাযোগ কৰক।`,
        od: `ମୁଖ୍ୟ ଯୋଜନାଗୁଡ଼ିକ ମଧ୍ୟରେ ପିଏମ୍-କିଷାନ, କିଷାନ କ୍ରେଡିଟ୍ କାର୍ଡ (KCC) ଏବଂ ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନା (କ୍ଷତିର ୭୨ ଘଣ୍ଟା ମଧ୍ୟରେ ଜଣାନ୍ତୁ) ଅନ୍ତର୍ଭୁକ୍ତ। ବ୍ଲକ୍ କୃଷି କାର୍ଯ୍ୟାଳୟ କିମ୍ବା 1800-180-1551 ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।`
      })
    };
  }

  // 9. Farm Hisab Ledger Summary
  if (hasAny(['hisab', 'ledger', 'profit', 'expense', 'cost', 'income', 'balance', 'हिसाब', 'खर्च', 'मुनाफा', 'आय', 'হিসাব', 'খরচ', 'লাভ', 'हिशोब', 'खर्च', 'नफा', 'হিচাপ', 'ହିସାବ', 'ଲାଭ'])) {
    const exp = `₹${hisabSummary.totalExpense.toLocaleString('en-IN')}`;
    const sale = `₹${hisabSummary.totalSale.toLocaleString('en-IN')}`;
    const net = hisabSummary.netBalance;
    const netAbs = `₹${Math.abs(net).toLocaleString('en-IN')}`;

    return {
      topic: 'hisab',
      crop: cropObj.id,
      language: safeLang,
      reply: localizedTemplate(safeLang, {
        en: `In your encrypted Farm Hisab ledger, total recorded expenses are ${exp} and total crop sales are ${sale}, giving a ${net >= 0 ? `net surplus of ${netAbs}` : `net cost balance of -${netAbs}`}. Open Farm Hisab anytime to log seed, fertiliser, labour, or harvest sales.`,
        hi: `आपके सुरक्षित कृषि हिसाब खाते में कुल खर्च ${exp} और कुल फसल बिक्री ${sale} दर्ज है, जिससे आपका शुद्ध संतुलन ${net >= 0 ? `+${netAbs} (लाभ)` : `-${netAbs}`} है। नया खर्च या बिक्री जोड़ने के लिए 'कृषि हिसाब' खोलें।`,
        bn: `আপনার সুরক্ষিত কৃষি হিসাব খাতায় মোট খরচ ${exp} এবং মোট ফসল বিক্রি ${sale}, ফলে নিট ব্যালেন্স ${net >= 0 ? `+${netAbs} (লাভ)` : `-${netAbs}`}। নতুন খরচ বা বিক্রি যোগ করতে 'কৃষি হিসাব' খুলুন।`,
        mr: `तुमच्या शेती हिशोब खात्यात एकूण खर्च ${exp} आणि एकूण विक्री ${sale} असून निव्वळ शिल्लक ${net >= 0 ? `+${netAbs}` : `-${netAbs}`} आहे.`,
        as: `আপোনাৰ কৃষি হিচাপ বহীত মুঠ খৰচ ${exp} আৰু মুঠ বিক্ৰী ${sale}, নিট স্থিতি ${net >= 0 ? `+${netAbs}` : `-${netAbs}`}।`,
        od: `ଆପଣଙ୍କ କୃଷି ହିସାବ ଖାତାରେ ମୋଟ ଖର୍ଚ୍ଚ ${exp} ଏବଂ ମୋଟ ବିକ୍ରି ${sale} ଅଛି, ନିଟ୍ ସ୍ଥିତି ${net >= 0 ? `+${netAbs}` : `-${netAbs}`} ଅଟେ।`
      })
    };
  }

  // 10. Comprehensive Crop Overview Default (accurate, actionable, never generic)
  const rateText = `₹${unitRate.toLocaleString('en-IN')}`;
  return {
    topic: 'crop_overview',
    crop: cropObj.id,
    language: safeLang,
    reply: localizedTemplate(safeLang, {
      en: `Here is a quick guide for ${cropName}: seed rate is ${kb.seedPerAcre} (${kb.spacing}), reference price is ${rateText} per quintal (${cropObj.moistureLimit}), and key stages needing moisture are ${kb.criticalWater}. Ask me specifically about fertiliser, pests, weather, procurement slots, or mandi rates—or tap the microphone to speak in your language.`,
      hi: `${cropName} के लिए मुख्य जानकारी: बीज दर ${kb.seedPerAcre} (${kb.spacing}), संदर्भ भाव ${rateText} प्रति क्विंटल (${cropObj.moistureLimit})। आप मुझसे खाद की मात्रा, कीट नियंत्रण, मौसम, खरीद स्लॉट या मंडी भाव के बारे में पूछ सकते हैं—या माइक दबाकर बोल सकते हैं।`,
      bn: `${cropName}-এর সংক্ষিপ্ত নির্দেশিকা: বীজের হার ${kb.seedPerAcre} (${kb.spacing}), রেফারেন্স দর কুইন্টাল প্রতি ${rateText} (${cropObj.moistureLimit})। আপনি সার, রোগ-পোকা, আবহাওয়া, ক্রয় স্লট বা বাজারদর নিয়ে প্রশ্ন করতে পারেন—অথবা মাইক টিপে নিজের ভাষায় বলতে পারেন।`,
      mr: `${cropName} साठी महत्त्वाची माहिती: बियाणे प्रमाण ${kb.seedPerAcre} (${kb.spacing}), संदर्भ दर ${rateText} प्रति क्विंटल. तुम्ही खते, कीड नियंत्रण, हवामान, खरेदी स्लॉट किंवा बाजारभावाबद्दल विचारू शकता किंवा माईक दाबून बोलू शकता.`,
      as: `${cropName}-ৰ মূল তথ্য: বীজৰ হাৰ ${kb.seedPerAcre} (${kb.spacing}), সন্দৰ্ভ মূল্য প্ৰতি কুইণ্টলত ${rateText}। আপুনি সাৰ, পোক-ৰোগ, বতৰ বা ক্ৰয় স্লটৰ বিষয়ে সুধিব পাৰে বা মাইক টিপি ক'ব পাৰে।`,
      od: `${cropName} ପାଇଁ ମୁଖ୍ୟ ସୂଚନା: ବିହନ ହାର ${kb.seedPerAcre} (${kb.spacing}), ସନ୍ଦର୍ଭ ଦର କ୍ୱିଣ୍ଟାଲ୍ ପିଛା ${rateText}। ଆପଣ ସାର, ରୋଗ-ପୋକ, ପାଣିପାଗ କିମ୍ବା କ୍ରୟ ସ୍ଲଟ୍ ବିଷୟରେ ପଚାରିପାରିବେ କିମ୍ବା ମାଇକ୍ ଦବାଇ କହିପାରିବେ।`
    })
  };
}

module.exports = { generateAccurateSaathiReply };
