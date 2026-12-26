export type Language = 'en' | 'hi' | 'ur';

export type PrayerKey = 'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

export interface DhikrItem {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: Record<Language, string>;
  defaultTarget: number;
}

export const DHIKR_LIST: DhikrItem[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    meaning: {
      en: 'Glory be to Allah',
      hi: 'अल्लाह पाक है',
      ur: 'اللہ پاک ہے',
    },
    defaultTarget: 33,
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    meaning: {
      en: 'All praise is due to Allah',
      hi: 'तमाम तारीफ़ें अल्लाह के लिए हैं',
      ur: 'تمام تعریفیں اللہ کے لیے ہیں',
    },
    defaultTarget: 33,
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    meaning: {
      en: 'Allah is the Greatest',
      hi: 'अल्लाह सबसे बड़ा है',
      ur: 'اللہ سب سے بڑا ہے',
    },
    defaultTarget: 34,
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    meaning: {
      en: 'I seek forgiveness from Allah',
      hi: 'मैं अल्लाह से माफ़ी माँगता हूँ',
      ur: 'میں اللہ سے معافی مانگتا ہوں',
    },
    defaultTarget: 100,
  },
  {
    id: 'durood',
    arabic: 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
    transliteration: 'Sallallahu Alayhi Wasallam',
    meaning: {
      en: 'Peace and blessings be upon him',
      hi: 'उन पर सलाम और रहमत हो',
      ur: 'ان پر درود و سلام ہو',
    },
    defaultTarget: 100,
  },
];

