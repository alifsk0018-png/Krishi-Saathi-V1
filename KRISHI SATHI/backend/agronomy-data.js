'use strict';

/**
 * Curated agricultural reference data for Krishi Saathi.
 * - MSP values reflect Government of India notified Minimum Support Prices (INR/quintal) where applicable;
 *   horticulture crops without notified MSP carry clearly marked market reference benchmarks.
 * - Market locations correspond to West Bengal regulated e-NAM / Krishak Bazar yards.
 */

const CROPS = [
  {
    id: 'rice',
    msp: 2369,
    priceType: 'msp',
    baseMarketPrice: 2410,
    season: 'Kharif / Boro',
    moistureLimit: '17% max moisture',
    names: {
      en: 'Paddy (Rice)',
      hi: 'धान (चावल)',
      bn: 'ধান (চাল)',
      mr: 'भात (तांदूळ)',
      as: 'ধান (চাউল)',
      od: 'ଧାନ (ଚାଉଳ)'
    }
  },
  {
    id: 'wheat',
    msp: 2425,
    priceType: 'msp',
    baseMarketPrice: 2490,
    season: 'Rabi',
    moistureLimit: '12% max moisture',
    names: {
      en: 'Wheat',
      hi: 'गेहूं',
      bn: 'গম',
      mr: 'गहू',
      as: 'ঘেঁহু',
      od: 'ଗହମ'
    }
  },
  {
    id: 'jute',
    msp: 5650,
    priceType: 'msp',
    baseMarketPrice: 5720,
    season: 'Kharif (TD-3 equiv.)',
    moistureLimit: 'Dry, clean retted fibre',
    names: {
      en: 'Raw Jute',
      hi: 'कच्चा जूट',
      bn: 'কাঁচা পাট',
      mr: 'ताग',
      as: 'পাট',
      od: 'ଝୋଟ'
    }
  },
  {
    id: 'maize',
    msp: 2225,
    priceType: 'msp',
    baseMarketPrice: 2260,
    season: 'Kharif / Rabi',
    moistureLimit: '14% max moisture',
    names: {
      en: 'Maize',
      hi: 'मक्का',
      bn: 'ভুট্টা',
      mr: 'मका',
      as: 'মাকৈ',
      od: 'ମକା'
    }
  },
  {
    id: 'mustard',
    msp: 5950,
    priceType: 'msp',
    baseMarketPrice: 6040,
    season: 'Rabi',
    moistureLimit: '8% max moisture',
    names: {
      en: 'Mustard',
      hi: 'सरसों',
      bn: 'সরিষা',
      mr: 'मोहरी',
      as: 'সৰিয়হ',
      od: 'ସୋରିଷ'
    }
  },
  {
    id: 'pulses',
    msp: 6700,
    priceType: 'msp',
    baseMarketPrice: 6820,
    season: 'Rabi (Masoor/Lentil)',
    moistureLimit: '12% max moisture',
    names: {
      en: 'Lentil (Masoor)',
      hi: 'मसूर दाल',
      bn: 'মসুর ডাল',
      mr: 'मसूर डाळ',
      as: 'মচুৰ দাইল',
      od: 'ମସୁର ଡାଲି'
    }
  },
  {
    id: 'potato',
    msp: null,
    priceType: 'market_ref',
    baseMarketPrice: 1680,
    season: 'Rabi',
    moistureLimit: 'Cured skin, soil-free tubers',
    names: {
      en: 'Potato',
      hi: 'आलू',
      bn: 'আলু',
      mr: 'बटाटा',
      as: 'আলু',
      od: 'ଆଳୁ'
    }
  },
  {
    id: 'onion',
    msp: null,
    priceType: 'market_ref',
    baseMarketPrice: 2150,
    season: 'Rabi / Late Kharif',
    moistureLimit: 'Well-cured dry neck bulbs',
    names: {
      en: 'Onion',
      hi: 'प्याज़',
      bn: 'পেঁয়াজ',
      mr: 'कांदा',
      as: 'পিঁয়াজ',
      od: 'ପିଆଜ'
    }
  },
  {
    id: 'tomato',
    msp: null,
    priceType: 'market_ref',
    baseMarketPrice: 1850,
    season: 'Seasonal Horticulture',
    moistureLimit: 'Firm, unbruised crates',
    names: {
      en: 'Tomato',
      hi: 'टमाटर',
      bn: 'টমেটো',
      mr: 'टोमॅटो',
      as: 'বিলাহী',
      od: 'ଟମାଟୋ'
    }
  },
  {
    id: 'groundnut',
    msp: 6783,
    priceType: 'msp',
    baseMarketPrice: 6850,
    season: 'Kharif / Summer',
    moistureLimit: '8% max pod moisture',
    names: {
      en: 'Groundnut',
      hi: 'मूंगफली',
      bn: 'চিনাবাদাম',
      mr: 'भुईमूग',
      as: 'বাদাম',
      od: 'ଚିନାବାଦାମ'
    }
  }
];

