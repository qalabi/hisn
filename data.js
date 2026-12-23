/* بيانات سور: كل أداة بترخيصها ورابطها الرسمي كما ظهرا في مصدرها يوم 2026-12-04 */
const LAYERS = [
  {id:"identity", n:"الهوية وكلمات المرور", short:"هوية", en:"Identity and passwords"},
  {id:"crypto", n:"تشفير الأقراص والبيانات", short:"تشفير", en:"Disk and data encryption"},
  {id:"network", n:"الشبكة والجدار الناري", short:"شبكة", en:"Network and firewall"},
  {id:"endpoint", n:"الأجهزة والبرمجيات الخبيثة", short:"أجهزة", en:"Devices and malware"},
  {id:"monitor", n:"المراقبة والكشف", short:"مراقبة", en:"Monitoring and detection"},
  {id:"backup", n:"النسخ الاحتياطي والاستعادة", short:"نسخ", en:"Backup and restore"},
  {id:"comms", n:"الاتصال الآمن", short:"اتصال", en:"Secure communication"}
];
const TOOLS = {
  keepassxc:{n:"KeePassXC",l:"identity",lic:"GPL-3.0",url:"https://keepassxc.org/",src:"https://github.com/keepassxreboot/keepassxc",d:"مدير كلمات مرور يحفظ القاعدة في ملف مشفّر على جهازك، بلا سحابة وبلا إعلانات حسب موقعه."},
  vaultwarden:{n:"Vaultwarden",l:"identity",lic:"AGPL-3.0",url:"https://github.com/dani-garcia/vaultwarden",src:"https://github.com/dani-garcia/vaultwarden",d:"خادم غير رسمي متوافق مع عملاء Bitwarden، مكتوب بلغة Rust. تستضيفه أنت لمشاركة كلمات المرور داخل الفريق."},
  aegis:{n:"Aegis Authenticator",l:"identity",lic:"GPL-3.0",url:"https://getaegis.app",src:"https://github.com/beemdevelopment/Aegis",d:"تطبيق أندرويد حر ومفتوح المصدر لإدارة رموز التحقق بخطوتين."},
  keycloak:{n:"Keycloak",l:"identity",lic:"Apache-2.0",url:"https://www.keycloak.org",src:"https://github.com/keycloak/keycloak",d:"إدارة هويات ووصول مفتوحة المصدر للتطبيقات والخدمات، تعطي دخولاً موحداً."},
  authelia:{n:"Authelia",l:"identity",lic:"Apache-2.0",url:"https://www.authelia.com",src:"https://github.com/authelia/authelia",d:"بوابة دخول موحد وتحقق متعدد العوامل أمام تطبيقات الويب."},
  veracrypt:{n:"VeraCrypt",l:"crypto",lic:"Apache-2.0 و TrueCrypt License 3.0",url:"https://veracrypt.jp",src:"https://github.com/veracrypt/VeraCrypt",d:"تشفير الأقراص والأقسام على ويندوز وماك ولينكس، مبني على TrueCrypt 7.1a."},
  cryptomator:{n:"Cryptomator",l:"crypto",lic:"GPL-3.0",url:"https://cryptomator.org",src:"https://github.com/cryptomator/cryptomator",d:"تشفير من جهة العميل للملفات قبل أن تصل إلى التخزين السحابي."},
  age:{n:"age",l:"crypto",lic:"BSD-3-Clause",url:"https://age-encryption.org",src:"https://github.com/FiloSottile/age",d:"أداة تشفير ملفات بسيطة بمفاتيح صغيرة وبلا خيارات إعداد معقدة."},
  opnsense:{n:"OPNsense",l:"network",lic:"BSD-2-Clause",url:"https://opnsense.org/",src:"https://github.com/opnsense/core",d:"نظام جدار ناري وتوجيه بواجهة ويب."},
  pfsense:{n:"pfSense CE",l:"network",lic:"Apache-2.0",url:"http://www.pfsense.org",src:"https://github.com/pfsense/pfsense",d:"نظام جدار ناري وتوجيه (نسخة المجتمع). بديل لـ OPNsense، اختر واحداً منهما."},
  wireguard:{n:"WireGuard",l:"network",lic:"GPL-2.0",url:"https://www.wireguard.com",src:"https://github.com/WireGuard/wireguard-tools",d:"نفق VPN بسيط للوصول عن بعد إلى الشبكة الداخلية."},
  fail2ban:{n:"Fail2ban",l:"network",lic:"GPL (انظر ملف COPYING)",url:"http://www.fail2ban.org",src:"https://github.com/fail2ban/fail2ban",d:"خدمة تحظر العناوين التي تكرر فشل تسجيل الدخول."},
  crowdsec:{n:"CrowdSec",l:"network",lic:"MIT",url:"https://docs.crowdsec.net",src:"https://github.com/crowdsecurity/crowdsec",d:"كشف ومنع تسلل مفتوح المصدر مع قائمة حظر جماعية لعناوين IP الخبيثة."},
  pihole:{n:"Pi-hole",l:"network",lic:"EUPL (الاتحاد الأوروبي)",url:"https://pi-hole.net",src:"https://github.com/pi-hole/pi-hole",d:"حجب نطاقات الإعلانات والمواقع غير المرغوبة على مستوى DNS للشبكة كلها."},
  clamav:{n:"ClamAV",l:"endpoint",lic:"GPL-2.0",url:"https://www.clamav.net/",src:"https://github.com/Cisco-Talos/clamav",d:"محرك مضاد فيروسات مفتوح المصدر تطوره Cisco Talos."},
  yara:{n:"YARA",l:"endpoint",lic:"BSD-3-Clause",url:"https://virustotal.github.io/yara/",src:"https://github.com/VirusTotal/yara",d:"مطابقة أنماط لتعريف عينات البرمجيات الخبيثة بقواعد تكتبها بنفسك."},
  osquery:{n:"osquery",l:"endpoint",lic:"Apache-2.0 أو GPL-2.0 (تختار)",url:"https://osquery.io",src:"https://github.com/osquery/osquery",d:"يعرض حالة نظام التشغيل كجداول تستعلم عنها بلغة SQL، مفيد لجرد الأجهزة والبرامج."},
  lynis:{n:"Lynis",l:"endpoint",lic:"GPL-3.0",url:"https://cisofy.com/lynis/",src:"https://github.com/CISOfy/lynis",d:"تدقيق أمني وتقوية لأنظمة لينكس وماك ويونكس، بلا وكيل وبلا تثبيت إلزامي."},
  ublock:{n:"uBlock Origin",l:"endpoint",lic:"GPL-3.0",url:"https://github.com/gorhill/uBlock",src:"https://github.com/gorhill/uBlock",d:"مانع محتوى لمتصفحات Chromium وFirefox يقلل الإعلانات الخبيثة."},
  wazuh:{n:"Wazuh",l:"monitor",lic:"AGPL-3.0 و GPL-2.0 حسب المكوّن",url:"https://wazuh.com/",src:"https://github.com/wazuh/wazuh",d:"منصة XDR وSIEM مفتوحة المصدر لحماية الأجهزة وأحمال السحابة."},
  suricata:{n:"Suricata",l:"monitor",lic:"GPL-2.0",url:"https://suricata.io",src:"https://github.com/OISF/suricata",d:"محرك كشف ومنع تسلل شبكي ومراقبة أمن الشبكة."},
  zeek:{n:"Zeek",l:"monitor",lic:"BSD",url:"https://www.zeek.org",src:"https://github.com/zeek/zeek",d:"إطار تحليل حركة الشبكة، يسجل ما جرى على الشبكة بتفصيل."},
  uptimekuma:{n:"Uptime Kuma",l:"monitor",lic:"MIT",url:"https://uptime.kuma.pet",src:"https://github.com/louislam/uptime-kuma",d:"مراقبة ذاتية الاستضافة لتوفر المواقع والخدمات مع تنبيهات."},
  openvas:{n:"Greenbone / OpenVAS",l:"monitor",lic:"GPL-2.0",url:"https://greenbone.github.io/docs/",src:"https://github.com/greenbone/openvas-scanner",d:"مكوّن الفحص في Greenbone Community Edition لاكتشاف الثغرات المعروفة."},
  zap:{n:"ZAP",l:"monitor",lic:"Apache-2.0",url:"https://www.zaproxy.org",src:"https://github.com/zaproxy/zaproxy",d:"فحص أمان تطبيقات الويب، لموقعك أنت فقط."},
  restic:{n:"restic",l:"backup",lic:"BSD-2-Clause",url:"https://restic.net",src:"https://github.com/restic/restic",d:"برنامج نسخ احتياطي سريع وآمن وفعال."},
  borg:{n:"BorgBackup",l:"backup",lic:"BSD",url:"https://www.borgbackup.org/",src:"https://github.com/borgbackup/borg",d:"أرشفة بإزالة التكرار وضغط وتشفير موثق."},
  kopia:{n:"Kopia",l:"backup",lic:"Apache-2.0",url:"https://kopia.io",src:"https://github.com/kopia/kopia",d:"نسخ احتياطي متعدد المنصات وتزايدي بتشفير من طرف لطرف، بواجهة سطر أوامر وواجهة رسومية."},
  signal:{n:"Signal",l:"comms",lic:"AGPL-3.0",url:"https://signal.org",src:"https://github.com/signalapp/Signal-Android",d:"تطبيق مراسلة خاص."},
  element:{n:"Element (Matrix)",l:"comms",lic:"AGPL-3.0",url:"https://element.io",src:"https://github.com/element-hq/element-web",d:"عميل ويب لشبكة Matrix للتواصل والتعاون، يمكن ربطه بخادم تديره."},
  jitsi:{n:"Jitsi Meet",l:"comms",lic:"Apache-2.0",url:"https://jitsi.org/meet",src:"https://github.com/jitsi/jitsi-meet",d:"اجتماعات فيديو يمكن استضافتها بنفسك أو تضمينها."},
  nextcloud:{n:"Nextcloud",l:"comms",lic:"AGPL-3.0",url:"https://nextcloud.com",src:"https://github.com/nextcloud/server",d:"خادم ملفات وتعاون تستضيفه ليبقى ملفاتك عندك."}
};
/* c = أساسي، o = اختياري */
const PROFILES = {
  personal:{n:"جهاز شخصي",desc:"حاسوب أو هاتف لشخص واحد.",m:{
    identity:{c:["keepassxc","aegis"],o:[]},
    crypto:{c:["veracrypt"],o:["cryptomator","age"]},
    network:{c:[],o:["wireguard","pihole"]},
    endpoint:{c:["clamav","ublock"],o:["lynis"]},
    monitor:{c:[],o:[]},
    backup:{c:["kopia"],o:["restic","borg"]},
    comms:{c:["signal"],o:["element"]}}},
  company:{n:"شركة صغيرة",desc:"فريق من 3 إلى 50 شخصاً بأجهزة وشبكة مكتبية.",m:{
    identity:{c:["vaultwarden","aegis"],o:["keepassxc","authelia","keycloak"]},
    crypto:{c:["veracrypt","cryptomator"],o:["age"]},
    network:{c:["opnsense","wireguard"],o:["pfsense","crowdsec","pihole"]},
    endpoint:{c:["clamav","osquery","ublock"],o:["lynis","yara"]},
    monitor:{c:["wazuh","uptimekuma"],o:["suricata","openvas","zeek"]},
    backup:{c:["restic","kopia"],o:["borg"]},
    comms:{c:["signal","nextcloud"],o:["element","jitsi"]}}},
  clinic:{n:"عيادة أو مركز طبي",desc:"سجلات مرضى على أجهزة العيادة، وفريق صغير.",m:{
    identity:{c:["vaultwarden","aegis"],o:["keepassxc","authelia"]},
    crypto:{c:["veracrypt","cryptomator","age"],o:[]},
    network:{c:["opnsense","wireguard"],o:["pfsense","crowdsec","pihole"]},
    endpoint:{c:["clamav","osquery","ublock"],o:["lynis","yara"]},
    monitor:{c:["wazuh","uptimekuma"],o:["suricata","openvas"]},
    backup:{c:["restic","kopia","borg"],o:[]},
    comms:{c:["signal","nextcloud"],o:["element","jitsi"]}}},
  server:{n:"خادم",desc:"خادم لينكس أو أكثر يشغل خدمات داخلية أو عامة.",m:{
    identity:{c:["keepassxc","aegis"],o:["keycloak","authelia","vaultwarden"]},
    crypto:{c:["age","veracrypt"],o:[]},
    network:{c:["wireguard","fail2ban","crowdsec"],o:["opnsense","pfsense"]},
    endpoint:{c:["lynis","osquery","clamav"],o:["yara"]},
    monitor:{c:["wazuh","uptimekuma","openvas"],o:["suricata","zeek"]},
    backup:{c:["restic","borg"],o:["kopia"]},
    comms:{c:["signal"],o:["element"]}}},
  website:{n:"موقع أو تطبيق ويب",desc:"موقع عام بقاعدة بيانات أو لوحة إدارة.",m:{
    identity:{c:["keepassxc","aegis"],o:["authelia","keycloak"]},
    crypto:{c:["age"],o:["veracrypt"]},
    network:{c:["crowdsec","fail2ban","wireguard"],o:[]},
    endpoint:{c:["lynis"],o:["clamav"]},
    monitor:{c:["zap","uptimekuma"],o:["openvas","wazuh"]},
    backup:{c:["restic","kopia"],o:["borg"]},
    comms:{c:["signal"],o:[]}}}
};
/* خيارات تضيف أدوات أساسية */
const OPTIONS = {
  server:{n:"عندي خادم أستضيفه بنفسي",add:{network:["fail2ban"],endpoint:["lynis"],monitor:["wazuh"]}},
  remote:{n:"أحد يعمل عن بعد",add:{network:["wireguard"],identity:["aegis"]}},
  sensitive:{n:"أحفظ بيانات حساسة (عملاء، مرضى، مالية)",add:{crypto:["veracrypt","age"],backup:["restic"]}},
  web:{n:"لدي موقع عام",add:{network:["crowdsec"],monitor:["zap","uptimekuma"]}}
};
const ORDER = ["identity","backup","crypto","network","endpoint","monitor","comms"];
const PLAN = {
  identity:{do:"أنشئ قائمة بكل الحسابات المهمة (بريد، استضافة، بنك، مستودع الكود). فعّل التحقق بخطوتين عليها، وانقل كلمات المرور إلى مدير واحد بكلمة مرور رئيسية طويلة.",chk:["كل حساب في القائمة له كلمة مرور فريدة مخزنة في المدير","حسابات البريد والاستضافة عليها تحقق بخطوتين","رموز الاسترداد محفوظة خارج الجهاز (ورقة أو قرص مفصول)","لا توجد كلمات مرور في ملفات نصية أو رسائل"],doEn:"Make a list of every important account (email, hosting, bank, code repository). Turn on two-step verification on all of them, and move the passwords into one manager behind a long master password.",chkEn:["Every account on the list has a unique password stored in the manager", "Email and hosting accounts have two-step verification on", "Recovery codes are kept off the device (on paper or a disconnected drive)", "No passwords sit in text files or messages"]},
  backup:{do:"حدد ما لا يمكن تعويضه (ملفات، قواعد بيانات، إعدادات). انسخه بقاعدة 3-2-1: ثلاث نسخ، على وسيطين مختلفين، واحدة خارج المكان.",chk:["أول نسخة اكتملت دون أخطاء","النسخة الخارجية مشفرة","جربت استعادة ملف واحد فعلاً وفتحته","هناك جدول تلقائي ومن يراجع نتيجته"],doEn:"Decide what cannot be replaced (files, databases, settings). Copy it by the 3-2-1 rule: three copies, on two different media, one of them off-site.",chkEn:["The first copy completed without errors", "The off-site copy is encrypted", "You actually restored one file and opened it", "An automatic schedule exists and someone checks its result"]},
  crypto:{do:"شفّر أقراص الأجهزة المحمولة أولاً لأنها الأكثر عرضة للضياع، ثم الأقراص الخارجية والملفات التي ترفع للسحابة. احفظ مفتاح الاسترداد خارج الجهاز.",chk:["أعد تشغيل الجهاز وتأكد أنه يطلب كلمة المرور","مفتاح الاسترداد محفوظ في مكان منفصل","النسخ الاحتياطية الخارجية مشفرة","من يملك الوصول إلى المفاتيح معروف بالاسم"],doEn:"Encrypt the disks of portable devices first, because they are the most likely to be lost, then external drives and the files you upload to the cloud. Keep the recovery key off the device.",chkEn:["You restarted the device and it asks for the password", "The recovery key is stored in a separate place", "Off-site backups are encrypted", "It is known by name who holds access to the keys"]},
  network:{do:"ضع جداراً ناراً عند مدخل الشبكة بسياسة منع افتراضية للوارد. أغلق أي منفذ لا تحتاجه، وأجعل الوصول عن بعد عبر VPN فقط.",chk:["فحص خارجي يبين فقط المنافذ المقصودة مفتوحة","لوحة إدارة الجهاز غير ظاهرة من الإنترنت","كلمات مرور الراوتر وكلمة الإدارة الافتراضية تغيرت","الوصول عن بعد لا يتم إلا عبر الشبكة الخاصة"],doEn:"Put a firewall at the network edge with a default-deny inbound policy. Close every port you do not need, and allow remote access over VPN only.",chkEn:["An external scan shows only the intended ports open", "The device admin panel is not visible from the internet", "The router password and the default admin password have been changed", "Remote access goes through the private network only"]},
  endpoint:{do:"حدّث نظام التشغيل والمتصفح والبرامج على كل جهاز. ثبت أداة الفحص، وشغل فحصاً كاملاً أولياً، ثم احذف البرامج التي لا يحتاجها أحد.",chk:["كل الأجهزة لها آخر تحديثات أمنية","فحص كامل أول اكتمل وراجعت نتيجته","لا يوجد مستخدم يعمل بحساب مدير يومياً","قائمة بالأجهزة والبرامج المثبتة موجودة"],doEn:"Update the operating system, browser and software on every device. Install the scanning tool, run a full first scan, then remove software nobody needs.",chkEn:["Every device has the latest security updates", "The first full scan finished and you reviewed the result", "Nobody works daily from an administrator account", "A list of devices and installed software exists"]},
  monitor:{do:"اجمع سجلات الأجهزة والخادم في مكان واحد، وحدد ثلاثة تنبيهات فقط تهمك: دخول فاشل متكرر، حساب مدير جديد، توقف خدمة. ابدأ صغيراً ثم وسّع.",chk:["السجلات تصل فعلاً من كل جهاز في النطاق","تنبيه تجريبي وصل إلى من يستلمه","مدة حفظ السجلات محددة","شخص مسؤول يراجع التنبيهات بانتظام"],doEn:"Collect device and server logs in one place, and set only three alerts that matter to you: repeated failed sign-ins, a new administrator account, a service that stopped. Start small, then widen.",chkEn:["Logs actually arrive from every device in scope", "A test alert reached the person who receives them", "How long logs are kept is defined", "Someone is responsible for reviewing the alerts regularly"]},
  comms:{do:"اتفقوا على قناة واحدة لكل نوع: رسائل حساسة، ملفات مشتركة، اجتماعات. لا ترسل كلمات مرور أو بيانات عملاء عبر القنوات العامة.",chk:["الجميع يعرف أي قناة تُستخدم لماذا","الرسائل الحساسة عبر قناة مشفرة","الملفات المشتركة بصلاحيات محددة لا روابط مفتوحة","أرقام الطوارئ الداخلية موزعة على الفريق"],doEn:"Agree on one channel per purpose: sensitive messages, shared files, meetings. Never send passwords or customer data over public channels.",chkEn:["Everyone knows which channel is used for what", "Sensitive messages go over an encrypted channel", "Shared files use set permissions, not open links", "Internal emergency numbers are distributed across the team"]}
};
const BASELINE = {
  identity:["كلمة مرور رئيسية لا تقل عن 14 حرفاً، عبارة طويلة أفضل من كلمة معقدة قصيرة","كلمة مرور فريدة لكل حساب، تولدها الأداة ولا تكتبها بيدك","تحقق بخطوتين على البريد والاستضافة والمستودعات أولاً","حساب مدير مستقل عن الحساب اليومي، ويستخدم عند الحاجة فقط","عند خروج أي شخص من الفريق، تغيّر كل ما كان يصل إليه في اليوم نفسه","مراجعة قائمة الحسابات والصلاحيات كل ثلاثة أشهر"],
  crypto:["تشفير كامل للقرص على كل جهاز محمول","مفاتيح الاسترداد خارج الجهاز، ومعروف من يحتفظ بها","تشفير أي نسخة احتياطية تغادر المكان","الملفات الحساسة في السحابة تُشفر قبل الرفع","لا يُرسل ملف حساس بالبريد دون تشفير أو رابط محدود الصلاحية","التخلص من الأقراص القديمة بمسح آمن أو إتلاف"],
  network:["سياسة منع افتراضية للوارد، وفتح ما يلزم فقط","تغيير كلمات المرور الافتراضية لكل جهاز شبكة","إيقاف الخدمات والمنافذ غير المستخدمة","وصول الإدارة من الشبكة الداخلية أو عبر VPN فقط","شبكة ضيوف منفصلة عن شبكة العمل","تحديث نظام الجدار الناري وراوتر الشبكة بانتظام"],
  endpoint:["تحديثات أمنية تلقائية للنظام والمتصفح","حساب مستخدم عادي للعمل اليومي، لا حساب مدير","قفل الشاشة تلقائياً بعد دقائق قليلة","تثبيت البرامج من مصادرها الرسمية فقط","فحص دوري مجدول للبرمجيات الخبيثة","إيقاف تشغيل الماكرو والتنفيذ التلقائي للملفات المرفقة","تجربة كل تحديث كبير على جهازين تجريبيين قبل تعميمه على الباقي","قبل اعتماد أي منتج أمني: راجع اختباره المستقل، واعرف الشركة المطورة وأين تُعالج بياناتك"],
  monitor:["تجميع السجلات من الأجهزة والخادم في نقطة واحدة","ساعة موحدة على كل الأجهزة حتى تتطابق الأوقات","تنبيه عند دخول فاشل متكرر وعند إنشاء حساب مدير","فحص ثغرات دوري للنظام الذي تملكه","مراقبة توفر الخدمات الأساسية","مدة حفظ سجلات محددة ومكتوبة"],
  backup:["قاعدة 3-2-1: ثلاث نسخ، وسيطان، واحدة خارج المكان","نسخة واحدة على الأقل لا يصل إليها الجهاز المصاب (غير متصلة أو للقراءة فقط)","جدول تلقائي، وتنبيه عند فشل النسخة","اختبار استعادة كل ثلاثة أشهر على الأقل","توثيق خطوات الاستعادة بحيث ينفذها غيرك","تحديد مدة حفظ كل نسخة"],
  comms:["قناة مشفرة معتمدة للأمور الحساسة","لا كلمات مرور ولا بيانات عملاء في الرسائل العامة","صلاحيات الملفات المشتركة بالاسم لا بالرابط المفتوح","التأكد من الهوية قبل تنفيذ أي طلب مالي أو تغيير بيانات بنكية، بمكالمة منفصلة","قائمة اتصال طوارئ محدثة","تدريب قصير للفريق على رسائل التصيد كل ستة أشهر","لا ملفات عمل تُرسل إلى بريد شخصي"]
};
const BASELINE_EN = {"identity": ["A master password of at least 14 characters — a long phrase beats a short complicated word", "A unique password per account, generated by the tool, never typed by hand", "Two-step verification on email, hosting and repositories first", "An admin account separate from the everyday account, used only when needed", "When anyone leaves the team, change everything they had access to the same day", "Review the account and permission list every three months"], "crypto": ["Full disk encryption on every portable device", "Recovery keys kept off the device, and it is known who holds them", "Any backup that leaves the premises is encrypted", "Sensitive files in the cloud are encrypted before upload", "No sensitive file goes by email without encryption or a limited-permission link", "Old drives are disposed of by secure wipe or destruction"], "network": ["Default-deny inbound policy, opening only what is needed", "Default passwords changed on every network device", "Unused services and ports switched off", "Admin access from the internal network or over VPN only", "A guest network separate from the work network", "Firewall and router firmware updated regularly"], "endpoint": ["Automatic security updates for the system and the browser", "A standard user account for daily work, not an admin account", "The screen locks automatically after a few minutes", "Software installed from its official source only", "A scheduled periodic malware scan", "Macros and automatic execution of attachments switched off", "Every major update tested on two test machines before it goes to the rest", "Before adopting any security product: read its independent testing, know the company behind it and where your data is processed"], "monitor": ["Logs collected from the devices and the server in one place", "One clock across all devices so the times line up", "An alert on repeated failed sign-ins and on a new admin account being created", "A periodic vulnerability scan of the system you own", "Monitoring that the core services are available", "A defined, written retention period for logs"], "backup": ["The 3-2-1 rule: three copies, two media, one off-site", "At least one copy the infected machine cannot reach (offline or read-only)", "An automatic schedule, with an alert when a backup fails", "A restore test at least every three months", "Restore steps written down so someone else can carry them out", "A defined retention period for each backup"], "comms": ["An approved encrypted channel for sensitive matters", "No passwords and no customer data in public messages", "Shared files by named permissions, not an open link", "Verify identity with a separate call before any payment request or change of bank details", "An up-to-date emergency contact list", "A short team training on phishing messages every six months", "No work files sent to a personal email address"]};

