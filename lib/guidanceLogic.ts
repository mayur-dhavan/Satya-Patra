import type { UiDictionary, UiLanguage } from './i18n.ts';
import { pickLocalizedField } from './pdfReport.ts';
import type { XrayDocumentType, XrayResult } from './xraySchema.ts';

export type VerdictLevel = 'high' | 'medium' | 'low';

export interface RiskVerdict {
  level: VerdictLevel;
  signalCount: number;
  redFlagCount: number;
}

export interface OfficialPortalLink {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  isPhone: boolean;
}

const SIGNAL_KEYS = [
  'mentions_digital_arrest_or_video_arrest',
  'demands_payment_to_upi_or_personal_account',
  'personal_mobile_or_free_email_contact',
  'asks_to_install_app_or_share_screen',
  'threatens_immediate_arrest_or_disconnection',
  'asks_for_secrecy',
] as const;

export function computeRiskVerdict(result: XrayResult): RiskVerdict {
  const safeResult = result && typeof result === 'object' ? result : ({} as Partial<XrayResult>);
  const signalCount = SIGNAL_KEYS.reduce(
    (acc, key) => acc + (safeResult.signals?.[key] ? 1 : 0),
    0,
  );
  const redFlagCount = Array.isArray(safeResult.red_flags) ? safeResult.red_flags.length : 0;

  let level: VerdictLevel = 'low';
  if (signalCount >= 2 || redFlagCount >= 3) {
    level = 'high';
  } else if (signalCount === 1 || redFlagCount >= 1) {
    level = 'medium';
  }

  return { level, signalCount, redFlagCount };
}

interface LocalizedPortalEntry {
  id: string;
  title: Record<UiLanguage, string>;
  subtitle: Record<UiLanguage, string>;
  url: string;
  isPhone: boolean;
}