const DISTRICTS = [
  { id: 'nadia', name: 'Nadia, West Bengal', lat: 23.471, lon: 88.556 },
  { id: 'purba_bardhaman', name: 'Purba Bardhaman, West Bengal', lat: 23.232, lon: 87.861 },
  { id: 'hooghly', name: 'Hooghly, West Bengal', lat: 22.896, lon: 88.246 },
  { id: 'murshidabad', name: 'Murshidabad, West Bengal', lat: 24.175, lon: 88.280 },
  { id: 'north_24_parganas', name: 'North 24 Parganas, West Bengal', lat: 22.724, lon: 88.480 },
  { id: 'bankura', name: 'Bankura, West Bengal', lat: 23.232, lon: 87.078 },
  { id: 'malda', name: 'Malda, West Bengal', lat: 25.011, lon: 88.141 },
  { id: 'jalpaiguri', name: 'Jalpaiguri, West Bengal', lat: 26.545, lon: 88.720 }
];

const PROCUREMENT_CENTRES = [
  {
    id: 'cpc-bathuadahari',
    name: 'Bathuadahari Krishak Bazar CPC',
    district: 'Nadia',
    lat: 23.601,
    lon: 88.366,
    hours: '08:00 AM – 04:30 PM',
    dailySlotCapacity: 60,
    acceptedCrops: ['rice', 'wheat', 'jute', 'mustard', 'pulses'],
    slots: ['08:00 AM – 10:30 AM', '10:30 AM – 01:00 PM', '02:00 PM – 04:30 PM']
  },
  {
    id: 'cpc-kalna',
    name: 'Kalna Regulated Market Yard CPC',
    district: 'Purba Bardhaman',
    lat: 23.219,
    lon: 88.362,
    hours: '08:00 AM – 05:00 PM',
    dailySlotCapacity: 75,
    acceptedCrops: ['rice', 'wheat', 'potato', 'mustard', 'jute'],
    slots: ['08:00 AM – 10:30 AM', '10:30 AM – 01:00 PM', '02:00 PM – 04:30 PM']
  },
  {
    id: 'cpc-sheoraphuli',
    name: 'Sheoraphuli Principal Market CPC',
    district: 'Hooghly',
    lat: 22.772,
    lon: 88.348,
    hours: '08:30 AM – 04:30 PM',
    dailySlotCapacity: 60,
    acceptedCrops: ['rice', 'jute', 'potato', 'onion', 'wheat'],
    slots: ['08:30 AM – 11:00 AM', '11:00 AM – 01:30 PM', '02:00 PM – 04:30 PM']
  },
  {
    id: 'cpc-jiyaganj',
    name: 'Jiyaganj Krishak Bazar CPC',
    district: 'Murshidabad',
    lat: 24.235,
    lon: 88.270,
    hours: '08:00 AM – 04:30 PM',
    dailySlotCapacity: 55,
    acceptedCrops: ['rice', 'wheat', 'jute', 'mustard', 'pulses', 'maize'],
    slots: ['08:00 AM – 10:30 AM', '10:30 AM – 01:00 PM', '02:00 PM – 04:30 PM']
  },
  {
    id: 'cpc-bagda',
    name: 'Bagda Krishak Bazar CPC',
    district: 'North 24 Parganas',
    lat: 22.906,
    lon: 88.758,
    hours: '08:00 AM – 04:30 PM',
    dailySlotCapacity: 50,
    acceptedCrops: ['rice', 'jute', 'mustard', 'pulses', 'groundnut'],
    slots: ['08:00 AM – 10:30 AM', '10:30 AM – 01:00 PM', '02:00 PM – 04:30 PM']
  },
  {
    id: 'cpc-simlapal',
    name: 'Simlapal Sub Market Yard CPC',
    district: 'Bankura',
    lat: 23.009,
    lon: 87.081,
    hours: '08:30 AM – 04:30 PM',
    dailySlotCapacity: 50,
    acceptedCrops: ['rice', 'wheat', 'mustard', 'maize', 'groundnut'],
    slots: ['08:30 AM – 11:00 AM', '11:00 AM – 01:30 PM', '02:00 PM – 04:30 PM']
  }
];

