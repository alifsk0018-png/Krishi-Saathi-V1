'use strict';

const { CROPS, PROCUREMENT_CENTRES, SYMPTOM_GUIDE } = require('./agronomy-data');

const VALID_LANGS = new Set(['en', 'hi', 'bn', 'mr', 'as', 'od']);
const VALID_CROPS = new Set(CROPS.map((c) => c.id));
const VALID_CENTRES = new Map(PROCUREMENT_CENTRES.map((c) => [c.id, c]));
const VALID_SYMPTOMS = new Set(Object.keys(SYMPTOM_GUIDE));

function cleanText(val, maxLen = 200) {
  if (val === undefined || val === null) return '';
  return String(val).replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function isValidIndianMobile(mobile) {
  const digits = String(mobile || '').replace(/[\s\-+]/g, '').replace(/^91(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function isValidEmail(email) {
  const clean = cleanText(email, 160);
  if (!clean) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean) ? clean.toLowerCase() : null;
}

function todayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function validateProfilePayload(body) {
  const errors = {};
  const name = cleanText(body?.name, 80);
  const mobile = isValidIndianMobile(body?.mobile);
  const village = cleanText(body?.village, 120);
  const landRaw = Number(body?.landAcres);
  const crop = cleanText(body?.crop, 40) || 'rice';
  const language = VALID_LANGS.has(body?.language) ? body.language : 'en';

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!mobile) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  if (village.length < 2) {
    errors.village = 'Please enter your village and district.';
  }
  if (!Number.isFinite(landRaw) || landRaw < 0.1 || landRaw > 1000) {
    errors.landAcres = 'Please enter your farm area between 0.1 and 1,000 acres.';
  }
  if (!VALID_CROPS.has(crop)) {
    errors.crop = 'Please choose a valid primary crop from the list.';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      mobile,
      village,
      landAcres: Number.isFinite(landRaw) ? Math.round(landRaw * 100) / 100 : null,
      crop,
      language
    }
  };
}

function validateBookingPayload(body) {
  const errors = {};
  const farmerName = cleanText(body?.farmerName, 80);
  const mobile = isValidIndianMobile(body?.mobile);
  const centreId = cleanText(body?.centreId, 60);
  const centre = VALID_CENTRES.get(centreId);
  const crop = cleanText(body?.crop, 40);
  const visitDate = cleanText(body?.visitDate, 12);
  const slotTime = cleanText(body?.slotTime, 40);
  const qtyRaw = Number(body?.quantityQuintals);

  if (farmerName.length < 2) {
    errors.farmerName = 'Please enter the farmer’s name.';
  }
  if (!mobile) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }
  if (!centre) {
    errors.centreId = 'Please select a procurement centre.';
  }
  if (!VALID_CROPS.has(crop)) {
    errors.crop = 'Please select the crop you are bringing.';
  }
  const minDate = todayIsoDate();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDate) || visitDate < minDate) {
    errors.visitDate = 'Please choose today or an upcoming date for your visit.';
  }
  if (!slotTime || (centre && !centre.slots.includes(slotTime))) {
    errors.slotTime = 'Please select an available time slot.';
  }
  if (!Number.isFinite(qtyRaw) || qtyRaw < 0.5 || qtyRaw > 500) {
    errors.quantityQuintals = 'Please enter a quantity between 0.5 and 500 quintals.';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: {
      farmerName,
      mobile,
      centreId,
      centreName: centre ? centre.name : '',
      crop,
      visitDate,
      slotTime,
      quantityQuintals: Number.isFinite(qtyRaw) ? Math.round(qtyRaw * 10) / 10 : 0
    }
  };
}

