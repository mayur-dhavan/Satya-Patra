export type UiLanguage = 'en' | 'hi' | 'mr';

export const UI_LANGUAGES: readonly UiLanguage[] = ['en', 'hi', 'mr'] as const;

export interface UiDictionary {
  brandTitle: string;
  clearBtn: string;
  langSelectLabel: string;
  introTitle: string;
  introSubtitle: string;
  uploadHeading: string;
  uploadHint: string;
  selectImageBtn: string;
  trySampleBtn: string;
  loadingDefault: string;
  loadingResizing: string;
  loadingSending: string;
  loadingSample: string;
  errorDefault: string;
  retryBtn: string;
  unreadableWarning: string;
  annotatedDocumentTitle: string;
  legendRedFlags: string;
  legendKeyFacts: string;
  legendIdentifiers: string;
  boxInspectorTitle: string;
  boxInspectorEmpty: string;
  boxInspectorPrompt: string;
  exportPdfBtn: string;
  exportingPdfBtn: string;
  claimedSenderUnknown: string;
  readableStatus: string;
  unreadableStatus: string;
  redFlagsHeading: string;
  keyFactsHeading: string;
  identifiersHeading: string;
  visibleSignalsHeading: string;
  emptyRedFlags: string;
  emptyKeyFacts: string;
  emptyIdentifiers: string;
  signalDetected: string;
  signalNotDetected: string;
  qrTitle: string;
  qrModeLookup: string;
  qrModeRaw: string;
  qrCopyBtn: string;
  qrCopiedBtn: string;
  traceTitle: string;
  traceEmpty: string;
  traceCallSingular: string;
  traceCallPlural: string;
  traceCallPrefix: string;
  traceModelLabel: string;
  traceLatencyLabel: string;
  traceInputLabel: string;
  traceOutputLabel: string;
  traceTokensUnit: string;
  footerDisclaimer: string;
  flagLabelPrefix: string;
  redFlagCategoryPrefix: string;
  keyFactCategoryPrefix: string;
  identifierCategoryPrefix: string;
  takePhotoBtn: string;
  samplesHeading: string;
  presetDigitalArrest: string;
  presetElectricity: string;
  presetChallan: string;
  presetBankKyc: string;
  spotlightLabel: string;
  prevWarningBtn: string;
  nextWarningBtn: string;
  verdictHighTitle: string;
  verdictHighDesc: string;
  verdictMediumTitle: string;
  verdictMediumDesc: string;
  verdictLowTitle: string;
  verdictLowDesc: string;
  verdictSignalsUnit: string;
  verdictFlagsUnit: string;
  listenBtn: string;
  stopAudioBtn: string;
  audioUnsupported: string;
  shareWarningBtn: string;
  shareWhatsAppBtn: string;
  sharedCopiedBtn: string;
  shareSafetyFooter: string;
  officialCheckHeading: string;
  neverDoHeading: string;
  tabImageMode: string;
  tabTextMode: string;
  textInputLabel: string;
  textInputPlaceholder: string;
  inspectTextBtn: string;
  textSamplesHeading: string;
  presetTextBankUrl: string;
  presetTextChallanUrl: string;
  textEmptyError: string;
  loadingRenderingText: string;
  previewTitle: string;
  confirmInspectBtn: string;
  chooseAnotherBtn: string;
  toastReadyFlags: string;
  toastReadyClear: string;
  dockCamera: string;
  dockGallery: string;
  dockPaste: string;
  tabReport: string;
  tabXray: string;
  tabVerify: string;
  loupeLabel: string;
  filterAllLabel: string;
  tapToInspectHint: string;
  scanningStageText: string;
  newScanBtn: string;
  documentTypes: Record<string, string>;
  languages: Record<string, string>;
  identifierKinds: Record<string, string>;
  keyFactKinds: Record<string, string>;
  signals: Record<string, string>;
}