const WB_MARKETS = [
  { id: 'm-bathuadahari', name: 'Bathuadahari Principal Market Yard', district: 'Nadia', lat: 23.601, lon: 88.366, type: 'e-NAM', offsetFactor: 1.02 },
  { id: 'm-nakashipara', name: 'Nakashipara Krishak Bazar', district: 'Nadia', lat: 23.493, lon: 88.557, type: 'e-NAM', offsetFactor: 1.00 },
  { id: 'm-karimpur', name: 'Karimpur Sub Market Yard', district: 'Nadia', lat: 23.975, lon: 88.618, type: 'e-NAM', offsetFactor: 0.985 },
  { id: 'm-kalna', name: 'Kalna Sub Market Yard', district: 'Purba Bardhaman', lat: 23.219, lon: 88.362, type: 'e-NAM', offsetFactor: 1.03 },
  { id: 'm-sheoraphuli', name: 'Sheoraphuli Market Yard', district: 'Hooghly', lat: 22.772, lon: 88.348, type: 'e-NAM', offsetFactor: 1.04 },
  { id: 'm-bagda', name: 'Bagda Krishak Bazar', district: 'North 24 Parganas', lat: 22.906, lon: 88.758, type: 'e-NAM', offsetFactor: 0.99 },
  { id: 'm-bishnupur2', name: 'Bishnupur II Krishak Bazar', district: 'South 24 Parganas', lat: 22.407, lon: 88.293, type: 'e-NAM', offsetFactor: 1.01 },
  { id: 'm-jiyaganj', name: 'Jiyaganj Krishak Bazar', district: 'Murshidabad', lat: 24.235, lon: 88.270, type: 'e-NAM', offsetFactor: 0.995 },
  { id: 'm-panskura', name: 'Panskura I Krishak Bazar', district: 'Purba Medinipur', lat: 22.418, lon: 87.697, type: 'e-NAM', offsetFactor: 1.015 },
  { id: 'm-simlapal', name: 'Simlapal Sub Market Yard', district: 'Bankura', lat: 23.009, lon: 87.081, type: 'e-NAM', offsetFactor: 0.98 },
  { id: 'm-samsi', name: 'Samsi Sub Market Yard', district: 'Malda', lat: 25.332, lon: 87.923, type: 'e-NAM', offsetFactor: 0.99 },
  { id: 'm-siliguri', name: 'Siliguri Regulated Market', district: 'Darjeeling', lat: 26.727, lon: 88.395, type: 'e-NAM', offsetFactor: 1.035 }
];