export interface TranslationDict {
  appName: string;
  nav: {
    prayers: string;
    qibla: string;
    tasbeeh: string;
    settings: string;
    useGps: string;
  };
  hero: {
    guestNote: string;
    nextPrayer: string;
    timeRemaining: string;
    currentTime: string;
    locationLabel: string;
    schoolHanafi: string;
    schoolShafii: string;
    today: string;
  };
  prayers: Record<PrayerKey, string>;
  prayerSub: Record<PrayerKey, string>;
  schedule: {
    title: string;
    calculated: string;
    jamaat: string;
    editJamaat: string;
    saveJamaat: string;
    cancel: string;
    clearOverrides: string;
    jamaatPlaceholder: string;
    jamaatHelp: string;
    current: string;
    next: string;
    passed: string;
    loading: string;
    errorTitle: string;
    errorBody: string;
    retry: string;
    cautionTitle: string;
    cautionBody: string;
    todayBtn: string;
    methodPrefix: string;
  };
  qibla: {
    title: string;
    subtitle: string;
    bearingLabel: string;
    distanceLabel: string;
    kmUnit: string;
    enableCompass: string;
    compassActive: string;
    compassUnsupported: string;
    manualHeading: string;
    alignHint: string;
    aligned: string;
    turnLeft: string;
    turnRight: string;
    resetNorth: string;
    kaabaCoords: string;
    visualCaption: string;
  };
  tasbeeh: {
    title: string;
    subtitle: string;
    tapToCount: string;
    target: string;
    freeMode: string;
    cycle: string;
    totalSaved: string;
    undo: string;
    reset: string;
    completedCycle: string;
    noteTitle: string;
    noteBody: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageTitle: string;
    languageDesc: string;
    appearanceTitle: string;
    lightMode: string;
    darkMode: string;
    calculationTitle: string;
    asrSchoolLabel: string;
    hanafiLabel: string;
    hanafiDesc: string;
    shafiiLabel: string;
    shafiiDesc: string;
    methodLabel: string;
    clockFormatLabel: string;
    format12: string;
    format24: string;
    locationTitle: string;
    useGpsBtn: string;
    gpsRequesting: string;
    gpsGranted: string;
    gpsDenied: string;
    gpsUnsupported: string;
    presetsLabel: string;
    customCoordsLabel: string;
    latitudeLabel: string;
    longitudeLabel: string;
    locationNameLabel: string;
    applyCoords: string;
    invalidCoords: string;
    jamaatSectionTitle: string;
    jamaatSectionDesc: string;
    roadmapTitle: string;
    includedHeading: string;
    includedItems: string[];
    plannedHeading: string;
    plannedItems: string[];
    androidTitle: string;
    androidIntro: string;
    androidSteps: string[];
    cautionFooter: string;
    copySteps: string;
    copied: string;
  };
  weekdaysShort: string[];
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    appName: 'Noor Masjid Kureni',
    nav: {
      prayers: 'Prayers',
      qibla: 'Qibla',
      tasbeeh: 'Tasbeeh',
      settings: 'Settings',
      useGps: 'Locate Me',
    },
    hero: {
      guestNote: 'Guest access · No login required',
      nextPrayer: 'Next prayer',
      timeRemaining: 'Remaining',
      currentTime: 'Local time',
      locationLabel: 'Location',
      schoolHanafi: 'Hanafi Asr',
      schoolShafii: 'Standard Asr',
      today: 'Today',
    },
    prayers: {
      Fajr: 'Fajr',
      Sunrise: 'Sunrise',
      Dhuhr: 'Dhuhr',
      Asr: 'Asr',
      Maghrib: 'Maghrib',
      Isha: 'Isha',
    },
    prayerSub: {
      Fajr: 'Dawn',
      Sunrise: 'Ishraq window',
      Dhuhr: 'Midday',
      Asr: 'Afternoon',
      Maghrib: 'Sunset',
      Isha: 'Night',
    },
    schedule: {
      title: 'Daily Prayer Timetable',
      calculated: 'Calculated',
      jamaat: 'Masjid Jamaat',
      editJamaat: 'Set Local Jamaat',
      saveJamaat: 'Save Timetable',
      cancel: 'Cancel',
      clearOverrides: 'Clear All',
      jamaatPlaceholder: 'e.g. 05:15',
      jamaatHelp: 'Enter 24-hour times from the Noor Masjid Kureni notice board. Stored locally on this device.',
      current: 'Active',
      next: 'Upcoming',
      passed: 'Passed',
      loading: 'Updating prayer times from service…',
      errorTitle: 'Could not reach prayer-time service',
      errorBody: 'Check your internet connection and retry, or refer to your saved local Masjid Jamaat times below.',
      retry: 'Retry',
      cautionTitle: 'Prayer-time caution',
      cautionBody: 'Check the calculated times against the local masjid timetable before relying on them for salah.',
      todayBtn: 'Today',
      methodPrefix: 'Method',
    },
    qibla: {
      title: 'Qibla Direction',
      subtitle: 'Great-circle bearing from your active coordinates toward the Kaaba in Makkah.',
      bearingLabel: 'Qibla bearing',
      distanceLabel: 'Distance to Makkah',
      kmUnit: 'km',
      enableCompass: 'Enable Live Compass',
      compassActive: 'Live sensor active',
      compassUnsupported: 'Device compass sensor not available here. Use the dial slider below to check heading.',
      manualHeading: 'Device heading',
      alignHint: 'Rotate until the emerald pointer aligns with the top mark.',
      aligned: 'Aligned toward Qibla',
      turnLeft: 'Turn left',
      turnRight: 'Turn right',
      resetNorth: 'Reset to North',
      kaabaCoords: 'Kaaba · 21.4225° N, 39.8262° E',
      visualCaption: 'Quiet interior alignment toward the mihrab.',
    },
    tasbeeh: {
      title: 'Tasbeeh Counter',
      subtitle: 'A quiet, offline-ready dhikr counter saved automatically on this device.',
      tapToCount: 'Tap to count',
      target: 'Target',
      freeMode: 'Open',
      cycle: 'Cycle',
      totalSaved: 'Total recorded',
      undo: 'Undo',
      reset: 'Reset',
      completedCycle: 'Cycle complete',
      noteTitle: 'Content note',
      noteBody: 'Extended verified Quran and Hadith collections are planned for a future update. Only standard short dhikr phrases are shown here.',
    },
    settings: {
      title: 'Masjid Guide & Settings',
      subtitle: 'Configure language, Hanafi Asr preference, GPS location, local Jamaat times, and Android Studio build steps.',
      languageTitle: 'Language',
      languageDesc: 'Choose English, Hindi, or Urdu. Urdu switches the interface to right-to-left.',
      appearanceTitle: 'Appearance',
      lightMode: 'Light',
      darkMode: 'Dark',
      calculationTitle: 'Prayer Calculation',
      asrSchoolLabel: 'Asr Juristic Preference',
      hanafiLabel: 'Hanafi (Default)',
      hanafiDesc: 'Later Asr time (shadow length 2x object height).',
      shafiiLabel: 'Shafi’i / Standard',
      shafiiDesc: 'Earlier Asr time (shadow length 1x object height).',
      methodLabel: 'Calculation Method',
      clockFormatLabel: 'Time Format',
      format12: '12-hour',
      format24: '24-hour',
      locationTitle: 'Location & GPS Permission',
      useGpsBtn: 'Use Device GPS',
      gpsRequesting: 'Requesting location permission…',
      gpsGranted: 'Device location updated.',
      gpsDenied: 'Location permission denied. Using selected fallback coordinates.',
      gpsUnsupported: 'Geolocation is not supported in this browser.',
      presetsLabel: 'Quick locations',
      customCoordsLabel: 'Custom coordinates',
      latitudeLabel: 'Latitude',
      longitudeLabel: 'Longitude',
      locationNameLabel: 'Display label',
      applyCoords: 'Apply Coordinates',
      invalidCoords: 'Enter valid latitude (-90 to 90) and longitude (-180 to 180).',
      jamaatSectionTitle: 'Local Masjid Jamaat Times',
      jamaatSectionDesc: 'Record the posted Jamaat times from Noor Masjid Kureni so they appear beside calculated times.',
      roadmapTitle: 'Project Status',
      includedHeading: 'Included in this app',
      includedItems: [
        'Guest entry with no public login',
        'English, Hindi, and Urdu language selector (with RTL for Urdu)',
        'Location permission support with manual coordinate fallback',
        'Hanafi Asr preference set by default',
        'Live prayer times via external service (Aladhan API) with internet access',
        'Local Jamaat override editor, Qibla bearing compass, and offline Tasbeeh',
      ],
      plannedHeading: 'Not yet implemented',
      plannedItems: [
        'Secure private Admin login and admin publishing dashboard',
        'Cloud database and remote content management',
        'Push notifications for salah and masjid notices',
        'Verified Quran and Hadith content integration',
        'Play Store release and private app signing',
      ],
      androidTitle: 'Android Studio Build Instructions',
      androidIntro: 'This web environment does not include the Android SDK or Gradle compiler required to build or sign an APK. To compile the Android Studio source project:',
      androidSteps: [
        'Install Android Studio (stable version) on a Windows, Mac, or Linux computer.',
        'Extract the NOOR_MASJID_KURENI_Android_Project ZIP archive.',
        'In Android Studio, choose Open and select the extracted NOOR_MASJID_KURENI_Android_Project folder.',
        'Allow Android Studio to download the Android Gradle Plugin and Android SDK Platform 35 if prompted.',
        'Wait for Gradle Sync to complete.',
        'Choose Build > Build Bundle(s) / APK(s) > Build APK(s).',
        'Locate the debug APK at app/build/outputs/apk/debug/app-debug.apk.',
        'For a shareable release APK, use Build > Generate Signed Bundle / APK and keep your private signing key safe.',
      ],
      cautionFooter: 'Always verify calculated prayer times against the local Noor Masjid Kureni timetable.',
      copySteps: 'Copy Instructions',
      copied: 'Copied',
    },
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
  hi: {
    appName: 'नूर मस्जिद कुरेनी',
    nav: {
      prayers: 'नमाज़',
      qibla: 'क़िबला',
      tasbeeh: 'तस्बीह',
      settings: 'सेटिंग्स',
      useGps: 'मेरा स्थान',
    },
    hero: {
      guestNote: 'मेहमान प्रवेश · लॉगिन ज़रूरी नहीं',
      nextPrayer: 'अगली नमाज़',
      timeRemaining: 'शेष समय',
      currentTime: 'स्थानीय समय',
      locationLabel: 'स्थान',
      schoolHanafi: 'हनफ़ी असर',
      schoolShafii: 'मानक असर',
      today: 'आज',
    },
    prayers: {
      Fajr: 'फ़ज्र',
      Sunrise: 'तुलु-ए-आफ़ताब',
      Dhuhr: 'ज़ुहर',
      Asr: 'असर',
      Maghrib: 'मग़रिब',
      Isha: 'इशा',
    },
    prayerSub: {
      Fajr: 'सुबह',
      Sunrise: 'सूर्योदय / इशराक़',
      Dhuhr: 'दोपहर',
      Asr: 'शाम से पहले',
      Maghrib: 'सूर्यास्त',
      Isha: 'रात',
    },
    schedule: {
      title: 'दैनिक नमाज़ समय-सारणी',
      calculated: 'गणना समय',
      jamaat: 'मस्जिद जमाअत',
      editJamaat: 'स्थानीय जमाअत लिखें',
      saveJamaat: 'सहेजें',
      cancel: 'रद्द करें',
      clearOverrides: 'सब हटाएँ',
      jamaatPlaceholder: 'जैसे 05:15',
      jamaatHelp: 'नूर मस्जिद कुरेनी के बोर्ड से 24 घंटे के प्रारूप में समय लिखें। यह इसी डिवाइस पर सेव रहेगा।',
      current: 'चालू',
      next: 'अगली',
      passed: 'समाप्त',
      loading: 'इंटरनेट से नमाज़ के समय अपडेट हो रहे हैं…',
      errorTitle: 'नमाज़ समय सेवा उपलब्ध नहीं है',
      errorBody: 'इंटरनेट कनेक्शन जाँचकर पुनः प्रयास करें, या नीचे सहेजा गया स्थानीय जमाअत समय देखें।',
      retry: 'पुनः प्रयास करें',
      cautionTitle: 'नमाज़ समय सावधानी',
      cautionBody: 'नमाज़ के लिए इन समयों पर भरोसा करने से पहले स्थानीय मस्जिद की समय-सारणी से मिलान अवश्य करें।',
      todayBtn: 'आज',
      methodPrefix: 'पद्धति',
    },
    qibla: {
      title: 'क़िबला दिशा',
      subtitle: 'आपके चुने हुए स्थान से मक्का शरीफ़ के काबा की ओर दिशा।',
      bearingLabel: 'क़िबला कोण',
      distanceLabel: 'मक्का से दूरी',
      kmUnit: 'किमी',
      enableCompass: 'लाइव कंपास चालू करें',
      compassActive: 'लाइव सेंसर सक्रिय',
      compassUnsupported: 'इस डिवाइस पर कंपास सेंसर उपलब्ध नहीं है। नीचे स्लाइडर से दिशा जाँचें।',
      manualHeading: 'डिवाइस दिशा',
      alignHint: 'जब तक हरा सूचक ऊपर के निशान पर न आए, तब तक घुमाएँ।',
      aligned: 'क़िबला दिशा की सीध में',
      turnLeft: 'बाईं ओर मुड़ें',
      turnRight: 'दाईं ओर मुड़ें',
      resetNorth: 'उत्तर पर रीसेट करें',
      kaabaCoords: 'काबा · 21.4225° N, 39.8262° E',
      visualCaption: 'मेहराब की ओर शांत ध्यान।',
    },
    tasbeeh: {
      title: 'तस्बीह काउंटर',
      subtitle: 'बिना इंटरनेट चलने वाला ज़िक्र काउंटर, इसी डिवाइस पर सुरक्षित रहता है।',
      tapToCount: 'गिनने के लिए दबाएँ',
      target: 'लक्ष्य',
      freeMode: 'खुला',
      cycle: 'चक्र',
      totalSaved: 'कुल गिनती',
      undo: 'पीछे',
      reset: 'रीसेट',
      completedCycle: 'चक्र पूरा हुआ',
      noteTitle: 'सामग्री सूचना',
      noteBody: 'प्रमाणित क़ुरआन और हदीस संग्रह भविष्य के अपडेट में जोड़े जाएँगे। अभी केवल प्रचलित संक्षिप्त ज़िक्र दिए गए हैं।',
    },
    settings: {
      title: 'मस्जिद गाइड और सेटिंग्स',
      subtitle: 'भाषा, हनफ़ी असर प्राथमिकता, GPS स्थान, स्थानीय जमाअत समय और Android Studio बिल्ड निर्देश बदलें।',
      languageTitle: 'भाषा',
      languageDesc: 'अंग्रेज़ी, हिन्दी या उर्दू चुनें। उर्दू चुनने पर लेआउट दाएँ से बाएँ हो जाएगा।',
      appearanceTitle: 'थीम',
      lightMode: 'लाइट',
      darkMode: 'डार्क',
      calculationTitle: 'समय गणना',
      asrSchoolLabel: 'असर फ़िक़ही प्राथमिकता',
      hanafiLabel: 'हनफ़ी (डिफ़ॉल्ट)',
      hanafiDesc: 'देर से असर (साया दोगुना होने पर)।',
      shafiiLabel: 'शाफ़ई / मानक',
      shafiiDesc: 'जल्दी असर (साया बराबर होने पर)।',
      methodLabel: 'गणना पद्धति',
      clockFormatLabel: 'समय प्रारूप',
      format12: '12-घंटे',
      format24: '24-घंटे',
      locationTitle: 'स्थान और GPS अनुमति',
      useGpsBtn: 'डिवाइस GPS उपयोग करें',
      gpsRequesting: 'स्थान अनुमति मांगी जा रही है…',
      gpsGranted: 'डिवाइस का स्थान अपडेट हो गया।',
      gpsDenied: 'स्थान अनुमति नहीं मिली। चुने गए निर्देशांक उपयोग हो रहे हैं।',
      gpsUnsupported: 'इस ब्राउज़र में लोकेशन सेवा उपलब्ध नहीं है।',
      presetsLabel: 'प्रमुख स्थान',
      customCoordsLabel: 'कस्टम निर्देशांक',
      latitudeLabel: 'अक्षांश (Latitude)',
      longitudeLabel: 'देशांतर (Longitude)',
      locationNameLabel: 'स्थान का नाम',
      applyCoords: 'निर्देशांक लागू करें',
      invalidCoords: 'सही अक्षांश (-90 से 90) और देशांतर (-180 से 180) दर्ज करें।',
      jamaatSectionTitle: 'स्थानीय मस्जिद जमाअत समय',
      jamaatSectionDesc: 'नूर मस्जिद कुरेनी के सूचना बोर्ड के जमाअत समय यहाँ सेव करें।',
      roadmapTitle: 'प्रोजेक्ट स्थिति',
      includedHeading: 'इस ऐप में शामिल',
      includedItems: [
        'बिना लॉगिन के मेहमान प्रवेश',
        'अंग्रेज़ी, हिन्दी और उर्दू भाषा चयन (उर्दू में RTL)',
        'स्थान अनुमति सहायता और मैनुअल निर्देशांक विकल्प',
        'डिफ़ॉल्ट रूप से हनफ़ी असर प्राथमिकता',
        'इंटरनेट सेवा (Aladhan API) से लाइव नमाज़ समय',
        'स्थानीय जमाअत संपादक, क़िबला कंपास और ऑफ़लाइन तस्बीह',
      ],
      plannedHeading: 'अभी लागू नहीं',
      plannedItems: [
        'सुरक्षित निजी एडमिन लॉगिन और प्रकाशन डैशबोर्ड',
        'क्लाउड डेटाबेस और रिमोट सामग्री प्रबंधन',
        'नमाज़ और मस्जिद सूचनाओं के लिए पुश नोटिफ़िकेशन',
        'प्रमाणित क़ुरआन और हदीस सामग्री एकीकरण',
        'Play Store रिलीज़ और ऐप साइनिंग',
      ],
      androidTitle: 'Android Studio बिल्ड निर्देश',
      androidIntro: 'इस वेब वातावरण में APK बनाने के लिए Android SDK/Gradle नहीं है। Android प्रोजेक्ट बनाने के लिए:',
      androidSteps: [
        'Windows, Mac या Linux कंप्यूटर पर Android Studio इंस्टॉल करें।',
        'NOOR_MASJID_KURENI_Android_Project ZIP फ़ाइल को एक्सट्रैक्ट करें।',
        'Android Studio में Open चुनें और एक्सट्रैक्ट किए गए फ़ोल्डर को खोलें।',
        'पूछे जाने पर Android Gradle Plugin और SDK Platform 35 डाउनलोड होने दें।',
        'Gradle Sync पूरा होने की प्रतीक्षा करें।',
        'Build > Build Bundle(s) / APK(s) > Build APK(s) चुनें।',
        'डिबग APK app/build/outputs/apk/debug/app-debug.apk पर बनेगी।',
        'रिलीज़ APK के लिए Build > Generate Signed Bundle / APK का उपयोग करें और अपनी की सुरक्षित रखें।',
      ],
      cautionFooter: 'नमाज़ के समय का मिलान हमेशा नूर मस्जिद कुरेनी की स्थानीय समय-सारणी से करें।',
      copySteps: 'निर्देश कॉपी करें',
      copied: 'कॉपी हो गया',
    },
    weekdaysShort: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
  },
  ur: {
    appName: 'نور مسجد کرینی',
    nav: {
      prayers: 'نماز',
      qibla: 'قبلہ',
      tasbeeh: 'تسبیح',
      settings: 'ترتیبات',
      useGps: 'میرا مقام',
    },
    hero: {
      guestNote: 'مہمان رسائی · لاگ ان ضروری نہیں',
      nextPrayer: 'اگلی نماز',
      timeRemaining: 'باقی وقت',
      currentTime: 'مقامی وقت',
      locationLabel: 'مقام',
      schoolHanafi: 'حنفی عصر',
      schoolShafii: 'معیاری عصر',
      today: 'آج',
    },
    prayers: {
      Fajr: 'فجر',
      Sunrise: 'طلوع آفتاب',
      Dhuhr: 'ظہر',
      Asr: 'عصر',
      Maghrib: 'مغرب',
      Isha: 'عشاء',
    },
    prayerSub: {
      Fajr: 'صبح صادق',
      Sunrise: 'اشراق کا وقت',
      Dhuhr: 'دوپہر',
      Asr: 'سہ پہر',
      Maghrib: 'غروب آفتاب',
      Isha: 'رات',
    },
    schedule: {
      title: 'روزانہ نماز کے اوقات',
      calculated: 'حسابی وقت',
      jamaat: 'مسجد جماعت',
      editJamaat: 'مقامی جماعت لکھیں',
      saveJamaat: 'محفوظ کریں',
      cancel: 'منسوخ کریں',
      clearOverrides: 'سب صاف کریں',
      jamaatPlaceholder: 'مثلاً 05:15',
      jamaatHelp: 'نور مسجد کرینی کے نوٹس بورڈ سے 24 گھنٹے کے فارمیٹ میں وقت لکھیں۔ یہ اسی ڈیوائس پر محفوظ رہے گا۔',
      current: 'جاری',
      next: 'اگلی',
      passed: 'گزر گئی',
      loading: 'انٹرنیٹ سے نماز کے اوقات حاصل کیے جا رہے ہیں…',
      errorTitle: 'نماز کے اوقات کی سروس دستیاب نہیں',
      errorBody: 'انٹرنیٹ کنکشن چیک کرکے دوبارہ کوشش کریں، یا نیچے محفوظ شدہ مقامی جماعت کے اوقات دیکھیں۔',
      retry: 'دوبارہ کوشش کریں',
      cautionTitle: 'اوقات نماز کی احتیاط',
      cautionBody: 'نماز کے لیے ان حسابی اوقات پر انحصار کرنے سے پہلے مقامی مسجد کے ٹائم ٹیبل سے تصدیق ضرور کر لیں۔',
      todayBtn: 'آج',
      methodPrefix: 'طریقہ',
    },
    qibla: {
      title: 'سمت قبلہ',
      subtitle: 'آپ کے منتخب کردہ مقام سے مکہ مکرمہ میں خانہ کعبہ کی سمت۔',
      bearingLabel: 'قبلہ زاویہ',
      distanceLabel: 'مکہ سے فاصلہ',
      kmUnit: 'کلومیٹر',
      enableCompass: 'لائیو کمپاس چلائیں',
      compassActive: 'لائیو سینسر فعال',
      compassUnsupported: 'اس ڈیوائس پر کمپاس سینسر دستیاب نہیں۔ نیچے سلائیڈر سے رخ دیکھیں۔',
      manualHeading: 'ڈیوائس کا رخ',
      alignHint: 'سبز نشان کو اوپر کے نشان کے برابر کریں۔',
      aligned: 'قبلہ کی سمت درست ہے',
      turnLeft: 'بائیں مڑیں',
      turnRight: 'دائیں مڑیں',
      resetNorth: 'شمال پر ری سیٹ کریں',
      kaabaCoords: 'کعبہ · 21.4225° N, 39.8262° E',
      visualCaption: 'محراب کی جانب پرسکون توجہ۔',
    },
    tasbeeh: {
      title: 'تسبیح کاؤنٹر',
      subtitle: 'آف لائن ذکر کاؤنٹر جو خودکار طور پر اسی ڈیوائس پر محفوظ ہوتا ہے۔',
      tapToCount: 'گننے کے لیے دبائیں',
      target: 'ہدف',
      freeMode: 'آزاد',
      cycle: 'چکر',
      totalSaved: 'کل شمار',
      undo: 'واپس',
      reset: 'ری سیٹ',
      completedCycle: 'چکر مکمل ہوا',
      noteTitle: 'مواد کی وضاحت',
      noteBody: 'مصدقہ قرآن و حدیث کا مکمل ذخیرہ آئندہ اپ ڈیٹ میں شامل ہوگا۔ فی الحال صرف معروف مختصر اذکار شامل ہیں۔',
    },
    settings: {
      title: 'مسجد گائیڈ اور ترتیبات',
      subtitle: 'زبان، حنفی عصر کی ترجیح، جی پی ایس مقام، مقامی جماعت کے اوقات اور اینڈرائیڈ بلڈ ہدایات۔',
      languageTitle: 'زبان',
      languageDesc: 'انگریزی، ہندی یا اردو منتخب کریں۔ اردو پر پورا ڈسپلے دائیں سے بائیں ہو جائے گا۔',
      appearanceTitle: 'تھیم',
      lightMode: 'روشن',
      darkMode: 'تاریک',
      calculationTitle: 'حسابِ اوقات',
      asrSchoolLabel: 'عصر فقہی ترجیح',
      hanafiLabel: 'حنفی (ڈیفالٹ)',
      hanafiDesc: 'عصر مثلین پر (سایہ دوگنا ہونے پر)۔',
      shafiiLabel: 'شافعی / معیاری',
      shafiiDesc: 'عصر مثل اول پر (سایہ برابر ہونے پر)۔',
      methodLabel: 'طریقۂ حساب',
      clockFormatLabel: 'وقت کا انداز',
      format12: '12 گھنٹے',
      format24: '24 گھنٹے',
      locationTitle: 'مقام اور جی پی ایس اجازت',
      useGpsBtn: 'ڈیوائس جی پی ایس استعمال کریں',
      gpsRequesting: 'مقام کی اجازت لی جا رہی ہے…',
      gpsGranted: 'ڈیوائس کا مقام اپ ڈیٹ ہو گیا۔',
      gpsDenied: 'مقام کی اجازت نہیں ملی۔ منتخب کردہ مقام استعمال ہو رہا ہے۔',
      gpsUnsupported: 'اس براؤزر میں لوکیشن سروس دستیاب نہیں۔',
      presetsLabel: 'منتخب مقامات',
      customCoordsLabel: 'اپنے کوآرڈینیٹس لکھیں',
      latitudeLabel: 'عرض البلد (Latitude)',
      longitudeLabel: 'طول البلد (Longitude)',
      locationNameLabel: 'مقام کا نام',
      applyCoords: 'لاگو کریں',
      invalidCoords: 'درست عرض البلد (-90 تا 90) اور طول البلد (-180 تا 180) درج کریں۔',
      jamaatSectionTitle: 'مقامی مسجد جماعت کے اوقات',
      jamaatSectionDesc: 'نور مسجد کرینی کے بورڈ کے مطابق جماعت کے اوقات یہاں محفوظ کریں۔',
      roadmapTitle: 'پروجیکٹ کی صورتحال',
      includedHeading: 'اس ایپ میں موجود',
      includedItems: [
        'عوامی لاگ ان کے بغیر مہمان رسائی',
        'انگریزی، ہندی اور اردو زبان کا انتخاب (اردو RTL کے ساتھ)',
        'مقام کی اجازت اور دستی کوآرڈینیٹس کی سہولت',
        'ڈیفالٹ حنفی عصر کی ترجیح',
        'بیرونی سروس (Aladhan API) سے لائیو نماز اوقات',
        'مقامی جماعت ٹائم ٹیبل، قبلہ کمپاس اور آف لائن تسبیح',
      ],
      plannedHeading: 'ابھی شامل نہیں',
      plannedItems: [
        'محفوظ نجی ایڈمن لاگ ان اور پبلشنگ ڈیش بورڈ',
        'کلاؤڈ ڈیٹا بیس اور ریموٹ مواد کا نظام',
        'نماز اور مسجد اعلانات کے لیے پش نوٹیفکیشنز',
        'مصدقہ قرآن و حدیث کا مکمل انضمام',
        'پلے اسٹور ریلیز اور ایپ سائننگ',
      ],
      androidTitle: 'Android Studio بلڈ ہدایات',
      androidIntro: 'اس ویب ماحول میں APK بنانے کے لیے Android SDK/Gradle موجود نہیں ہے۔ اینڈرائیڈ پروجیکٹ بنانے کے لیے:',
      androidSteps: [
        'ونڈوز، میک یا لینکس کمپیوٹر پر Android Studio انسٹال کریں۔',
        'NOOR_MASJID_KURENI_Android_Project زِپ فائل کو ایکسٹریکٹ کریں۔',
        'Android Studio میں Open منتخب کرکے نکالا گیا فولڈر کھولیں۔',
        'اگر کہا جائے تو Android Gradle Plugin اور SDK Platform 35 ڈاؤن لوڈ ہونے دیں۔',
        'Gradle Sync مکمل ہونے کا انتظار کریں۔',
        'Build > Build Bundle(s) / APK(s) > Build APK(s) منتخب کریں۔',
        'ڈیبگ APK فائل app/build/outputs/apk/debug/app-debug.apk میں بن جائے گی۔',
        'شیئر کرنے کے قابل ریلیز APK کے لیے Generate Signed Bundle / APK استعمال کریں اور اپنی کلید محفوظ رکھیں۔',
      ],
      cautionFooter: 'ہمیشہ نور مسجد کرینی کے مقامی ٹائم ٹیبل سے نماز کے اوقات کی تصدیق کریں۔',
      copySteps: 'ہدایات کاپی کریں',
      copied: 'کاپی ہو گیا',
    },
    weekdaysShort: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
  },
};
