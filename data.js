const products = [
{
    id:1,
    name:"طقم دواسات فرش 5 قطع أسود",
    category:"فرش سيارات",
    price:"450 جنيه",
    image:"img/p1.jpg",
    description:"طقم فرش أسود من 5 قطع يغطي أرضية السيارة."
},

{
    id:2,
    name:"فرش مطاط 5 قطع (أمام + خلف + موصل وسطي)",
    category:"فرش سيارات",
    price:"495 جنيه",
    image:"img/p2.jpg",
    description:"فرش مطاط يحمي الأرضية من المياه والطين."
},

{
    id:3,
    name:"فرش PVC مطاط 5 قطع",
    category:"فرش سيارات",
    price:"479 جنيه",
    image:"img/p3.jpg",
    description:"فرش PVC مطاط من 5 قطع يحمي الأرضية من المياه والطين."
},

{
    id:4,
    name:"غطاء دركسيون سيليكون ضد الانزلاق",
    category:"فرش سيارات",
    price:"175 جنيه",
    image:"img/p4.jpg",
    description:"غطاء دركسيون سيليكون مرن، ناعم ومريح، يناسب كل السيارات."
},

{
    id:5,
    name:"أغطية مقاعد كاملة مقاومة للماء (كرسيين + كنبة خلفية)",
    category:"فرش سيارات",
    price:"1,440 جنيه",
    image:"img/p5.jpg",
    description:"طقم أغطية مقاعد أسود مقاوم للماء وعوامل الطقس."
},

{
    id:6,
    name:"طقم لمبات زينون ليد R3 H4 من GPNE",
    category:"إضاءة",
    price:"2,300 جنيه",
    image:"img/p6.jpg",
    description:"لمبات LED للإضاءة الأمامية بقاعدة H4."
},

{
    id:7,
    name:"لمبات LED H7 T4 MAX",
    category:"إضاءة",
    price:"702 جنيه",
    image:"img/p7.jpg",
    description:"لمبات LED للإضاءة الأمامية بقاعدة H7."
},

{
    id:8,
    name:"طقم زينون HID 75 وات طراز H8",
    category:"إضاءة",
    price:"2,100 جنيه",
    image:"img/p8.jpg",
    description:"طقم إضاءة زينون HID بقوة 75 وات وقاعدة H8."
},

{
    id:9,
    name:"كشاف ضباب LED Owl بعدستين",
    category:"إضاءة",
    price:"324 جنيه",
    image:"img/p9.jpg",
    description:"مصباح ضباب LED بشعاع أبيض وأصفر، قطعة واحدة."
},

{
    id:10,
    name:"أضواء شريط LED RGB للسيارة 4 قطع",
    category:"إضاءة",
    price:"542 جنيه",
    image:"img/p10.jpg",
    description:"أشرطة LED متعددة الألوان للإضاءة الداخلية مع حقيبة."
},

{
    id:11,
    name:"لمبات LED داخلية T10 / W5W (قطعتان)",
    category:"إضاءة",
    price:"119 جنيه",
    image:"img/p11.jpg",
    description:"لمبات LED بيضاء فائقة السطوع للإضاءة الداخلية، 9 SMD."
},

{
    id:12,
    name:"كاميرا خلفية LED برؤية ليلية",
    category:"إلكترونيات",
    price:"289 جنيه",
    image:"img/p12.jpg",
    description:"كاميرا ركن خلفية برؤية ليلية."
},

{
    id:13,
    name:"كاميرا تسجيل مرآة أمامية وخلفية Full HD",
    category:"إلكترونيات",
    price:"1,074 جنيه",
    image:"img/p13.jpg",
    description:"مرآة داخلية مع كاميرا أمامية وخلفية بدقة Full HD."
},

{
    id:14,
    name:"شاشة أندرويد للسيارة Diamond 2K (2GB رام / 32GB)",
    category:"إلكترونيات",
    price:"11,696 جنيه",
    image:"img/p14.jpg",
    description:"شاشة أندرويد للسيارة بدقة 2K، 2GB رام و32GB تخزين."
},

{
    id:15,
    name:"حساسات ركن خلفية 4 حساسات مع شاشة",
    category:"إلكترونيات",
    price:"570 جنيه",
    image:"img/p15.jpg",
    description:"نظام 4 حساسات ركن مع شاشة LED وتنبيه صوتي."
},

{
    id:16,
    name:"حامل موبايل Yesido C251 تثبيت تلقائي",
    category:"إلكترونيات",
    price:"299 جنيه",
    image:"img/p16.jpg",
    description:"حامل هاتف بتثبيت تلقائي وقاعدة شفط قوية."
},

{
    id:17,
    name:"شاحن سيارة LDNIO C511Q سريع 36 وات",
    category:"إلكترونيات",
    price:"226 جنيه",
    image:"img/p17.jpg",
    description:"شاحن سيارة بمنفذين USB وQC3.0 مع كابل."
},

{
    id:18,
    name:"مكنسة سيارة يدوية لاسلكية قابلة للشحن",
    category:"عناية بالسيارة",
    price:"233 جنيه",
    image:"img/p18.jpg",
    description:"مكنسة كهربائية يدوية لاسلكية لتنظيف السيارة."
},

{
    id:19,
    name:"معطر سيارة Areon Pearls تفاح وقرفة",
    category:"عناية بالسيارة",
    price:"95 جنيه",
    image:"img/p19.jpg",
    description:"معطر سيارة من Areon برائحة التفاح والقرفة."
},

{
    id:20,
    name:"منظم شنطة السيارة متعدد الاستخدامات قابل للطي",
    category:"عناية بالسيارة",
    price:"198 جنيه",
    image:"img/p20.jpg",
    description:"منظم قابل للطي لترتيب أغراض شنطة السيارة."
},

{
    id:21,
    name:"ستارة وحاجب شمس للزجاج الأمامي",
    category:"عناية بالسيارة",
    price:"99 جنيه",
    image:"img/p21.jpg",
    description:"ستارة شمس قابلة للطي للزجاج الأمامي."
},

{
    id:22,
    name:"ملمع تابلوه NEW KAR برائحة جوز الهند 460 مل",
    category:"عناية بالسيارة",
    price:"90 جنيه",
    image:"img/p22.jpg",
    description:"ملمع ومنظف للتابلوه برائحة جوز الهند."
}
];