const PORTALS: Record<string, LocalizedPortalEntry> = {
  helpline_1930: {
    id: 'helpline_1930',
    title: {
      en: 'Call 1930 (Cyber Crime Helpline)',
      hi: '1930 पर कॉल करें (साइबर क्राइम हेल्पलाइन)',
      mr: '1930 वर कॉल करा (सायबर क्राईम हेल्पलाइन)',
    },
    subtitle: {
      en: '24x7 national helpline to check or report cyber fraud',
      hi: 'धोखाधड़ी की शिकायत या मदद के लिए 24 घंटे सरकारी नंबर',
      mr: 'फसवणुकीची तक्रार किंवा मदतीसाठी २४ तास सरकारी नंबर',
    },
    url: 'tel:1930',
    isPhone: true,
  },
  cybercrime_portal: {
    id: 'cybercrime_portal',
    title: {
      en: 'cybercrime.gov.in',
      hi: 'सरकारी साइबर क्राइम पोर्टल (cybercrime.gov.in)',
      mr: 'सरकारी सायबर क्राईम पोर्टल (cybercrime.gov.in)',
    },
    subtitle: {
      en: 'Official Ministry of Home Affairs cyber portal',
      hi: 'भारत सरकार की असली वेबसाइट',
      mr: 'भारत सरकारची अधिकृत वेबसाइट',
    },
    url: 'https://cybercrime.gov.in/',
    isPhone: false,
  },
  chakshu: {
    id: 'chakshu',
    title: {
      en: 'Report on Chakshu (Sanchar Saathi)',
      hi: 'चक्षु पोर्टल पर शिकायत करें (Sanchar Saathi)',
      mr: 'चक्षु पोर्टलवर तक्रार करा (Sanchar Saathi)',
    },
    subtitle: {
      en: 'Report fake calls, WhatsApp threats, or scam SMS',
      hi: 'फर्जी कॉल, व्हाट्सएप धमकी या नकली मैसेज की रिपोर्ट करें',
      mr: 'बनावट कॉल, व्हॉट्सॲप धमकी किंवा खोट्या मेसेजची तक्रार करा',
    },
    url: 'https://sancharsaathi.gov.in/sfc/',
    isPhone: false,
  },
  ecourts: {
    id: 'ecourts',
    title: {
      en: 'Verify on eCourts India',
      hi: 'eCourts पर केस नंबर जांचें',
      mr: 'eCourts वर केस नंबर तपासा',
    },
    subtitle: {
      en: 'Check CNR or court case status directly',
      hi: 'अदालत का CNR या केस नंबर असली है या नहीं जांचें',
      mr: 'कोर्टाचा CNR किंवा केस नंबर खरा आहे का ते तपासा',
    },
    url: 'https://services.ecourts.gov.in/ecourtindia_v6/',
    isPhone: false,
  },
  parivahan: {
    id: 'parivahan',
    title: {
      en: 'Parivahan e-Challan Portal',
      hi: 'परिवहन ई-चालान वेबसाइट (echallan.parivahan.gov.in)',
      mr: 'परिवहन ई-चलन वेबसाइट (echallan.parivahan.gov.in)',
    },
    subtitle: {
      en: 'Verify traffic challan status by vehicle or challan number',
      hi: 'गाड़ी या चालान नंबर डालकर असली चालान जांचें',
      mr: 'गाडी किंवा चलन नंबर टाकून खरे चलन तपासा',
    },
    url: 'https://echallan.parivahan.gov.in/index/accused-challan',
    isPhone: false,
  },
  itd_din: {
    id: 'itd_din',
    title: {
      en: 'Income Tax DIN Verification',
      hi: 'इनकम टैक्स DIN नंबर जांचें',
      mr: 'इन्कम टॅक्स DIN नंबर तपासा',
    },
    subtitle: {
      en: 'Authenticate any Income Tax notice using its DIN',
      hi: 'असली इनकम टैक्स नोटिस की पहचान DIN नंबर से करें',
      mr: 'खऱ्या इन्कम टॅक्स नोटीसची ओळख DIN नंबरवरून करा',
    },
    url: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/authenticate-notice-issued-by-itd',
    isPhone: false,
  },
  power_1912: {
    id: 'power_1912',
    title: {
      en: 'Call 1912 (Electricity Helpline)',
      hi: '1912 पर कॉल करें (बिजली विभाग हेल्पलाइन)',
      mr: '1912 वर कॉल करा (वीज विभाग हेल्पलाइन)',
    },
    subtitle: {
      en: 'National toll-free electricity complaint & verification helpline',
      hi: 'बिजली बिल या लाइन कटने की बात की पुष्टि के लिए सरकारी नंबर',
      mr: 'वीज बिल किंवा वीज बंद करण्याच्या मेसेजची खात्री करण्यासाठी नंबर',
    },
    url: 'tel:1912',
    isPhone: true,
  },
  rbi_sachet: {
    id: 'rbi_sachet',
    title: {
      en: 'RBI Sachet & Bank Official App',
      hi: 'RBI सचेत पोर्टल (sachet.rbi.org.in)',
      mr: 'RBI सचेत पोर्टल (sachet.rbi.org.in)',
    },
    subtitle: {
      en: 'Never click SMS links — use your bank branch or official app',
      hi: 'मैसेज के लिंक पर क्लिक न करें — सीधे बैंक या आधिकारिक ऐप से पूछें',
      mr: 'मेसेजमधील लिंकवर क्लिक करू नका — थेट बँक किंवा अधिकृत अ‍ॅपवरून खात्री करा',
    },
    url: 'https://sachet.rbi.org.in/',
    isPhone: false,
  },
};

export function getOfficialPortals(
  result: XrayResult,
  uiLang: UiLanguage,
): OfficialPortalLink[] {
  const keys: string[] = [];
  const doc = result.document_type;
  const idKinds = new Set((result.identifiers || []).map((i) => i.kind));
  const verdict = computeRiskVerdict(result);

  if (doc === 'court_summons_or_notice' || idKinds.has('cnr') || idKinds.has('case_number')) {
    keys.push('ecourts');
  }
  if (doc === 'traffic_challan' || idKinds.has('challan_number')) {
    keys.push('parivahan');
  }
  if (doc === 'income_tax_notice' || idKinds.has('din')) {
    keys.push('itd_din');
  }
  if (doc === 'electricity_bill_or_disconnection' || idKinds.has('consumer_number')) {
    keys.push('power_1912');
  }
  if (doc === 'bank_or_kyc_message') {
    keys.push('rbi_sachet');
  }

  if (
    verdict.level === 'high' ||
    doc === 'police_or_agency_notice' ||
    doc === 'courier_or_customs' ||
    keys.length === 0
  ) {
    keys.push('helpline_1930', 'cybercrime_portal', 'chakshu');
  } else {
    keys.push('helpline_1930', 'chakshu');
  }

  const seen = new Set<string>();
  const out: OfficialPortalLink[] = [];
  for (const key of keys) {
    if (seen.has(key)) continue;
    seen.add(key);
    const entry = PORTALS[key];
    if (entry) {
      out.push({
        id: entry.id,
        title: entry.title[uiLang],
        subtitle: entry.subtitle[uiLang],
        url: entry.url,
        isPhone: entry.isPhone,
      });
    }
  }
  return out;
}