const CROP_CHECKLISTS = {
  rice: {
    stage: 'Vegetative to Panicle Initiation',
    tasks: [
      { id: 'rice-1', title: 'Maintain 2–3 cm shallow water level; drain excess before heavy rain', timing: 'Today', reason: 'Shallow water supports tillering while avoiding root rot and lodging.' },
      { id: 'rice-2', title: 'Inspect lower stems and leaves for stem borer dead-hearts or brown planthopper', timing: 'Today', reason: 'Early field scouting catches pest build-up before panicle emergence.' },
      { id: 'rice-3', title: 'Clear bund weeds and check field drainage channels', timing: 'Within 2 days', reason: 'Clean bunds remove alternate pest hosts and prevent waterlogging.' },
      { id: 'rice-4', title: 'Split top-dressing of nitrogen only when leaves are dry and no heavy rain is forecast', timing: 'This week', reason: 'Applying urea before heavy rain washes nutrients out of the field.' },
      { id: 'rice-5', title: 'Check grain moisture (below 17%) and winnow chaff before procurement delivery', timing: 'Pre-harvest / sale', reason: 'Clean, dry paddy avoids moisture deductions or rejection at procurement centres.' }
    ]
  },
  onion: {
    stage: 'Bulb Formation & Sizing Stage',
    tasks: [
      { id: 'onion-1', title: 'Give light, even irrigation and avoid standing water in beds', timing: 'Today', reason: 'Steady moisture prevents bulb splitting while standing water causes fungal basal rot.' },
      { id: 'onion-2', title: 'Check inner leaf axils for thrips (silvery streaks on leaves)', timing: 'Today', reason: 'Thrips feeding reduces bulb weight and opens entry points for purple blotch.' },
      { id: 'onion-3', title: 'Keep drainage furrows clear ahead of forecast showers', timing: 'Tomorrow', reason: 'Fast run-off protects developing bulbs from rot.' },
      { id: 'onion-4', title: 'Favour potash nutrition if leaves look pale; stop heavy nitrogen', timing: 'Within 3 days', reason: 'Excess nitrogen at bulb stage produces thick necks and poor storage life.' },
      { id: 'onion-5', title: 'Cure harvested bulbs in shaded, ventilated racks before mandi transport', timing: 'Pre-sale', reason: 'Proper neck curing improves shelf life and fetches better mandi grades.' }
    ]
  },
  wheat: {
    stage: 'Crown Root Initiation to Tillering',
    tasks: [
      { id: 'wheat-1', title: 'Check soil moisture at root zone before scheduling irrigation', timing: 'Today', reason: 'Timely light irrigation at crown root and jointing stages protects yield.' },
      { id: 'wheat-2', title: 'Scout shaded patches for yellow/brown rust pustules on leaves', timing: 'Today', reason: 'Spotting early rust patches allows targeted control before field-wide spread.' },
      { id: 'wheat-3', title: 'Manage broadleaf and grassy weeds before canopy closure', timing: 'Within 3 days', reason: 'Early weed removal saves soil moisture and applied fertiliser.' },
      { id: 'wheat-4', title: 'Avoid irrigation on windy afternoons once ears emerge', timing: 'Ongoing', reason: 'Irrigating in strong wind causes crop lodging.' },
      { id: 'wheat-5', title: 'Sun-dry threshed grain to 12% moisture or below before bagging', timing: 'Pre-sale', reason: 'Meets Fair Average Quality (FAQ) standards at procurement yards.' }
    ]
  },
  potato: {
    stage: 'Tuber Bulking Stage',
    tasks: [
      { id: 'potato-1', title: 'Check ridges for exposed greening tubers and earth up soil gently', timing: 'Today', reason: 'Soil cover prevents tuber greening and potato tuber moth damage.' },
      { id: 'potato-2', title: 'Inspect lower canopy in morning hours for dark water-soaked late blight spots', timing: 'Today', reason: 'Cool, humid mornings favour rapid late blight spread.' },
      { id: 'potato-3', title: 'Irrigate only to half-ridge height; never submerge ridges', timing: 'Within 2 days', reason: 'Over-watering suffocates roots and promotes bacterial wilt and rot.' },
      { id: 'potato-4', title: 'Stop irrigation 10–12 days before harvest for skin curing', timing: 'Pre-harvest', reason: 'Firm tuber skin prevents bruising during grading and cold-storage transport.' }
    ]
  },
  jute: {
    stage: ' Stem Elongation & Fibre Growth',
    tasks: [
      { id: 'jute-1', title: 'Thin overcrowded seedlings to 10–12 cm spacing and hand-weed', timing: 'Today', reason: 'Uniform spacing produces straight, unbranched stems with finer fibre.' },
      { id: 'jute-2', title: 'Scout top shoots for Bihar hairy caterpillar egg masses and semilooper', timing: 'Today', reason: 'Hand-picking early egg clusters prevents defoliation without heavy sprays.' },
      { id: 'jute-3', title: 'Drain stagnant rainwater promptly from low-lying plots', timing: 'Tomorrow', reason: 'Standing water triggers stem rot and root rot in young jute.' },
      { id: 'jute-4', title: 'Use clean, slow-moving water for retting — avoid muddy bank soil', timing: 'Harvest & retting', reason: 'Clean retting improves golden lustre and TD grade price.' }
    ]
  }
};