function validateHisabPayload(body) {
  const errors = {};
  const entryType = body?.entryType === 'sale' ? 'sale' : body?.entryType === 'expense' ? 'expense' : '';
  const item = cleanText(body?.item, 100);
  const category = cleanText(body?.category, 50) || (entryType === 'sale' ? 'Crop sale' : 'Inputs');
  const amountRaw = Number(body?.amount);
  const entryDate = cleanText(body?.entryDate, 12) || todayIsoDate();
  const notes = cleanText(body?.notes, 200);

  if (!entryType) {
    errors.entryType = 'Please choose Expense or Crop Sale.';
  }
  if (item.length < 2) {
    errors.item = 'Please enter a short description (for example: Paddy seed or Mandi sale).';
  }
  if (!Number.isFinite(amountRaw) || amountRaw <= 0 || amountRaw > 10000000) {
    errors.amount = 'Please enter a valid amount greater than ₹0.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entryDate)) {
    errors.entryDate = 'Please select a valid date.';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: {
      entryType,
      item,
      category,
      amount: Math.round(amountRaw * 100) / 100,
      entryDate,
      notes
    }
  };
}

function validateSupportPayload(body) {
  const errors = {};
  const name = cleanText(body?.name, 80);
  const mobile = isValidIndianMobile(body?.mobile);
  const emailRaw = cleanText(body?.email, 160);
  const email = emailRaw ? isValidEmail(emailRaw) : '';
  const tokenRef = cleanText(body?.tokenRef, 30);
  const topic = cleanText(body?.topic, 60) || 'General enquiry';
  const message = cleanText(body?.message, 600);

  if (name.length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!mobile) {
    errors.mobile = 'Please enter a valid 10-digit mobile number so we can call you back.';
  }
  if (emailRaw && !email) {
    errors.email = 'Please enter a valid email address (for example: name@example.com) or leave it blank.';
  }
  if (message.length < 10) {
    errors.message = 'Please write a short note (at least 10 characters) describing how we can help.';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      mobile,
      email: email || '',
      tokenRef,
      topic,
      message
    }
  };
}

function validateCropCheckPayload(body) {
  const errors = {};
  const crop = cleanText(body?.crop, 40);
  const symptom = cleanText(body?.symptom, 40);
  const notes = cleanText(body?.notes, 300);
  const hasPhoto = Boolean(body?.hasPhoto);

  if (!VALID_CROPS.has(crop)) {
    errors.crop = 'Please choose your crop.';
  }
  if (!VALID_SYMPTOMS.has(symptom)) {
    errors.symptom = 'Please select the symptom that best matches what you see on the plant.';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: {
      crop,
      symptom,
      notes,
      hasPhoto
    }
  };
}

/**
 * Rejects PINs that are trivially guessable: one repeated digit (1111)
 * or a straight ascending/descending run (1234, 4321, 123456).
 */
function isWeakPin(pin) {
  if (/^(\d)\1+$/.test(pin)) return true;
  const digits = pin.split('').map(Number);
  const ascending = digits.every((d, i) => i === 0 || d === digits[i - 1] + 1);
  const descending = digits.every((d, i) => i === 0 || d === digits[i - 1] - 1);
  return ascending || descending;
}

function validateRegisterPayload(body) {
  const errors = {};
  const name = cleanText(body?.name, 80);
  const mobile = isValidIndianMobile(body?.mobile);
  const pin = String(body?.pin ?? '');
  const confirmPin = body?.confirmPin === undefined ? pin : String(body.confirmPin);
  const language = VALID_LANGS.has(body?.language) ? body.language : 'en';

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 letters).';
  }
  if (!mobile) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  if (!/^\d{4,6}$/.test(pin) || isWeakPin(pin)) {
    errors.pin = 'Use 4–6 digits and avoid easy PINs like 1234 or 1111.';
  } else if (confirmPin !== pin) {
    errors.confirmPin = 'Both PINs must match.';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: { name, mobile, pin, language }
  };
}

function validateLoginPayload(body) {
  const errors = {};
  const mobile = isValidIndianMobile(body?.mobile);
  const pin = String(body?.pin ?? '');

  if (!mobile) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  if (!/^\d{4,6}$/.test(pin)) {
    errors.pin = 'Please enter your 4–6 digit PIN.';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: { mobile, pin }
  };
}

module.exports = {
  VALID_LANGS,
  isWeakPin,
  validateRegisterPayload,
  validateLoginPayload,
  VALID_CROPS,
  VALID_SYMPTOMS,
  cleanText,
  isValidIndianMobile,
  todayIsoDate,
  validateProfilePayload,
  validateBookingPayload,
  validateHisabPayload,
  validateSupportPayload,
  validateCropCheckPayload
};