const NEVER_DO_BY_TYPE: Record<XrayDocumentType, Record<UiLanguage, string[]>> = {
  police_or_agency_notice: {
    en: [
      'Real police, CBI, or ED never place anyone under "Digital Arrest" on WhatsApp or video calls.',
      'Real officers never tell you to keep an inquiry secret from your family.',
      'Real agencies never ask for "security deposits" or fines via UPI or personal bank accounts.',
    ],
    hi: [
      'असली पुलिस, CBI या ED कभी भी व्हाट्सएप या वीडियो कॉल पर "डिजिटल अरेस्ट" नहीं करती।',
      'असली अधिकारी कभी यह नहीं कहते कि घरवालों को न बताएं और कमरा बंद रखें।',
      'असली पुलिस या कोर्ट कभी भी UPI या किसी के निजी खाते में पैसे नहीं मांगते।',
    ],
    mr: [
      'खरे पोलीस, CBI किंवा ED कधीही व्हॉट्सॲप किंवा व्हिडिओ कॉलवर "डिजिटल अटक" करत नाहीत.',
      'खरे अधिकारी कधीही घरच्यांना न सांगता गुपचूप कॉलवर राहा असे सांगत नाहीत.',
      'खरे पोलीस किंवा कोर्ट कधीही UPI किंवा खाजगी बँक खात्यात पैसे भरायला सांगत नाहीत.',
    ],
  },
  court_summons_or_notice: {
    en: [
      'Real courts never demand instant online UPI payment to cancel an arrest warrant.',
      'Real court summons come through proper court process and can be checked by CNR on eCourts.',
      'Real judges or clerks never ask you to install screen-sharing apps.',
    ],
    hi: [
      'असली कोर्ट वारंट रुकवाने के लिए तुरंत UPI से पैसे जमा करने को नहीं कहता।',
      'असली समन का CNR नंबर आप eCourts वेबसाइट या नजदीकी वकील से जांच सकते हैं।',
      'अदालत कभी भी फोन पर स्क्रीन शेयर करने वाला ऐप डाउनलोड करने को नहीं कहती।',
    ],
    mr: [
      'खरे कोर्ट अटक वॉरंट थांबवण्यासाठी लगेच UPI ने पैसे पाठवायला सांगत नाही.',
      'खऱ्या कोर्टाच्या नोटिसीचा CNR नंबर तुम्ही eCourts वेबसाइटवर तपासू शकता.',
      'न्यायालय कधीही स्क्रीन शेअर करणारे अ‍ॅप फोनमध्ये टाकायला सांगत नाही.',
    ],
  },
  electricity_bill_or_disconnection: {
    en: [
      'Real electricity boards never tell you to call a personal 10-digit mobile number to stop a midnight cut.',
      'Real discoms never ask you to install AnyDesk, QuickSupport, or screen-sharing apps.',
      'Always check your bill only inside your official state electricity app or by calling 1912.',
    ],
    hi: [
      'बिजली विभाग कभी भी रात को लाइट काटने की धमकी देकर किसी निजी मोबाइल नंबर पर कॉल करने को नहीं कहता।',
      'असली बिजली ऑफिस कभी AnyDesk या QuickSupport जैसा ऐप डाउनलोड करने को नहीं कहता।',
      'अपना बिल हमेशा सरकारी बिजली ऐप से जांचें या 1912 पर फोन करके पूछें।',
    ],
    mr: [
      'वीज विभाग कधीही रात्री वीज बंद करण्याची धमकी देऊन खाजगी मोबाईल नंबरवर फोन करायला सांगत नाही.',
      'खरे वीज कार्यालय कधीही AnyDesk किंवा QuickSupport सारखे अ‍ॅप टाकायला सांगत नाही.',
      'तुमचे बिल नेहमी अधिकृत वीज अ‍ॅपवर तपासा किंवा १९१२ वर फोन करा.',
    ],
  },
  traffic_challan: {
    en: [
      'Real traffic police never send .apk files on WhatsApp to view or pay a challan.',
      'Always verify challans directly on echallan.parivahan.gov.in—never through shortened SMS links.',
      'Real challans are never paid to a personal UPI ID.',
    ],
    hi: [
      'असली ट्रैफ़िक पुलिस चालान देखने के लिए WhatsApp पर कभी .apk फाइल या ऐप नहीं भेजती।',
      'असली चालान सिर्फ echallan.parivahan.gov.in वेबसाइट पर ही दिखता है।',
      'चालान के पैसे कभी किसी व्यक्ति की निजी UPI आईडी पर नहीं लिए जाते।',
    ],
    mr: [
      'खरे ट्रॅफिक पोलीस चलन पाहण्यासाठी व्हॉट्सॲपवर कधीही .apk फाईल किंवा अ‍ॅप पाठवत नाहीत.',
      'खरे चलन फक्त echallan.parivahan.gov.in या अधिकृत वेबसाइटवरच तपासता येते.',
      'चलनाचे पैसे कधीही कोणाच्या खाजगी UPI आयडीवर घेतले जात नाहीत.',
    ],
  },
  bank_or_kyc_message: {
    en: [
      'Real banks never ask for your OTP, ATM PIN, CVV, or netbanking password by call or SMS.',
      'Real KYC updates happen inside your bank branch or verified banking app—never via screen-sharing.',
      'Never click random links claiming your account will be frozen in 24 hours.',
    ],
    hi: [
      'असली बैंक कभी भी फोन या मैसेज पर OTP, पिन, CVV या पासवर्ड नहीं पूछता।',
      'KYC हमेशा बैंक की शाखा में या बैंक के असली ऐप के अंदर होती है, किसी ऐप से स्क्रीन दिखाकर नहीं।',
      'खाता 24 घंटे में बंद होने की धमकी वाले लिंक पर कभी क्लिक न करें।',
    ],
    mr: [
      'खरी बँक कधीही फोन किंवा मेसेजवर OTP, पिन, CVV किंवा पासवर्ड विचारत नाही.',
      'KYC नेहमी बँकेच्या शाखेत किंवा बँकेच्या अधिकृत अ‍ॅपमध्ये होते, स्क्रीन शेअर करून नाही.',
      'खाते २४ तासांत बंद होईल अशी भीती दाखवणाऱ्या लिंकवर कधीही क्लिक करू नका.',
    ],
  },
  income_tax_notice: {
    en: [
      'Every genuine Income Tax notice carries a verifiable DIN on incometax.gov.in.',
      'The Income Tax Department never asks for tax or penalty payments via personal UPI.',
      'Verify any notice by logging directly into the official e-Filing portal.',
    ],
    hi: [
      'हर असली इनकम टैक्स नोटिस पर एक DIN नंबर होता है जिसे सरकारी पोर्टल पर जांचा जा सकता है।',
      'इनकम टैक्स विभाग कभी भी किसी निजी UPI पर टैक्स या जुर्माना नहीं मांगता।',
      'संदेह होने पर सीधे incometax.gov.in पर लॉगिन करके चेक करें।',
    ],
    mr: [
      'प्रत्येक खऱ्या इन्कम टॅक्स नोटिसीवर DIN नंबर असतो जो सरकारी पोर्टलवर तपासता येतो.',
      'इन्कम टॅक्स विभाग कधीही खाजगी UPI वर टॅक्स किंवा दंड मागत नाही.',
      'संशय असल्यास थेट incometax.gov.in वर लॉगिन करून खात्री करा.',
    ],
  },
  municipal_notice: {
    en: [
      'Real municipal notices can always be confirmed directly at your local ward or gram panchayat office.',
      'Never transfer property tax or penalties to a personal mobile number or UPI ID.',
      'Do not install remote-control apps to "verify" tax records.',
    ],
    hi: [
      'नगर निगम या पंचायत का कोई भी नोटिस आप सीधे दफ़्तर जाकर या उनके आधिकारिक नंबर पर जांच सकते हैं।',
      'प्रॉपर्टी टैक्स या जुर्माना कभी भी किसी के निजी UPI पर न भेजें।',
      'टैक्स की जांच के लिए कोई भी रिमोट ऐप फोन में न डालें।',
    ],
    mr: [
      'महानगरपालिका किंवा ग्रामपंचायतीची कोणतीही नोटीस तुम्ही थेट कार्यालयात जाऊन तपासू शकता.',
      'घरपट्टी किंवा दंड कधीही कोणाच्या खाजगी UPI वर पाठवू नका.',
      'तपासणीसाठी कोणतेही रिमोट कंट्रोल अ‍ॅप फोनमध्ये घेऊ नका.',
    ],
  },
  courier_or_customs: {
    en: [
      'Real Customs or India Post never connect you to a "police officer" on Skype or WhatsApp video call.',
      'Real customs duty is never paid to a personal UPI ID to avoid arrest.',
      'Never share Aadhaar, PAN, or bank details with an unknown caller claiming a seized parcel.',
    ],
    hi: [
      'कस्टम या कूरियर वाले कभी भी फोन पर आपको पुलिस से जोड़कर वीडियो कॉल पर पूछताछ नहीं करते।',
      'गिरफ्तारी से बचने के नाम पर कभी भी निजी UPI पर पैसे न भेजें।',
      'किसी अनजान पार्सल की बात पर आधार, पैन या बैंक की जानकारी न दें।',
    ],
    mr: [
      'कस्टम किंवा कुरिअरवाले कधीही फोनवरून पोलिसांशी जोडून व्हिडिओ कॉलवर चौकशी करत नाहीत.',
      'अटक टाळण्याच्या नावाखाली कधीही खाजगी UPI वर पैसे पाठवू नका.',
      'अनोळखी पार्सलच्या नावावर आधार, पॅन किंवा बँक माहिती देऊ नका.',
    ],
  },
  other: {
    en: [
      'Real government or bank officials never ask you to keep a notice secret from your family.',
      'Never pay money to a personal UPI ID or install screen-sharing apps to stop a threat.',
      'When unsure, verify independently with family, your local office, or by calling 1930.',
    ],
    hi: [
      'असली सरकारी अधिकारी कभी भी किसी नोटिस की बात घरवालों से छुपाने को नहीं कहते।',
      'धमकी से डरकर कभी किसी निजी UPI पर पैसे न भेजें और न ही स्क्रीन शेयर ऐप डालें।',
      'संदेह होने पर घर में बात करें, दफ़्तर में पूछें या 1930 पर कॉल करें।',
    ],
    mr: [
      'खरे सरकारी अधिकारी कधीही नोटीस घरच्यांपासून लपवून ठेवा असे सांगत नाहीत.',
      'धमकीला घाबरून कधीही खाजगी UPI वर पैसे पाठवू नका आणि स्क्रीन शेअर अ‍ॅप घेऊ नका.',
      'संशय असल्यास घरच्यांशी बोला, कार्यालयात विचारा किंवा १९३० वर कॉल करा.',
    ],
  },
};