function getChecklistForCrop(cropId) {
  if (CROP_CHECKLISTS[cropId]) return CROP_CHECKLISTS[cropId];
  const crop = CROPS.find((c) => c.id === cropId) || CROPS[0];
  return {
    stage: `${crop.names.en} · Active Field Care`,
    tasks: [
      { id: `${crop.id}-1`, title: 'Check root-zone soil moisture before irrigating', timing: 'Today', reason: 'Matching water to soil need prevents both drought stress and root rot.' },
      { id: `${crop.id}-2`, title: 'Inspect undersides of leaves and growing tips for insects or spots', timing: 'Today', reason: 'Early field scouting avoids unnecessary blanket pesticide sprays.' },
      { id: `${crop.id}-3`, title: 'Keep field bunds and drainage channels clear of weeds', timing: 'Within 3 days', reason: 'Reduces pest shelter and protects plots during sudden rain.' },
      { id: `${crop.id}-4`, title: `Clean, grade, and check quality (${crop.moistureLimit}) before market delivery`, timing: 'Pre-sale', reason: 'Well-graded produce avoids deductions at procurement and mandi yards.' }
    ]
  };
}

const SYMPTOM_GUIDE = {
  brown_spots: {
    label: 'Brown or dark spots on leaves',
    issue: 'Leaf Spot / Blight Pattern (Preliminary Field Check)',
    why: 'Oval or irregular brown lesions on leaves commonly point to fungal or bacterial leaf-spot stress, especially after humid weather or dew.',
    dos: [
      'Inspect 8–10 plants across the plot to see whether spots are confined to old leaves or spreading to new growth.',
      'Remove heavily infected fallen leaves from the bed where practical and keep drainage channels open.',
      'Irrigate at the base of plants in the morning rather than wetting foliage in the evening.',
      'Take a fresh leaf sample or clear daylight photo to your block agriculture officer / KVK (or call 1800-180-1551) to confirm the exact fungicide and label dose.'
    ],
    donts: [
      'Do not mix two or more fungicides/insecticides together without an approved recommendation.',
      'Do not apply extra urea/nitrogen while active leaf blight lesions are spreading.'
    ]
  },
  yellowing: {
    label: 'Yellowing or pale leaves',
    issue: 'Nutrient Deficiency or Root-Zone Moisture Stress',
    why: 'Yellowing can come from waterlogged roots, nitrogen/zinc/iron deficiency, or soil pH stress rather than an infectious pest.',
    dos: [
      'Check whether older lower leaves (often nitrogen/potash) or young top leaves (often micronutrients/sulphur/iron) turned yellow first.',
      'Dig 10 cm near the root zone to check if soil is overly soggy or crusted dry.',
      'Follow soil-health-card or KVK dose recommendations before top-dressing fertiliser.'
    ],
    donts: [
      'Do not spray insecticide or fungicide solely because leaves turned yellow.',
      'Do not broadcast heavy urea on waterlogged soil.'
    ]
  },
  leaf_curl: {
    label: 'Curling, puckering, or twisted leaves',
    issue: 'Sucking Pest / Leaf-Curl Stress Pattern',
    why: 'Upward or downward leaf curling is frequently linked to sap-sucking insects (whitefly, thrips, aphids, mites) or viral leaf-curl transmitted by them.',
    dos: [
      'Turn leaves over gently in early morning light to check for tiny whiteflies, aphids, or thrips.',
      'Uproot and safely dispose of severely stunted viral-looking plants early if advised locally so vectors do not spread it.',
      'Use yellow/blue sticky traps for monitoring and consult KVK for targeted IPM control.'
    ],
    donts: [
      'Do not spray fungicides expecting them to cure leaf-curl virus.',
      'Do not use repeated pyrethroid sprays that cause whitefly resurgence.'
    ]
  },
  white_powder: {
    label: 'White powdery coating on leaves/stems',
    issue: 'Powdery Mildew Pattern (Preliminary Field Check)',
    why: 'A dry white talcum-like coating on leaf surfaces typically indicates powdery mildew favoured by warm days and cool, humid nights.',
    dos: [
      'Avoid overcrowding and improve airflow by removing weeds around the crop canopy.',
      'Check stems, buds, and undersides of leaves to judge severity across the plot.',
      'Confirm a crop-approved sulphur or systemic fungicide and waiting period with your local agriculture officer.'
    ],
    donts: [
      'Do not spray during hot midday sun (can scorch leaves).',
      'Do not wet foliage late in the evening.'
    ]
  },
  holes_chewing: {
    label: 'Holes, chewed edges, or bore damage',
    issue: 'Caterpillar / Beetle Feeding Damage',
    why: 'Ragged leaf edges, shot-holes, or frass (droppings) in whorls indicate chewing larvae or beetles.',
    dos: [
      'Check plant whorls, undersides of leaves, and soil base at dusk or early morning to spot live larvae.',
      'Hand-remove visible egg masses or clustered caterpillars on small plots.',
      'Use pheromone traps / neem-based IPM first and spray chemical control only if damage crosses local economic threshold levels.'
    ],
    donts: [
      'Do not spray broad-spectrum insecticides when pollinator bees are active in flowering crops.',
      'Do not spray if only old holes remain and no live pests or fresh feeding are present.'
    ]
  },
  wilting: {
    label: 'Sudden drooping or wilting of plants',
    issue: 'Vascular Wilt or Root / Collar Rot Pattern',
    why: 'Plants that droop despite moist soil often suffer from root rot, collar rot, stem borer, or bacterial/fungal wilt.',
    dos: [
      'Compare soil moisture around wilted vs healthy plants first.',
      'Inspect the collar region at soil level for brown lesions, fungal threads, or bore holes.',
      'Avoid letting irrigation water flow directly from an affected patch into healthy beds; consult KVK with an uprooted sample.'
    ],
    donts: [
      'Do not flood-irrigate a wilted patch assuming it needs more water.',
      'Do not leave uprooted diseased plants rotting in the irrigation channel.'
    ]
  }
};

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

module.exports = {
  CROPS,
  DISTRICTS,
  PROCUREMENT_CENTRES,
  WB_MARKETS,
  SYMPTOM_GUIDE,
  getChecklistForCrop,
  haversineKm
};
