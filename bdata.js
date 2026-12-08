/* مقارنة معقل: كل بند معه مصدره. تاريخ جمع المصادر 2026-12-04. */
const B_DATE="4 ديسمبر 2026";
const B = [
{c:"الولايات المتحدة",items:[
 {n:"CrowdStrike",f:"حماية الأجهزة (EDR)",
  pros:[{t:"منصة Falcon حصلت على تفويض FedRAMP بمستوى High، وهي مدرجة في سوق FedRAMP.",s:"إعلان الشركة 19 مارس 2025 + صفحة سوق FedRAMP",u:["https://www.crowdstrike.com/en-us/press-releases/crowdstrike-falcon-platform-earns-fedramp-high-authorization/","https://www.fedramp.gov/marketplace/products/FR1807853629A/"]}],
  cons:[{t:"في 19 يوليو 2024 أدى تحديث محتوى لمستشعر ويندوز إلى انهيار الأنظمة. تقول الشركة في تحليلها الجذري إن المستشعر توقع 20 حقلاً والتحديث قدّم 21، فحدثت قراءة ذاكرة خارج الحدود. وتذكر أن نحو 99% من المستشعرات عادت للعمل حتى 29 يوليو 2024.",s:"التحليل الجذري المنشور من الشركة",u:["https://www.crowdstrike.com/wp-content/uploads/2024/08/Executive-Summary_Root-Cause-Analysis_Channel-File-291.pdf"]}]},
 {n:"Palo Alto Networks",f:"جدران نارية",
  pros:[{t:"عائلة جدران PA مع PAN-OS 11.2 لها شهادة Common Criteria في برنامج NIAP الأمريكي.",s:"صفحة المنتج في NIAP",u:["https://www.niap-ccevs.org/products/11482"]}],
  cons:[{t:"الثغرة CVE-2024-3400 في GlobalProtect (حقن أوامر، شدتها 10 من 10 حسب إشعار الشركة) أضافتها CISA إلى كتالوج الثغرات المستغلة في 12 أبريل 2024.",s:"CISA + إشعار الشركة الأمني",u:["https://www.cisa.gov/news-events/alerts/2024/04/12/cisa-adds-one-known-exploited-vulnerability-catalog","https://securityadvisories.paloaltonetworks.com/CVE-2024-3400"]}]}]},
{c:"المملكة المتحدة",items:[
 {n:"Sophos",f:"حماية الأجهزة وجدران نارية",
  pros:[{t:"منتجاتها للمؤسسات نالت جوائز عديدة في اختبارات AV-Comparatives لعام 2025.",s:"AV-Comparatives، 3 مارس 2026",u:["https://av-comparatives.org/av-comparatives-awards-2025-for-sophos/"]}],
  cons:[{t:"الثغرة CVE-2022-1040 في بوابة المستخدم وواجهة الإدارة لجدار Sophos سمحت بتجاوز المصادقة وتنفيذ أوامر عن بعد. ذكرت CISA أنها مستغلة وطلبت من الجهات الاتحادية الترقيع، وتقول Sophos إنها أصلحتها.",s:"إشعار Sophos + BleepingComputer 31 مارس 2022",u:["https://www.sophos.com/en-us/security-advisories/sophos-sa-20220325-sfos-rce","https://www.bleepingcomputer.com/news/security/cisa-orders-agencies-to-patch-actively-exploited-sophos-firewall-bug/"]}]},
 {n:"Darktrace",f:"كشف التهديدات",
  pros:[{t:"تعرض في مركز الثقة لديها شهادتي ISO 27001:2022 وISO 27018:2019. هذا ادعاء من الشركة نفسها عن شهاداتها.",s:"مركز الثقة لدى Darktrace",u:["https://trust.darktrace.com/"]}],
  cons:[]}]},
{c:"إسرائيل",items:[
 {n:"Check Point",f:"جدران نارية وحماية الشبكات",
  pros:[{t:"شاركت في تقييمات MITRE ATT&CK للمؤسسات 2024، ونتائج المشاركين منشورة علناً على موقع MITRE.",s:"موقع MITRE Engenuity",u:["https://evals.mitre.org/results/enterprise/checkpoint"]}],
  cons:[{t:"الثغرة CVE-2024-24919 (كشف معلومات في بوابات Quantum عند تفعيل الوصول عن بعد) أضافتها CISA إلى كتالوج الثغرات المستغلة في 30 مايو 2024.",s:"CISA + إشعار الشركة",u:["https://www.cisa.gov/news-events/alerts/2024/05/30/cisa-adds-two-known-exploited-vulnerabilities-catalog","https://advisories.checkpoint.com/defense/advisories/public/2024/cpai-2024-0353.html/"]}]},
 {n:"CyberArk",f:"أمن الهوية والصلاحيات",
  pros:[{t:"أعلنت Palo Alto Networks في 30 يوليو 2025 اتفاقاً للاستحواذ عليها. الوصف الوارد في الإعلان وصف من المشتري.",s:"بيان Palo Alto Networks",u:["https://www.paloaltonetworks.com/company/press/2025/palo-alto-networks-announces-agreement-to-acquire-cyberark--the-identity-security-leader"]}],
  cons:[{t:"ثغرات في Conjur (5 ثغرات، منها تجاوز مصادقة وتنفيذ أوامر عن بعد) يمكن ربطها لتنفيذ أوامر دون مصادقة. أعلنت الشركة الإصلاحات في 15 يوليو 2025.",s:"SecurityWeek، 6 أغسطس 2025",u:["https://www.securityweek.com/enterprise-secrets-exposed-by-cyberark-conjur-vulnerabilities/"]}]}]},
{c:"ألمانيا",items:[
 {n:"G DATA",f:"مضاد فيروسات",
  pros:[{t:"نالت جوائز عديدة في اختبارات AV-Comparatives لعام 2025.",s:"AV-Comparatives، 3 مارس 2026",u:["https://av-comparatives.org/av-comparatives-awards-2025-for-g-data/"]}],
  cons:[{t:"نشرت مبادرة ZDI ثغرتين لرفع الصلاحيات المحلية في G DATA Total Security. الأولى أُصلحت في الإصدار 25.5.20.121. الثانية نُشرت في 18 نوفمبر 2026 كثغرة بلا إصلاح، وتذكر ZDI أن الشركة أكدت المشكلة وقالت إن الإصلاح قيد العمل ولم تحدد موعداً حتى 12 أغسطس 2026.",s:"استشارتا ZDI-26-432 وZDI-26-1030",u:["https://www.zerodayinitiative.com/advisories/ZDI-26-432/","https://www.zerodayinitiative.com/advisories/ZDI-26-1030/"]}]},
 {n:"secunet",f:"اتصالات مشفرة للجهات الحكومية (SINA)",
  pros:[{t:"قائمة BSI للمنتجات المعتمدة تتضمن منتجات SINA من secunet، منها SINA Workstation H 3.6.x المعتمد حتى مستوى GEHEIM (سري) من 1 أبريل 2026 إلى 31 ديسمبر 2027.",s:"قائمة منتجات SINA المعتمدة لدى BSI",u:["https://www.bsi.bund.de/DE/Themen/Oeffentliche-Verwaltung/Zulassung/SINA/Produkte/produkte.html"]}],
  cons:[]},
 {n:"Utimaco",f:"وحدات تشفير عتادية (HSM)",
  pros:[{t:"منتج CryptoServer Se-Series Gen2 CP5 حاصل على شهادة Common Criteria رقم NSCIB-CC-2300142-02 بمستوى EAL4 مع AVA_VAN.5.",s:"بوابة Common Criteria",u:["https://www.commoncriteriaportal.org/nfs/ccpfiles/files/epfiles/NSCIB-CC-2300142-02-Cert.pdf"]}],
  cons:[]}]},
{c:"فرنسا",items:[
 {n:"Stormshield",f:"جدران نارية",
  pros:[{t:"سلسلة Stormshield Network Security حاصلة على Common Criteria EAL4+ (شهادة ANSSI-CC-2023/62) وعلى التأهيل القياسي من ANSSI في مارس 2024.",s:"إعلانا الشركة + بوابة Common Criteria",u:["https://www.stormshield.com/news/common-criteria-eal4-certification-for-sns-offering/","https://www.stormshield.com/news/anssi-qualification-for-sns-offering/","https://www.commoncriteriaportal.org/nfs/ccpfiles/files/epfiles/certificat-CC-2023_62fr.pdf"]}],
  cons:[]},
 {n:"Thales",f:"وحدات تشفير عتادية (HSM) وأمن البيانات",
  pros:[{t:"وحدة Luna K7 لها شهادة FIPS 140-3 بمستوى 3 (الشهادة رقم 4684، الحالة: فعالة) في برنامج NIST.",s:"برنامج NIST CMVP",u:["https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/4684"]}],
  cons:[{t:"في نوفمبر 2022 أكدت Thales نشر بيانات تخص المجموعة على الويب المظلم. ويروي مدير أمن المعلومات فيها في LeMagIT تفاصيل الحادثة، ويصف ادعاء LockBit بوقوع هجوم على المجموعة بأنه ادعاء بغير وجه حق.",s:"Reuters 11 نوفمبر 2022 + LeMagIT",u:["https://www.reuters.com/technology/hackers-release-thales-data-dark-web-franceinfo-says-2022-11-11/","https://www.lemagit.fr/actualites/365531452/Ransomware-dans-les-coulisses-de-la-fausse-revendication-de-LockBit-contre-Thales"]}]}]},
{c:"روسيا",items:[
 {n:"Kaspersky",f:"مضاد فيروسات وأمن مؤسسات",
  pros:[{t:"اجتازت تدقيق SOC 2 من النوع الثاني على عمليات تطوير قواعد المضاد وإصدارها، وتقول إنها تخضع له بانتظام منذ 2019. هذا بيان من الشركة عن تدقيق مستقل.",s:"بيان الشركة 4 سبتمبر 2026",u:["https://www.kaspersky.com/about/press-releases/kaspersky-successfully-completes-soc-2-audit-demonstrating-continued-maturity-of-its-security-controls"]}],
  cons:[{t:"أصدرت وزارة التجارة الأمريكية (BIS) في 20 يونيو 2024 قراراً نهائياً يمنع Kaspersky Lab, Inc. من تقديم برامج المضاد والمنتجات الأمنية في الولايات المتحدة أو لأشخاص أمريكيين، وأضافت ثلاث كيانات تابعة إلى قائمة الكيانات. هذا قرار إداري ينقله المصدر، ولا نحكم عليه.",s:"بيان BIS",u:["https://www.bis.gov/press-release/commerce-department-prohibits-russian-kaspersky-software-u.s.-customers"]}]},
 {n:"Positive Technologies",f:"تقييم الثغرات وكشف التهديدات",
  pros:[{t:"منتج MaxPatrol EDR حصل على شهادة مطابقة من FSTEC الروسية بمستوى الثقة الرابع (مايو 2024).",s:"خبر الشركة",u:["https://ptsecurity.com/about/news/max-patrol-edr-poluchil-sertifikat-sootvetstviya-fstek-rossii/"]}],
  cons:[{t:"أدرجت وزارة الخزانة الأمريكية الشركة ضمن عقوبات في 15 أبريل 2021. والشركة نفت الاتهامات في بيان 16 أبريل 2021.",s:"بيان وزارة الخزانة + بيان الشركة",u:["https://home.treasury.gov/news/press-releases/jy0127","https://positechglobal.com/en/about/news/positive-technologies-official-statement-following-u-s-sanctions/"]}]}]},
{c:"الصين",items:[
 {n:"Qihoo 360",f:"مضاد فيروسات وأمن إنترنت",
  pros:[{t:"وصفها مكتب محاماة دولي بأنها اسم مألوف في الصين منذ أكثر من عشر سنوات. هذا مؤشر انتشار وليس تقييماً تقنياً.",s:"مقال Faegre Drinker 2020",u:["https://www.faegredrinker.com/en/insights/publications/2020/5/commerce-department-adds-another-33-chinese-entities-and-research-institutions-to-the-entity-list"]}],
  cons:[{t:"في مايو 2020 أضافت وزارة التجارة الأمريكية Qihoo 360 Technology إلى قائمة الكيانات ضمن 24 كياناً صينياً ذكرت أنها تمثل خطراً كبيراً في دعم مشتريات للاستخدام العسكري. وفي 2015 قالت ثلاثة مختبرات اختبار إن الشركة بدّلت محرك الفحص في النسخ المقدمة للاختبار، وسحبت شهاداتها.",s:"وزارة التجارة 22 مايو 2020 + Computerworld 1 مايو 2015",u:["https://2017-2021.commerce.gov/news/press-releases/2020/05/commerce-department-add-two-dozen-chinese-companies-ties-wmd-and.html","https://www.computerworld.com/article/1368402/antivirus-test-labs-call-out-chinese-security-company-as-cheat.html"]}]},
 {n:"NSFOCUS",f:"الحماية من هجمات DDoS",
  pros:[{t:"تقول الشركة إن تقرير IDC لحصص سوق عتاد الحماية من DDoS في الصين (29 يونيو 2023) وضعها في الصدارة. الرقم من مدونة الشركة نقلاً عن IDC.",s:"مدونة NSFOCUS",u:["https://nsfocusglobal.com/nsfocus-continuously-dominating-the-anti-ddos-hardware-market-in-china-with-unparalleled-market-share/"]}],
  cons:[]}]},
{c:"اليابان",items:[
 {n:"Trend Micro",f:"حماية الأجهزة والسحابة",
  pros:[{t:"ورد اسمها في التقرير الملخص لـ AV-Comparatives لعام 2025: نالت جوائز متعددة منها Advanced+ في الأداء.",s:"AV-Comparatives، التقرير الملخص 2025",u:["https://av-comparatives.org/tests/summary-report-2025/"]}],
  cons:[{t:"الثغرة CVE-2023-41179 (تنفيذ أوامر عن بعد عبر وحدة إزالة مضاد خارجي) في Apex One وWorry-Free أضافتها CISA إلى كتالوج الثغرات المستغلة في 21 سبتمبر 2023.",s:"CISA + NVD",u:["https://www.cisa.gov/news-events/alerts/2023/09/21/cisa-adds-one-known-exploited-vulnerability-catalog","https://nvd.nist.gov/vuln/detail/cve-2023-41179"]}]}],
  note:"اكتفينا بشركة واحدة لأن بحثنا لم يجد مصدراً ثانياً يستوفي القاعدة في هذه الجولة."},
{c:"كوريا الجنوبية",items:[
 {n:"AhnLab",f:"مضاد فيروسات (V3)",
  pros:[{t:"منتج V3 Internet Security مدرج بشهادة Certified في صفحة AV-TEST للشركة.",s:"AV-TEST",u:["https://www.av-test.org/en/antivirus/home-windows/manufacturer/ahnlab/"]}],
  cons:[]},
 {n:"SK Shieldus",f:"خدمات أمن معلومات",
  pros:[],
  cons:[{t:"أكدت الشركة في أكتوبر 2025 تسرب بعض مستندات العمل من بريد شخصي لأحد موظفيها، وأبلغت الجهة الكورية للأمن (KISA).",s:"Asia Business Daily، 18 أكتوبر 2025",u:["https://www.asiae.co.kr/en/article/2025101817181466812"]}]}]},
{c:"الهند",items:[
 {n:"Quick Heal (Seqrite)",f:"مضاد فيروسات وأمن مؤسسات",
  pros:[{t:"نالت جوائز في اختبارات AV-Comparatives للمستهلكين لعام 2024.",s:"AV-Comparatives، فبراير 2025",u:["https://av-comparatives.org/av-comparatives-awards-2024-for-quick-heal/"]}],
  cons:[{t:"الثغرة CVE-2023-31497 في Seqrite Endpoint Security (كل الإصدارات قبل 8.0) تتيح رفع الصلاحيات إلى root بملف تنفيذي مصمم.",s:"سجل CVE عبر Tenable",u:["https://www.tenable.com/cve/CVE-2023-31497"]}]},
 {n:"K7 Computing",f:"مضاد فيروسات",
  pros:[{t:"نالت جوائز عديدة في اختبارات AV-Comparatives لعام 2025.",s:"AV-Comparatives، 3 مارس 2026",u:["https://av-comparatives.org/av-comparatives-awards-2025-for-k7/"]}],
  cons:[]}]},
{c:"الخليج (الإمارات)",items:[
 {n:"Help AG",f:"خدمات أمن مُدارة",
  pros:[{t:"مركز عملياتها الأمنية حصل على شهادة مركز دبي للأمن الإلكتروني (DESC) تشمل الخدمات الأمنية المُدارة وخدمات الضوابط المُدارة. الخبر من الشركة.",s:"خبر الشركة 3 يونيو 2026",u:["https://www.helpag.com/media_sources/help-ag-strengthens-cybersecurity-leadership-with-desc-soc-certification/"]}],
  cons:[]},
 {n:"CPX",f:"استجابة للحوادث واختبار اختراق",
  pros:[{t:"مدرجة في سوق CREST في فئتي إدارة الحوادث واختبار الأمان.",s:"سوق CREST",u:["https://marketplace.crest.org/supplier/cpx/"]}],
  cons:[]}],
  note:"لم نجد في مصر شركة تستوفي قاعدة المصدر في هذه الجولة، فلم ندرج أحداً."}
];
/* ما أخذه معقل ورده على نقاط الضعف: كل صف مرتبط بالمقارنة وبما في الموقع فعلاً */
const B_LESSONS=[
 {from:"شهادات مستقلة وقوائم رسمية (Common Criteria، FedRAMP، BSI، ANSSI، FSTEC، DESC، AV-Comparatives، AV-TEST)",took:"أن الادعاء بلا مصدر خارجي لا يُعتمد. لذلك لكل أداة في معقل ترخيصها ورابطها الرسمي ومستودع مصدرها، وفي ذيل كل صفحة أن الأدوات لم نختبرها بأنفسنا.",ans:"معقل لا يحمل أي شهادة ولا يدّعيها. نقطة الضعف عندنا أن الأدوات الحرة غالباً بلا شهادة تجارية. الرد: قائمة خط الأساس تطلب أن يُراجَع الاختبار المستقل للأداة قبل اعتمادها.",link:"baseline.html#endpoint"},
 {from:"ثغرات في منتجات الأمن نفسها (PAN-OS، Check Point، Sophos، Trend Micro، Seqrite، CyberArk، G DATA)",took:"أن أداة الحماية قد تصير بوابة الاختراق. لذلك خطوة الشبكة في الخطة تشترط ألا تظهر واجهات الإدارة على الإنترنت، وخط الأساس يطلب الترقيع التلقائي، وطبقة المراقبة فيها فحص ثغرات دوري.",ans:"الأدوات الحرة فيها ثغرات أيضاً، ومعقل لا يدّعي غير ذلك. الرد: دليل الحادث يغطي الحساب المخترق والجهاز المصاب، والنسخ الاحتياطي غير المتصل يبقى خط الدفاع الأخير.",link:"index.html"},
 {from:"تحديث واحد أوقف أجهزة كثيرة (CrowdStrike، يوليو 2024)",took:"أضفنا إلى خط الأساس: تُجرَّب التحديثات على جهازين تجريبيين قبل تعميمها. وأضفنا في دليل الحادث بطاقة لجهاز لا يقلع بعد تحديث.",ans:"التحديث التلقائي مطلوب للأمان، لكنه بلا تجربة مسبقة قد يوقف الشغل. الرد: دفعات بدل تعميم فوري، ونسخة احتياطية جاهزة للاستعادة.",link:"runbook.html"},
 {from:"قرارات حكومية على شركات أمن (قرار BIS بشأن Kaspersky، عقوبات الخزانة على Positive Technologies، قائمة الكيانات لـ Qihoo 360)",took:"أن مصدر البرنامج وولاية الشركة المطورة يؤثران على الاعتماد عليه. معقل يفضل أدواتاً مفتوحة المصدر يمكن فحص كودها، ويعرض الترخيص ومستودع المصدر لكل أداة. وأضفنا بنداً: قبل اعتماد أي منتج اعرف الشركة المطورة وأين تُعالج بياناتك.",ans:"لا نصدر حكماً على هذه القرارات، فهي منقولة كما وردت. الرد: خط الأساس يطلب من المستخدم معرفة الجهة الموردة وأثر قراراتها القانونية على بلده.",link:"baseline.html#endpoint"},
 {from:"تسرب بيانات من داخل شركات الأمن (Thales، SK Shieldus)",took:"أن أضعف حلقة قد تكون بريداً شخصياً أو بيانات على الويب المظلم. أضفنا إلى خط الأساس: لا ملفات عمل إلى بريد شخصي، وصلاحيات الملفات بالاسم لا بالرابط المفتوح.",ans:"المنع الكامل غير ممكن. الرد: طبقة المراقبة وخطة الحادث تفترضان وقوع التسرب وتحددان من يُبلَّغ وكيف.",link:"baseline.html#comms"}
];