export function getNeverDoRules(result: XrayResult, uiLang: UiLanguage): string[] {
  const byType = NEVER_DO_BY_TYPE[result.document_type] || NEVER_DO_BY_TYPE.other;
  return byType[uiLang] || byType.en;
}

export function buildSpeechScript(
  result: XrayResult,
  uiLang: UiLanguage,
  dict: UiDictionary,
): string {
  const verdict = computeRiskVerdict(result);
  const rec = result as unknown as Record<string, unknown>;
  const sender = pickLocalizedField(rec, 'claimed_sender', uiLang) || dict.claimedSenderUnknown;
  const summary = pickLocalizedField(rec, 'one_line_summary', uiLang);

  const verdictLine =
    verdict.level === 'high'
      ? dict.verdictHighTitle
      : verdict.level === 'medium'
        ? dict.verdictMediumTitle
        : dict.verdictLowTitle;

  const topFlags = (result.red_flags || [])
    .slice(0, 3)
    .map((rf, idx) => `${dict.flagLabelPrefix} ${idx + 1}: ${pickLocalizedField(rf as unknown as Record<string, unknown>, 'reason', uiLang)}`);

  const parts = [verdictLine, sender, summary, ...topFlags, dict.footerDisclaimer].filter(
    (p) => typeof p === 'string' && p.trim().length > 0,
  );
  return parts.join('. ');
}

export function buildShareWarningText(
  result: XrayResult,
  uiLang: UiLanguage,
  dict: UiDictionary,
): string {
  const verdict = computeRiskVerdict(result);
  const rec = result as unknown as Record<string, unknown>;
  const sender = pickLocalizedField(rec, 'claimed_sender', uiLang) || dict.claimedSenderUnknown;
  const summary = pickLocalizedField(rec, 'one_line_summary', uiLang);

  const verdictLine =
    verdict.level === 'high'
      ? dict.verdictHighTitle
      : verdict.level === 'medium'
        ? dict.verdictMediumTitle
        : dict.verdictLowTitle;

  const flags = (result.red_flags || [])
    .slice(0, 3)
    .map((rf, idx) => `• ${dict.flagLabelPrefix} ${idx + 1}: ${pickLocalizedField(rf as unknown as Record<string, unknown>, 'reason', uiLang)}`);

  const lines = [
    `*${dict.brandTitle}* — ${verdictLine}`,
    sender,
    summary,
    ...(flags.length > 0 ? ['', ...flags] : []),
    '',
    dict.shareSafetyFooter,
  ];
  return lines.filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
}