export const I18N: Record<UiLanguage, UiDictionary> = {
  en: {
    brandTitle: 'Satya Patra',
    clearBtn: 'Clear',
    langSelectLabel: 'Interface language',
    introTitle: 'Inspect suspicious notices, messages, and links',
    introSubtitle:
      'Upload a photo or paste an SMS, WhatsApp message, or URL. Only visible content is reported; this tool never certifies whether a document or link is genuine.',
    uploadHeading: 'Choose a photo or paste a message / URL',
    uploadHint:
      'Photos are resized in your browser to max 1600 px (JPEG 0.85). Supports English, Hindi, and Marathi.',
    selectImageBtn: 'Select Image',
    trySampleBtn: 'Try Sample Notice',
    loadingDefault: 'Resizing image and running inspection...',
    loadingResizing: 'Resizing image in browser...',
    loadingSending: 'Analyzing with Satya Patra...',
    loadingSample: 'Generating sample notice...',
    errorDefault: 'Unable to inspect image.',
    retryBtn: 'Retry',
    unreadableWarning:
      'This image appears blurry, cropped, or difficult to read. Visible findings may be incomplete.',
    annotatedDocumentTitle: 'Annotated Document',
    legendRedFlags: 'Red flags',
    legendKeyFacts: 'Key facts',
    legendIdentifiers: 'Identifiers',
    boxInspectorTitle: 'Selected Highlight',
    boxInspectorEmpty: 'No warning boxes or details were highlighted in this image.',
    boxInspectorPrompt: 'Click or tap any colored box on the notice to read why it matters.',
    exportPdfBtn: 'Export PDF',
    exportingPdfBtn: 'Exporting PDF...',
    claimedSenderUnknown: 'Sender name not shown',
    readableStatus: 'Clear text',
    unreadableStatus: 'Blurry or cut off',
    redFlagsHeading: 'Red Flags',
    keyFactsHeading: 'Key Details',
    identifiersHeading: 'Reference Numbers',
    visibleSignalsHeading: 'Scam Warning Signs',
    emptyRedFlags: 'No red flags found.',
    emptyKeyFacts: 'No key dates, amounts, or offices found.',
    emptyIdentifiers: 'No reference or case numbers found.',
    signalDetected: 'Found',
    signalNotDetected: 'Not found',
    qrTitle: 'Scan on another device',
    qrModeLookup: 'Web lookup',
    qrModeRaw: 'Raw value',
    qrCopyBtn: 'Copy',
    qrCopiedBtn: 'Copied',
    traceTitle: 'Gemini trace',
    traceEmpty: 'No /api/xray calls recorded in this session yet.',
    traceCallSingular: 'call',
    traceCallPlural: 'calls',
    traceCallPrefix: 'Call #',
    traceModelLabel: 'Model',
    traceLatencyLabel: 'Latency',
    traceInputLabel: 'Input',
    traceOutputLabel: 'Output',
    traceTokensUnit: 'tok',
    footerDisclaimer:
      'Satya Patra reports only what is visible in the uploaded image and never confirms document authenticity.',
    flagLabelPrefix: 'Flag',
    redFlagCategoryPrefix: 'Red flag',
    keyFactCategoryPrefix: 'Key detail',
    identifierCategoryPrefix: 'Ref No.',
    takePhotoBtn: 'Take Photo',
    samplesHeading: 'Or try a realistic example:',
    presetDigitalArrest: 'Digital Arrest Notice',
    presetElectricity: 'Electricity Cut Threat',
    presetChallan: 'Fake e-Challan',
    presetBankKyc: 'Bank KYC Freeze',
    spotlightLabel: 'Spotlight',
    prevWarningBtn: 'Prev',
    nextWarningBtn: 'Next',
    verdictHighTitle: 'High Risk — Strong Scam Warning Signs',
    verdictHighDesc: 'Do not pay, call the listed number, or install any app. Verify directly on an official site or call 1930.',
    verdictMediumTitle: 'Be Careful — Suspicious Signs Found',
    verdictMediumDesc: 'Review the details below and confirm on an official portal before taking any action.',
    verdictLowTitle: 'No Major Scam Signs Found — Still Verify',
    verdictLowDesc: 'This tool only reads visible text and never guarantees a notice is real. Always verify independently.',
    verdictSignalsUnit: 'warning signs',
    verdictFlagsUnit: 'red flags',
    listenBtn: 'Listen',
    stopAudioBtn: 'Stop',
    audioUnsupported: 'Voice playback is not supported on this device.',
    shareWarningBtn: 'Copy Warning',
    shareWhatsAppBtn: 'WhatsApp',
    sharedCopiedBtn: 'Copied!',
    shareSafetyFooter: 'Never pay to a personal UPI or share OTP/screen. Verify directly or call 1930.',
    officialCheckHeading: 'Verify on Official Portals & Helplines',
    neverDoHeading: 'What Real Agencies Never Do',
    tabImageMode: 'Photo / Screenshot',
    tabTextMode: 'Paste Text / URL',
    textInputLabel: 'Paste suspicious SMS, WhatsApp message, or URL',
    textInputPlaceholder:
      'Example: Urgent! Your SBI KYC expired. Update immediately at http://sbi-kyc-verify.top/login or account will freeze today.',
    inspectTextBtn: 'Inspect Text / URL',
    textSamplesHeading: 'Try a suspicious message or URL:',
    presetTextBankUrl: 'Fake Bank URL SMS',
    presetTextChallanUrl: 'Malicious APK / Challan Link',
    textEmptyError: 'Please paste a message or URL to inspect.',
    loadingRenderingText: 'Preparing message card for inspection...',
    previewTitle: 'Ready to inspect',
    confirmInspectBtn: 'Inspect This Image',
    chooseAnotherBtn: 'Choose Another',
    toastReadyFlags: 'Inspection ready — {n} warning(s) highlighted',
    toastReadyClear: 'Inspection ready — no major scam signs found',
    dockCamera: 'Camera',
    dockGallery: 'Gallery',
    dockPaste: 'Paste URL',
    tabReport: 'Report',
    tabXray: 'X-Ray',
    tabVerify: 'Verify',
    loupeLabel: 'Loupe 2.2x',
    filterAllLabel: 'All',
    tapToInspectHint: 'Tap box or drag for 2.2x optical loupe',
    scanningStageText: 'Scanning document with Satya Patra X-Ray...',
    newScanBtn: 'New Scan',
    documentTypes: {
      court_summons_or_notice: 'Court summons or notice',
      police_or_agency_notice: 'Police or agency notice',
      traffic_challan: 'Traffic challan',
      electricity_bill_or_disconnection: 'Electricity bill or disconnection',
      income_tax_notice: 'Income tax notice',
      municipal_notice: 'Municipal notice',
      bank_or_kyc_message: 'Bank or KYC message',
      courier_or_customs: 'Courier or customs',
      other: 'Other notice',
    },
    languages: {
      marathi: 'Marathi',
      hindi: 'Hindi',
      english: 'English',
      mixed: 'Mixed language',
    },
    identifierKinds: {
      cnr: 'CNR',
      din: 'DIN',
      challan_number: 'Challan',
      consumer_number: 'Consumer No.',
      case_number: 'Case No.',
      fir_number: 'FIR',
      other: 'Ref No.',
    },
    keyFactKinds: {
      deadline: 'Deadline',
      amount: 'Amount',
      legal_section: 'Law Section',
      hearing_date: 'Hearing Date',
      office: 'Office',
    },
    signals: {
      mentions_digital_arrest_or_video_arrest: 'Mentions digital or video arrest',
      demands_payment_to_upi_or_personal_account: 'Demands payment to UPI or personal account',
      personal_mobile_or_free_email_contact: 'Personal mobile or free email contact',
      asks_to_install_app_or_share_screen: 'Asks to install app or share screen',
      threatens_immediate_arrest_or_disconnection: 'Threatens immediate arrest or disconnection',
      asks_for_secrecy: 'Asks for secrecy',
    },
  },
  hi: {
    brandTitle: 'Satya Patra',
    clearBtn: 'हटाएं',
    langSelectLabel: 'भाषा चुनें',
    introTitle: 'नोटिस, मैसेज या लिंक की जांच करें',
    introSubtitle:
      'किसी भी नोटिस, बिल या मैसेज की फोटो डालें — या संदिग्ध SMS/लिंक पेस्ट करें। यह ऐप नहीं बताता कि कागज़ या लिंक असली है या नकली।',
    uploadHeading: 'फोटो चुनें या मैसेज / लिंक डालें',
    uploadHint:
      'अंग्रेज़ी, हिंदी और मराठी — तीनों भाषाओं के नोटिस, मैसेज और लिंक पढ़ सकता है।',
    selectImageBtn: 'फोटो चुनें',
    trySampleBtn: 'उदाहरण नोटिस देखें',
    loadingDefault: 'फोटो की जांच हो रही है...',
    loadingResizing: 'फोटो तैयार हो रही है...',
    loadingSending: 'नोटिस पढ़ा जा रहा है...',
    loadingSample: 'उदाहरण नोटिस बन रहा है...',
    errorDefault: 'फोटो की जांच नहीं हो सकी। कृपया फिर से कोशिश करें।',
    retryBtn: 'फिर से कोशिश करें',
    unreadableWarning:
      'यह फोटो धुंधली या कटी हुई लग रही है। पूरी जानकारी शायद न दिख पाए।',
    annotatedDocumentTitle: 'फोटो पर निशान',
    legendRedFlags: 'खतरे की बातें',
    legendKeyFacts: 'जरूरी बातें',
    legendIdentifiers: 'नंबर / कोड',
    boxInspectorTitle: 'चुना हुआ हिस्सा',
    boxInspectorEmpty: 'इस फोटो में कोई निशान नहीं मिला।',
    boxInspectorPrompt: 'क्या लिखा है यह जानने के लिए फोटो के किसी भी रंगीन बॉक्स पर टैप करें।',
    exportPdfBtn: 'PDF डाउनलोड करें',
    exportingPdfBtn: 'PDF बन रही है...',
    claimedSenderUnknown: 'भेजने वाले का नाम नहीं दिख रहा',
    readableStatus: 'साफ दिख रहा है',
    unreadableStatus: 'धुंधला या कटा हुआ',
    redFlagsHeading: 'खतरे की बातें',
    keyFactsHeading: 'मुख्य जानकारी',
    identifiersHeading: 'रेफरेंस / केस नंबर',
    visibleSignalsHeading: 'धोखाधड़ी के संकेत',
    emptyRedFlags: 'खतरे की कोई बात नहीं मिली।',
    emptyKeyFacts: 'कोई तारीख, रकम या दफ़्तर का नाम नहीं मिला।',
    emptyIdentifiers: 'कोई रेफरेंस या केस नंबर नहीं मिला।',
    signalDetected: 'मिला',
    signalNotDetected: 'नहीं मिला',
    qrTitle: 'दूसरे फोन पर जांचने के लिए स्कैन करें',
    qrModeLookup: 'गूगल पर खोजें',
    qrModeRaw: 'सिर्फ नंबर',
    qrCopyBtn: 'कॉपी करें',
    qrCopiedBtn: 'कॉपी हो गया',
    traceTitle: 'Gemini रिकॉर्ड',
    traceEmpty: 'अभी तक कोई जांच नहीं हुई है।',
    traceCallSingular: 'जांच',
    traceCallPlural: 'जांचें',
    traceCallPrefix: 'जांच #',
    traceModelLabel: 'मॉडल',
    traceLatencyLabel: 'समय',
    traceInputLabel: 'इनपुट',
    traceOutputLabel: 'आउटपुट',
    traceTokensUnit: 'टोकन',
    footerDisclaimer:
      'Satya Patra (सत्य पत्र) सिर्फ फोटो में दिखने वाली बातें बताता है। यह नहीं बताता कि कोई कागज़ असली है या नकली।',
    flagLabelPrefix: 'खतरा',
    redFlagCategoryPrefix: 'खतरे की बात',
    keyFactCategoryPrefix: 'मुख्य जानकारी',
    identifierCategoryPrefix: 'नंबर',
    takePhotoBtn: 'कैमरे से फोटो लें',
    samplesHeading: 'या इनमें से कोई उदाहरण देखें:',
    presetDigitalArrest: 'डिजिटल अरेस्ट नोटिस',
    presetElectricity: 'बिजली काटने की धमकी',
    presetChallan: 'नकली ट्रैफिक चालान',
    presetBankKyc: 'बैंक KYC बंद धमकी',
    spotlightLabel: 'फोकस',
    prevWarningBtn: 'पिछला',
    nextWarningBtn: 'अगला',
    verdictHighTitle: 'बड़ा खतरा — धोखाधड़ी के साफ संकेत मिले हैं',
    verdictHighDesc: 'पैसे न भेजें, इसमें दिए नंबर पर कॉल न करें और कोई ऐप डाउनलोड न करें। पहले 1930 या सरकारी वेबसाइट पर जांचें।',
    verdictMediumTitle: 'सावधान रहें — कुछ संदिग्ध बातें मिली हैं',
    verdictMediumDesc: 'कोई भी कदम उठाने से पहले नीचे दी गई बातें पढ़ें और सरकारी वेबसाइट से पुष्टि करें।',
    verdictLowTitle: 'बड़ा खतरा नहीं दिखा — फिर भी खुद जांचें',
    verdictLowDesc: 'यह ऐप सिर्फ फोटो में लिखी बातें बताता है, कागज़ असली होने की गारंटी नहीं देता।',
    verdictSignalsUnit: 'खतरे के संकेत',
    verdictFlagsUnit: 'खतरे की बातें',
    listenBtn: 'सुनें',
    stopAudioBtn: 'रोकें',
    audioUnsupported: 'इस फोन या ब्राउज़र पर बोलकर सुनाने की सुविधा नहीं है।',
    shareWarningBtn: 'चेतावनी कॉपी करें',
    shareWhatsAppBtn: 'WhatsApp पर भेजें',
    sharedCopiedBtn: 'कॉपी हो गया!',
    shareSafetyFooter: 'किसी निजी UPI पर पैसे न भेजें और OTP या स्क्रीन शेयर न करें। जांच के लिए 1930 पर कॉल करें।',
    officialCheckHeading: 'सरकारी पोर्टल और हेल्पलाइन से जांचें',
    neverDoHeading: 'असली अधिकारी यह कभी नहीं करते',
    tabImageMode: 'फोटो / स्क्रीनशॉट',
    tabTextMode: 'मैसेज / लिंक जांचें',
    textInputLabel: 'संदिग्ध SMS, WhatsApp मैसेज या लिंक यहाँ डालें',
    textInputPlaceholder:
      'उदाहरण: आपका SBI खाता आज बंद होगा। तुरंत लिंक पर KYC करें http://sbi-kyc-verify.top/login',
    inspectTextBtn: 'मैसेज / लिंक जांचें',
    textSamplesHeading: 'या इनमें से कोई उदाहरण जांचें:',
    presetTextBankUrl: 'नकली बैंक लिंक SMS',
    presetTextChallanUrl: 'नकली चालान / APK लिंक',
    textEmptyError: 'कृपया जांच करने के लिए कोई मैसेज या लिंक डालें।',
    loadingRenderingText: 'मैसेज जांच के लिए तैयार हो रहा है...',
    previewTitle: 'जांच के लिए तैयार',
    confirmInspectBtn: 'इस फोटो की जांच करें',
    chooseAnotherBtn: 'दूसरी फोटो चुनें',
    toastReadyFlags: 'जांच पूरी हुई — {n} संदिग्ध बातें मिलीं',
    toastReadyClear: 'जांच पूरी हुई — कोई बड़ा खतरा नहीं दिखा',
    dockCamera: 'कैमरा',
    dockGallery: 'फोटो चुनें',
    dockPaste: 'लिंक / टेक्स्ट',
    tabReport: 'रिपोर्ट',
    tabXray: 'एक्स-रे',
    tabVerify: 'सत्यापन',
    loupeLabel: 'ज़ूम 2.2x',
    filterAllLabel: 'सभी',
    tapToInspectHint: 'बड़ा देखने के लिए बॉक्स पर टैप या स्लाइड करें',
    scanningStageText: 'सत्य पत्र एक्स-रे से जांच चल रही है...',
    newScanBtn: 'नई जांच',
    documentTypes: {
      court_summons_or_notice: 'कोर्ट का नोटिस / समन',
      police_or_agency_notice: 'पुलिस या जांच विभाग का नोटिस',
      traffic_challan: 'ट्रैफ़िक चालान',
      electricity_bill_or_disconnection: 'बिजली बिल या लाइन काटने की चेतावनी',
      income_tax_notice: 'इनकम टैक्स नोटिस',
      municipal_notice: 'नगर निगम / ग्राम पंचायत नोटिस',
      bank_or_kyc_message: 'बैंक या KYC मैसेज',
      courier_or_customs: 'कूरियर या कस्टम का नोटिस',
      other: 'अन्य नोटिस',
    },
    languages: {
      marathi: 'मराठी',
      hindi: 'हिंदी',
      english: 'अंग्रेज़ी',
      mixed: 'मिली-जुली भाषा',
    },
    identifierKinds: {
      cnr: 'CNR',
      din: 'DIN',
      challan_number: 'चालान नंबर',
      consumer_number: 'ग्राहक नंबर',
      case_number: 'केस नंबर',
      fir_number: 'FIR नंबर',
      other: 'नंबर',
    },
    keyFactKinds: {
      deadline: 'आखिरी तारीख',
      amount: 'रकम / पैसे',
      legal_section: 'कानूनी धारा',
      hearing_date: 'तारीख / सुनवाई',
      office: 'दफ़्तर / पता',
    },
    signals: {
      mentions_digital_arrest_or_video_arrest: 'वीडियो कॉल पर "डिजिटल अरेस्ट" की बात करता है',
      demands_payment_to_upi_or_personal_account: 'UPI या किसी निजी खाते में पैसे मांगता है',
      personal_mobile_or_free_email_contact: 'सरकारी नंबर की जगह निजी मोबाइल या Gmail दिया है',
      asks_to_install_app_or_share_screen: 'कोई ऐप डाउनलोड करने या स्क्रीन दिखाने को कहता है',
      threatens_immediate_arrest_or_disconnection: 'तुरंत गिरफ्तारी या बिजली/सेवा बंद करने की धमकी देता है',
      asks_for_secrecy: 'किसी को न बताने और बात छुपाने को कहता है',
    },
  },
  mr: {
    brandTitle: 'Satya Patra',
    clearBtn: 'काढा',
    langSelectLabel: 'भाषा निवडा',
    introTitle: 'आलेली नोटीस, मेसेज किंवा लिंक तपासा',
    introSubtitle:
      'कोणत्याही नोटीस, बिल किंवा मेसेजचा फोटो टाका — किंवा संशयास्पद SMS/लिंक पेस्ट करा. कागदपत्र किंवा लिंक खरी की खोटी हे हे अ‍ॅप ठरवत नाही.',
    uploadHeading: 'फोटो निवडा किंवा मेसेज / लिंक टाका',
    uploadHint:
      'इंग्रजी, हिंदी आणि मराठी — तिन्ही भाषांतील नोटीस, मेसेज आणि लिंक वाचता येतात.',
    selectImageBtn: 'फोटो निवडा',
    trySampleBtn: 'नमुना नोटीस पहा',
    loadingDefault: 'फोटो तपासला जात आहे...',
    loadingResizing: 'फोटो तयार होत आहे...',
    loadingSending: 'नोटीस वाचली जात आहे...',
    loadingSample: 'नमुना नोटीस तयार होत आहे...',
    errorDefault: 'फोटो तपासता आला नाही. कृपया पुन्हा प्रयत्न करा.',
    retryBtn: 'पुन्हा प्रयत्न करा',
    unreadableWarning:
      'हा फोटो धुरकट किंवा कापलेला दिसत आहे. सगळी माहिती कदाचित दिसणार नाही.',
    annotatedDocumentTitle: 'फोटोवरील खुणा',
    legendRedFlags: 'धोक्याच्या गोष्टी',
    legendKeyFacts: 'महत्त्वाची माहिती',
    legendIdentifiers: 'नंबर / कोड',
    boxInspectorTitle: 'निवडलेला भाग',
    boxInspectorEmpty: 'या फोटोमध्ये कोणतीही खूण आढळली नाही.',
    boxInspectorPrompt: 'त्यात काय लिहिले आहे ते वाचण्यासाठी फोटोवरील कोणत्याही रंगीत चौकटीवर टॅप करा.',
    exportPdfBtn: 'PDF डाउनलोड करा',
    exportingPdfBtn: 'PDF तयार होत आहे...',
    claimedSenderUnknown: 'पाठवणाऱ्याचे नाव दिसत नाही',
    readableStatus: 'स्पष्ट दिसत आहे',
    unreadableStatus: 'धुरकट किंवा कापलेले',
    redFlagsHeading: 'धोक्याच्या गोष्टी',
    keyFactsHeading: 'मुख्य तपशील',
    identifiersHeading: 'रेफरन्स / केस नंबर',
    visibleSignalsHeading: 'फसवणुकीचे संकेत',
    emptyRedFlags: 'धोक्याची कोणतीही गोष्ट दिसली नाही.',
    emptyKeyFacts: 'कोणतीही तारीख, रक्कम किंवा कार्यालय दिसले नाही.',
    emptyIdentifiers: 'कोणताही रेफरन्स किंवा केस नंबर सापडला नाही.',
    signalDetected: 'आढळले',
    signalNotDetected: 'नाही',
    qrTitle: 'दुसऱ्या फोनवर तपासण्यासाठी स्कॅन करा',
    qrModeLookup: 'गुगलवर शोधा',
    qrModeRaw: 'फक्त नंबर',
    qrCopyBtn: 'कॉपी करा',
    qrCopiedBtn: 'कॉपी झाले',
    traceTitle: 'Gemini नोंद',
    traceEmpty: 'अजून एकही तपासणी झालेली नाही.',
    traceCallSingular: 'तपासणी',
    traceCallPlural: 'तपासण्या',
    traceCallPrefix: 'तपासणी #',
    traceModelLabel: 'मॉडेल',
    traceLatencyLabel: 'वेळ',
    traceInputLabel: 'इनपुट',
    traceOutputLabel: 'आउटपुट',
    traceTokensUnit: 'टोकन',
    footerDisclaimer:
      'Satya Patra (सत्य पत्र) फक्त फोटोमध्ये दिसणारी माहिती सांगते. कागदपत्र खरे आहे की खोटे हे सांगत नाही.',
    flagLabelPrefix: 'धोका',
    redFlagCategoryPrefix: 'धोक्याची गोष्ट',
    keyFactCategoryPrefix: 'मुख्य तपशील',
    identifierCategoryPrefix: 'नंबर',
    takePhotoBtn: 'कॅमेऱ्याने फोटो काढा',
    samplesHeading: 'किंवा यापैकी एक नमुना पहा:',
    presetDigitalArrest: 'डिजिटल अटक नोटीस',
    presetElectricity: 'वीज बंद करण्याची धमकी',
    presetChallan: 'बनावट ट्रॅफिक चलन',
    presetBankKyc: 'बँक KYC बंद मेसेज',
    spotlightLabel: 'फोकस',
    prevWarningBtn: 'मागे',
    nextWarningBtn: 'पुढे',
    verdictHighTitle: 'मोठा धोका — फसवणुकीचे स्पष्ट संकेत दिसत आहेत',
    verdictHighDesc: 'पैसे पाठवू नका, यात दिलेल्या नंबरवर कॉल करू नका आणि कोणतेही अ‍ॅप घेऊ नका. आधी 1930 वर किंवा सरकारी वेबसाइटवर खात्री करा.',
    verdictMediumTitle: 'सावध राहा — काही संशयास्पद गोष्टी दिसल्या आहेत',
    verdictMediumDesc: 'कोणताही निर्णय घेण्यापूर्वी खालील माहिती तपासा आणि अधिकृत वेबसाइटवरून खात्री करा.',
    verdictLowTitle: 'मोठा धोका दिसला नाही — तरीही खात्री करा',
    verdictLowDesc: 'हे अ‍ॅप फक्त फोटोत दिसणारा मजकूर सांगते; कागदपत्र खरे असल्याची हमी देत नाही.',
    verdictSignalsUnit: 'फसवणुकीचे संकेत',
    verdictFlagsUnit: 'धोक्याच्या गोष्टी',
    listenBtn: 'ऐका',
    stopAudioBtn: 'थांबवा',
    audioUnsupported: 'या डिव्हाइसवर वाचून दाखवण्याची सुविधा उपलब्ध नाही.',
    shareWarningBtn: 'इशारा कॉपी करा',
    shareWhatsAppBtn: 'WhatsApp वर पाठवा',
    sharedCopiedBtn: 'कॉपी झाले!',
    shareSafetyFooter: 'खाजगी UPI वर पैसे पाठवू नका आणि OTP किंवा स्क्रीन शेअर करू नका. खात्रीसाठी 1930 वर कॉल करा.',
    officialCheckHeading: 'अधिकृत पोर्टल आणि हेल्पलाइनवर तपासा',
    neverDoHeading: 'खरे सरकारी अधिकारी हे कधीच करत नाहीत',
    tabImageMode: 'फोटो / स्क्रीनशॉट',
    tabTextMode: 'मेसेज / लिंक तपासा',
    textInputLabel: 'संशयास्पद SMS, WhatsApp मेसेज किंवा लिंक इथे पेस्ट करा',
    textInputPlaceholder:
      'उदाहरण: तुमचे SBI खाते आज बंद होईल. लगेच या लिंकवर क्लिक करा http://sbi-kyc-verify.top/login',
    inspectTextBtn: 'मेसेज / लिंक तपासा',
    textSamplesHeading: 'किंवा यापैकी एक नमुना तपासा:',
    presetTextBankUrl: 'बनावट बँक लिंक SMS',
    presetTextChallanUrl: 'बनावट चलन / APK लिंक',
    textEmptyError: 'कृपया तपासण्यासाठी कोणताही मेसेज किंवा लिंक टाका.',
    loadingRenderingText: 'मेसेज तपासणीसाठी तयार होत आहे...',
    previewTitle: 'तपासणीसाठी तयार',
    confirmInspectBtn: 'हा फोटो तपासा',
    chooseAnotherBtn: 'दुसरा फोटो निवडा',
    toastReadyFlags: 'तपासणी पूर्ण — {n} संशयास्पद गोष्टी आढळल्या',
    toastReadyClear: 'तपासणी पूर्ण — मोठा धोका दिसला नाही',
    dockCamera: 'कॅमेरा',
    dockGallery: 'फोटो निवडा',
    dockPaste: 'लिंक / मेसेज',
    tabReport: 'रिपोर्ट',
    tabXray: 'एक्स-रे',
    tabVerify: 'खात्री करा',
    loupeLabel: 'झूम 2.2x',
    filterAllLabel: 'सर्व',
    tapToInspectHint: 'मोठे पाहण्यासाठी चौकटीवर टॅप किंवा ड्रॅग करा',
    scanningStageText: 'सत्य पत्र एक्स-रे तपासणी सुरू आहे...',
    newScanBtn: 'नवीन तपासणी',
    documentTypes: {
      court_summons_or_notice: 'कोर्टाची नोटीस / समन्स',
      police_or_agency_notice: 'पोलीस किंवा तपास यंत्रणेची नोटीस',
      traffic_challan: 'ट्रॅफिक चलन',
      electricity_bill_or_disconnection: 'वीज बिल किंवा वीज बंद करण्याची धमकी',
      income_tax_notice: 'इन्कम टॅक्स नोटीस',
      municipal_notice: 'महानगरपालिका / ग्रामपंचायत नोटीस',
      bank_or_kyc_message: 'बँक किंवा KYC मेसेज',
      courier_or_customs: 'कुरिअर किंवा कस्टम नोटीस',
      other: 'इतर नोटीस',
    },
    languages: {
      marathi: 'मराठी',
      hindi: 'हिंदी',
      english: 'इंग्रजी',
      mixed: 'मिश्र भाषा',
    },
    identifierKinds: {
      cnr: 'CNR',
      din: 'DIN',
      challan_number: 'चलन नंबर',
      consumer_number: 'ग्राहक नंबर',
      case_number: 'केस नंबर',
      fir_number: 'FIR नंबर',
      other: 'नंबर',
    },
    keyFactKinds: {
      deadline: 'शेवटची तारीख',
      amount: 'रक्कम / पैसे',
      legal_section: 'कायद्याचे कलम',
      hearing_date: 'सुनावणीची तारीख',
      office: 'कार्यालय / पत्ता',
    },
    signals: {
      mentions_digital_arrest_or_video_arrest: 'व्हिडिओ कॉलवर "डिजिटल अटक" करण्याची धमकी देत आहे',
      demands_payment_to_upi_or_personal_account: 'UPI किंवा खाजगी बँक खात्यात पैसे भरायला सांगत आहे',
      personal_mobile_or_free_email_contact: 'सरकारी नंबरऐवजी खाजगी मोबाईल किंवा Gmail दिला आहे',
      asks_to_install_app_or_share_screen: 'कोणतेही अ‍ॅप डाउनलोड करायला किंवा स्क्रीन शेअर करायला सांगत आहे',
      threatens_immediate_arrest_or_disconnection: 'लगेच अटक करण्याची किंवा वीज/सेवा बंद करण्याची धमकी देते आहे',
      asks_for_secrecy: 'ही गोष्ट कोणालाही सांगू नका असे दडपण टाकत आहे',
    },
  },
};

export function coerceUiLanguage(value: unknown): UiLanguage {
  if (value === 'hi' || value === 'mr' || value === 'en') {
    return value;
  }
  return 'en';
}