const RUNBOOK = [
  {t:"1. اكتشف وأكد",s:["اكتب الوقت الدقيق والملاحظة الأولى: من لاحظ وماذا رأى","اسأل: هل هو خطأ تقني أم حادث فعلاً؟ قارن بسجلات المراقبة","عيّن شخصاً واحداً مسؤولاً عن الحادث، وباقي الفريق يتبعه","افتح ملف حادث (مستند واحد) وسجل فيه كل خطوة بوقتها"],tEn:"1. Detect and confirm",sEn:["Write down the exact time and the first observation: who noticed and what they saw", "Ask: is it a technical fault or a real incident? Compare with the monitoring logs", "Appoint one person responsible for the incident, and the rest of the team follows them", "Open an incident file (one document) and record every step with its time"]},
  {t:"2. احتوِ",s:["افصل الجهاز المصاب عن الشبكة، لا تطفئه إن أمكن لحفظ الذاكرة","غيّر كلمات المرور من جهاز نظيف، ثم ألغِ الجلسات النشطة","عطّل الحساب أو المفتاح المخترق بدل حذفه","أوقف النسخ الاحتياطي المتصل بالجهاز المصاب حتى لا تُكتب فوقه نسخ تالفة"],tEn:"2. Contain",sEn:["Disconnect the affected machine from the network; do not switch it off if you can, to preserve memory", "Change passwords from a clean machine, then revoke active sessions", "Disable the compromised account or key instead of deleting it", "Stop the backup connected to the affected machine so corrupt copies are not written over it"]},
  {t:"3. احفظ الأدلة",s:["صوّر الشاشة والرسائل قبل أي تغيير","انسخ السجلات ذات الصلة إلى مكان منفصل","لا تحذف ملفات المهاجم قبل توثيقها","سجل أسماء الأجهزة والحسابات والملفات المتأثرة"],tEn:"3. Preserve evidence",sEn:["Photograph the screen and messages before any change", "Copy the relevant logs to a separate place", "Do not delete the attacker's files before documenting them", "Record the names of the affected devices, accounts and files"]},
  {t:"4. أزل واستعد",s:["أعد بناء الجهاز المصاب من نسخة نظيفة بدل تنظيفه، إذا أمكن","استعد البيانات من آخر نسخة سليمة، وتأكد أنها قبل وقت الحادث","أغلق الثغرة التي دخل منها المهاجم قبل إعادة التشغيل","راقب الجهاز عن قرب 14 يوماً بعد الاستعادة"],tEn:"4. Remove and restore",sEn:["Rebuild the affected machine from a clean copy instead of cleaning it, if you can", "Restore the data from the last healthy copy, and make sure it predates the incident", "Close the gap the attacker came through before restarting", "Watch the machine closely for 14 days after the restore"]},
  {t:"5. أبلغ",s:["أبلغ الإدارة أولاً، ثم الجهات المتأثرة بالقدر اللازم فقط","راجع مع مستشار قانوني إن كانت البيانات تخص عملاء أو مرضى: من يجب إبلاغه ومتى، حسب القواعد المطبقة عندكم","اكتب رسالة قصيرة صادقة لمن تأثر: ماذا حدث وماذا نفعل وماذا عليهم فعله","اتفقوا على من يتحدث باسم المؤسسة ولا يتحدث غيره"],tEn:"5. Report",sEn:["Tell management first, then the affected parties, with only as much as they need", "Check with a legal adviser if the data belongs to customers or patients: who must be told and when, under the rules that apply to you", "Write a short, honest message to those affected: what happened, what we are doing, what they should do", "Agree who speaks for the organisation, and nobody else speaks"]},
  {t:"6. تعلّم",s:["بعد أسبوع، اجتمعوا: ما السبب الجذري؟ ما الذي نجح وما الذي تأخر؟","حدّث خط الأساس والخطة بناء على ما تعلمتم","أضف الكشف الذي كان سيلتقط الحادث مبكراً","درّبوا الفريق على السيناريو نفسه بعد شهر"],tEn:"6. Learn",sEn:["A week later, meet: what was the root cause? What worked and what was late?", "Update the baseline and the plan based on what you learned", "Add the detection that would have caught the incident earlier", "Train the team on the same scenario a month later"]}
];
const CARDS = [
  {t:"جهاز مسروق أو مفقود",s:["غيّر كلمات المرور وألغِ الجلسات من جهاز آخر فوراً","إن كان القرص مشفراً فالبيانات محمية في الغالب، وسجل ذلك في ملف الحادث","أبلغ من يلزم، واستخدم خاصية المسح عن بعد إن كانت مفعلة"],tEn:"Stolen or lost device",sEn:["Change the passwords and revoke the sessions from another device immediately", "If the disk was encrypted the data is most likely protected; record that in the incident file", "Notify whoever needs to know, and use remote wipe if it was enabled"]},
  {t:"فدية أو ملفات مشفرة",s:["افصل الجهاز عن الشبكة وعن الأقراص الخارجية فوراً","لا تدفع قبل الرجوع للإدارة والجهة القانونية، فالدفع لا يضمن الاستعادة","تحقق من سلامة النسخة الاحتياطية غير المتصلة ثم استعد منها على جهاز نظيف"],tEn:"Ransomware or encrypted files",sEn:["Disconnect the machine from the network and the external drives immediately", "Do not pay before consulting management and legal: paying does not guarantee recovery", "Check that the offline backup is intact, then restore from it onto a clean machine"]},
  {t:"حساب مخترق",s:["غيّر كلمة المرور من جهاز نظيف وفعل التحقق بخطوتين","راجع قواعد إعادة التوجيه والتطبيقات المرتبطة وأزل ما لا تعرفه","افحص ما فعله الحساب: رسائل أرسلت، ملفات شورِكت، حسابات أخرى تستخدم نفس كلمة المرور"],tEn:"Compromised account",sEn:["Change the password from a clean machine and turn on two-step verification", "Review forwarding rules and connected apps, and remove what you do not recognise", "Check what the account did: messages sent, files shared, other accounts using the same password"]},
  {t:"موقع تم اختراقه",s:["ضع الموقع في وضع الصيانة أو أوقفه مؤقتاً","استعد آخر نسخة سليمة وغيّر كل كلمات المرور والمفاتيح المخزنة على الخادم","حدّث الإضافات والنظام وافحص الموقع بأداة فحص قبل إعادته"],tEn:"Website compromised",sEn:["Put the site into maintenance mode or take it down temporarily", "Restore the last healthy copy and change every password and key stored on the server", "Update plugins and the system, and scan the site with a scanning tool before bringing it back"]},
  {t:"جهاز لا يقلع بعد تحديث",s:["أوقف تعميم التحديث على بقية الأجهزة فوراً","استعد الجهاز من وضع الاسترداد أو من نسخة احتياطية سليمة","ارجع إلى الجهازين التجريبيين، وانتظر إصلاح المورّد قبل المتابعة"],tEn:"Machine will not boot after an update",sEn:["Stop rolling the update out to the rest of the devices immediately", "Restore the machine from recovery mode or from a healthy backup", "Go back to the two test machines, and wait for the vendor's fix before continuing"]},
  {t:"تسرب بيانات مشتبه به",s:["حدد أي بيانات تأثرت وكم عدد أصحابها","أغلق مسار التسرب أولاً (رابط مفتوح، حساب، قاعدة بيانات)","راجع المستشار القانوني بشأن الإبلاغ"],tEn:"Suspected data leak",sEn:["Identify which data was affected and how many people it belongs to", "Close the leak path first (an open link, an account, a database)", "Consult a legal adviser about notification"]}
];

