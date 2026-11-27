const products = [
{
    id:1,
    name:"فرش 3D سوداء 5 قطع",
    category:"فرش سيارات",
    price:"500 جنيه",
    icon:"fa-car-side",
    description:"طقم فرش 3D أسود من 5 قطع يغطي أرضية السيارة."
},

{
    id:2,
    name:"فرش مطاط 5 قطع (أمام + خلف + موصل وسطي)",
    category:"فرش سيارات",
    price:"495 جنيه",
    icon:"fa-droplet",
    description:"فرش مطاط يحمي الأرضية من المياه والطين."
},

{
    id:3,
    name:"فرش 5D لسيارة فيات تيبو (سمك 10 مل)",
    category:"فرش سيارات",
    price:"1,200 جنيه",
    icon:"fa-car-side",
    description:"فرش 5D مفصّل خصيصاً لفيات تيبو بسمك 10 مل."
},

{
    id:4,
    name:"غطاء دركسيون سيليكون ضد الانزلاق",
    category:"فرش سيارات",
    price:"175 جنيه",
    icon:"fa-circle-notch",
    description:"غطاء دركسيون سيليكون مرن، ناعم ومريح، يناسب كل السيارات."
},

{
    id:5,
    name:"أغطية مقاعد كاملة مقاومة للماء (كرسيين + كنبة خلفية)",
    category:"فرش سيارات",
    price:"1,600 جنيه",
    icon:"fa-chair",
    description:"طقم أغطية مقاعد أسود مقاوم للماء وعوامل الطقس."
},

{
    id:6,
    name:"طقم لمبات زينون ليد R3 H4 من GPNE",
    category:"إضاءة",
    price:"2,300 جنيه",
    icon:"fa-lightbulb",
    description:"لمبات LED للإضاءة الأمامية بقاعدة H4."
},

{
    id:7,
    name:"لمبات LED H7 T4 MAX",
    category:"إضاءة",
    price:"780 جنيه",
    icon:"fa-lightbulb",
    description:"لمبات LED للإضاءة الأمامية بقاعدة H7."
},

{
    id:8,
    name:"طقم زينون HID سريع 75 وات طراز H1",
    category:"إضاءة",
    price:"2,200 جنيه",
    icon:"fa-bolt",
    description:"طقم إضاءة زينون HID بقوة 75 وات وقاعدة H1."
},

{
    id:9,
    name:"كشاف ضباب LED Owl بعدستين",
    category:"إضاءة",
    price:"324 جنيه",
    icon:"fa-cloud-sun-rain",
    description:"مصباح ضباب LED بشعاع أبيض وأصفر، قطعة واحدة."
},

{
    id:10,
    name:"أضواء شريط LED RGB للسيارة 4 قطع",
    category:"إضاءة",
    price:"542 جنيه",
    icon:"fa-wand-magic-sparkles",
    description:"أشرطة LED متعددة الألوان للإضاءة الداخلية مع حقيبة."
},

{
    id:11,
    name:"لمبات LED داخلية T10 / W5W (قطعتان)",
    category:"إضاءة",
    price:"119 جنيه",
    icon:"fa-lightbulb",
    description:"لمبات LED بيضاء فائقة السطوع للإضاءة الداخلية، 9 SMD."
},

{
    id:12,
    name:"كاميرا خلفية LED برؤية ليلية",
    category:"إلكترونيات",
    price:"289 جنيه",
    icon:"fa-video",
    description:"كاميرا ركن خلفية برؤية ليلية."
},

{
    id:13,
    name:"كاميرا تسجيل مرآة أمامية وخلفية Full HD",
    category:"إلكترونيات",
    price:"1,074 جنيه",
    icon:"fa-camera",
    description:"مرآة داخلية مع كاميرا أمامية وخلفية بدقة Full HD."
},

{
    id:14,
    name:"شاشة أندرويد 9 بوصة Sonic (2GB رام / 32GB)",
    category:"إلكترونيات",
    price:"3,443 جنيه",
    icon:"fa-tablet-screen-button",
    description:"شاشة أندرويد 9 بوصة للسيارة، 2GB رام و32GB تخزين."
},

{
    id:15,
    name:"حساسات ركن خلفية 4 حساسات مع شاشة",
    category:"إلكترونيات",
    price:"350 جنيه",
    icon:"fa-wave-square",
    description:"4 حساسات رادار مع شاشة عرض لمساعدتك في الركن."
},

{
    id:16,
    name:"حامل موبايل Yesido C251 تثبيت تلقائي",
    category:"إلكترونيات",
    price:"299 جنيه",
    icon:"fa-mobile-screen",
    description:"حامل هاتف بتثبيت تلقائي وقاعدة شفط قوية."
},

{
    id:17,
    name:"شاحن سيارة LDNIO C511Q سريع 36 وات",
    category:"إلكترونيات",
    price:"225 جنيه",
    icon:"fa-plug",
    description:"شاحن سيارة بمنفذين USB وQC3.0 مع كابل."
},

{
    id:18,
    name:"مكنسة سيارة يدوية Yesido VC10",
    category:"عناية بالسيارة",
    price:"1,390 جنيه",
    icon:"fa-broom",
    description:"مكنسة كهربائية يدوية لتنظيف السيارة."
},

{
    id:19,
    name:"معطر سيارة Areon Pearls تفاح وقرفة",
    category:"عناية بالسيارة",
    price:"95 جنيه",
    icon:"fa-spray-can-sparkles",
    description:"معطر سيارة من Areon برائحة التفاح والقرفة."
},

{
    id:20,
    name:"منظم شنطة السيارة متعدد الاستخدامات قابل للطي",
    category:"عناية بالسيارة",
    price:"220 جنيه",
    icon:"fa-box-open",
    description:"منظم قابل للطي لترتيب أغراض شنطة السيارة."
},

{
    id:21,
    name:"ستارة وحاجب شمس للزجاج الأمامي",
    category:"عناية بالسيارة",
    price:"99 جنيه",
    icon:"fa-sun",
    description:"ستارة شمس قابلة للطي للزجاج الأمامي."
},

{
    id:22,
    name:"ملمع تابلوه NEW KAR برائحة جوز الهند 460 مل",
    category:"عناية بالسيارة",
    price:"90 جنيه",
    icon:"fa-pump-soap",
    description:"ملمع ومنظف للتابلوه برائحة جوز الهند."
}
];