/* أنظمة الحماية حسب النوع: كل نوع يستند إلى ملف وخيارات موجودة أعلاه */
const TYPES = {
  individual:{n:"الأفراد والأجهزة الشخصية",desc:"حاسوب أو هاتف لشخص واحد: حساباته وملفاته وصوره.",en:{n:"Individuals and personal devices",desc:"One person's computer or phone: accounts, files and photos."},p:"personal",o:[]},
  business:{n:"الشركات الصغيرة والمكاتب",desc:"فريق من 3 إلى 50 شخصاً بأجهزة وشبكة مكتبية.",en:{n:"Small companies and offices",desc:"A team of 3 to 50 people with devices and an office network."},p:"company",o:[]},
  hosting:{n:"المواقع والخوادم",desc:"خادم أو أكثر وموقع عام بلوحة إدارة وقاعدة بيانات.",en:{n:"Websites and servers",desc:"One or more servers, a public site with an admin panel and a database."},p:"server",o:["web"]},
  remote:{n:"فريق يعمل عن بعد",desc:"أشخاص يعملون من بيوتهم ويصلون إلى ملفات العمل من شبكات غير مؤمّنة.",en:{n:"A team working remotely",desc:"People working from home who reach work files over untrusted networks."},p:"company",o:["remote"]},
  sensitive:{n:"البيانات الحساسة",desc:"سجلات عملاء أو مرضى أو بيانات مالية على أجهزة صغيرة.",en:{n:"Sensitive data",desc:"Customer, patient or financial records on small devices."},p:"clinic",o:["sensitive"]}
};
/* الدرجات: كل درجة تحتوي ما قبلها وتزيد طبقات. الكاملة تضيف الأدوات الاختيارية أيضاً */
const TIERS = {
  basic:{n:"أساس",layers:["identity","backup","crypto"],opt:false,desc:"الأساسيات التي تمنع أغلب الخسائر: كلمات المرور، النسخ الاحتياطي، التشفير.",en:{n:"Basic",desc:"The essentials that prevent most losses: passwords, backup, encryption."}},
  advanced:{n:"متقدمة",layers:["identity","backup","crypto","network","endpoint"],opt:false,desc:"الأساس مع حماية الشبكة والأجهزة من الدخول والبرمجيات الخبيثة.",en:{n:"Advanced",desc:"The basics plus network and device protection against intrusion and malware."}},
  full:{n:"كاملة",layers:["identity","backup","crypto","network","endpoint","monitor","comms"],opt:true,desc:"كل الطبقات مع المراقبة والاتصال الآمن والأدوات الاختيارية.",en:{n:"Full",desc:"Every layer, with monitoring, secure communication and the optional tools."}}
};
/* حقول يملؤها صاحب الموقع فقط عند وجودها فعلاً. إن بقيت فارغة لا يظهر شيء في الصفحة */
const SOOR = {
  certifications:[],     /* اعتمادات أو شهادات يملكها الفريق فعلاً */
  stats:[],              /* أرقام تشغيل حقيقية: {label:"",value:""} */
  contactNote:""         /* وسيلة طلب المساعدة إن أراد نشرها */
};

/* الباقة المدفوعة: موجودة ومطفأة. لا تظهر في الصفحة ولا يظهر أي سعر ما لم تتحقق الشروط الثلاثة معاً:
   1) enabled:true  2) price نص السعر  3) SOOR.buyUrl رابط صفحة المنتج على منصة البيع.
   لا يوجد دفع داخل الموقع، الزر يفتح رابط المنصة فقط. محتوى الباقة (desc وitems) يكتبه صاحب الموقع حين يقرر ما يبيعه فعلاً. */
const PAID_TIER = {enabled:false, n:"", price:"", desc:"", items:[]};
SOOR.buyUrl = "";   /* الصق هنا رابط صفحة المنتج (مكان واحد فقط) */
function shopOn(){return !!(PAID_TIER.enabled&&PAID_TIER.price&&PAID_TIER.n&&SOOR.buyUrl)}
