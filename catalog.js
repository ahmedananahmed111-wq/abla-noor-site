/* Miss Nour — catalog
   files[] = الملفات الموجودة فعلاً على السيرفر تحت media/<book>/ .
   كل عنصر = اسم الملف بدون الامتداد. لو الملف مش موجود متحطوش هنا.
   السكربت بيتولد من محتوى الفولدر الحقيقي — متكتبش فيه حاجة من دماغك. */
window.CATALOG = {
  brand: "Miss Nour",
  tagline: "منصة التعليم المصرية",
  dua: "اللهم اغفر له وارحمه واجعل قبره روضة من رياض الجنة",
  stages: [
    { id:"kg",      name:"كي جي",   icon:"ك", cls:"p",  note:"حروف وأرقام" },
    { id:"primary", name:"ابتدائي", icon:"ا", cls:"y",  note:"6 صفوف" },
    { id:"prep",    name:"إعدادي",  icon:"ع", cls:"b",  note:"3 صفوف" },
    { id:"sec",     name:"ثانوي",   icon:"ث", cls:"g2", note:"3 صفوف" }
  ],
  grades: [
    { id:"kg1", stage:"kg", name:"كي جي 1", short:"كي جي 1" },
    { id:"kg2", stage:"kg", name:"كي جي 2", short:"كي جي 2" },
    { id:"g1", stage:"primary", name:"الصف الأول الابتدائي",  short:"الأول"  },
    { id:"g2", stage:"primary", name:"الصف الثاني الابتدائي", short:"الثاني" },
    { id:"g3", stage:"primary", name:"الصف الثالث الابتدائي", short:"الثالث" },
    { id:"g4", stage:"primary", name:"الصف الرابع الابتدائي", short:"الرابع" },
    { id:"g5", stage:"primary", name:"الصف الخامس الابتدائي", short:"الخامس" },
    { id:"g6", stage:"primary", name:"الصف السادس الابتدائي", short:"السادس" },
    { id:"p1", stage:"prep", name:"الصف الأول الإعدادي",  short:"الأول"  },
    { id:"p2", stage:"prep", name:"الصف الثاني الإعدادي", short:"الثاني" },
    { id:"p3", stage:"prep", name:"الصف الثالث الإعدادي", short:"الثالث" },
    { id:"s1", stage:"sec",  name:"الصف الأول الثانوي",  short:"الأول"  },
    { id:"s2", stage:"sec",  name:"الصف الثاني الثانوي", short:"الثاني" },
    { id:"s3", stage:"sec",  name:"الصف الثالث الثانوي", short:"الثالث" }
  ],
  books: [
    { id:"g2-mar-t1", grade:"g2", videos:[{id:"11OAun3JQcc",a:8,b:10},{id:"5IYlTKXM6W4",a:11,b:16},{id:"WYVt71lbQws",a:17,b:23},{id:"qdrALypODZA",a:24,b:29},{id:"cViU1_8IKy8",a:30,b:36},{id:"lBS6cacncB4",a:37,b:40},{id:"fmyaWOpcQvk",a:41,b:42},{id:"_hFpkDbLgr4",a:43,b:43}], cleanB:true, cleanBExcept:["mar-p007b","mar-p010b"], noAudio:[], title:"رياضيات — عربي",     icon:"ر", cls:"o",
      folder:"nour-g2-mar-t1", prefix:"mar", term:"الترم الأول",
      files:['mar-p006a', 'mar-p006b', 'mar-p007a', 'mar-p007b', 'mar-p008a', 'mar-p008b', 'mar-p009a', 'mar-p009b', 'mar-p010a', 'mar-p010b', 'mar-p011a', 'mar-p011b', 'mar-p012a', 'mar-p012b', 'mar-p013a', 'mar-p013b', 'mar-p014a', 'mar-p014b', 'mar-p015a', 'mar-p015b', 'mar-p016a', 'mar-p016b', 'mar-p017a', 'mar-p017b', 'mar-p018a', 'mar-p018b', 'mar-p019a', 'mar-p019b', 'mar-p020a', 'mar-p020b', 'mar-p021a', 'mar-p021b', 'mar-p022a', 'mar-p022b', 'mar-p023a', 'mar-p023b', 'mar-p024a', 'mar-p024b', 'mar-p025a', 'mar-p025b', 'mar-p026a', 'mar-p026b', 'mar-p027a', 'mar-p027b', 'mar-p028a', 'mar-p028b', 'mar-p029a', 'mar-p029b', 'mar-p030a', 'mar-p030b', 'mar-p031a', 'mar-p031b', 'mar-p032a', 'mar-p032b', 'mar-p033a', 'mar-p033b', 'mar-p034a', 'mar-p034b', 'mar-p035a', 'mar-p035b', 'mar-p036a', 'mar-p036b', 'mar-p037a', 'mar-p037b', 'mar-p038a', 'mar-p038b', 'mar-p039a', 'mar-p039b', 'mar-p040a', 'mar-p040b', 'mar-p041a', 'mar-p041b', 'mar-p042a', 'mar-p042b', 'mar-p043a', 'mar-p043b', 'mar-p044a', 'mar-p044b', 'mar-p045a', 'mar-p045b', 'mar-p046a', 'mar-p046b', 'mar-p047a', 'mar-p047b', 'mar-p048a', 'mar-p048b', 'mar-p049a', 'mar-p049b', 'mar-p050a', 'mar-p050b', 'mar-p051a', 'mar-p051b', 'mar-p052a', 'mar-p052b', 'mar-p053a', 'mar-p053b', 'mar-p054a', 'mar-p054b', 'mar-p055a', 'mar-p055b', 'mar-p056a', 'mar-p056b', 'mar-p057a', 'mar-p057b', 'mar-p058a', 'mar-p058b', 'mar-p059a', 'mar-p059b', 'mar-p060a', 'mar-p060b', 'mar-p061a', 'mar-p061b', 'mar-p062a', 'mar-p062b', 'mar-p063a', 'mar-p063b', 'mar-p064a', 'mar-p064b', 'mar-p065a', 'mar-p065b', 'mar-p066a', 'mar-p066b', 'mar-p067a', 'mar-p067b', 'mar-p068a', 'mar-p068b', 'mar-p069a', 'mar-p069b', 'mar-p070a', 'mar-p070b', 'mar-p071a', 'mar-p071b', 'mar-p072a', 'mar-p072b', 'mar-p073a', 'mar-p073b', 'mar-p074a', 'mar-p074b', 'mar-p075a', 'mar-p075b', 'mar-p076a', 'mar-p076b', 'mar-p077a', 'mar-p077b', 'mar-p078a', 'mar-p078b', 'mar-p079a', 'mar-p079b', 'mar-p080a', 'mar-p080b', 'mar-p081a', 'mar-p081b', 'mar-p082a', 'mar-p082b', 'mar-p083a', 'mar-p083b', 'mar-p084a', 'mar-p084b', 'mar-p085a', 'mar-p085b', 'mar-p086a', 'mar-p086b', 'mar-p087a', 'mar-p087b', 'mar-p088a', 'mar-p088b', 'mar-p089a', 'mar-p089b', 'mar-p090a', 'mar-p090b', 'mar-p091a', 'mar-p091b', 'mar-p092a', 'mar-p092b', 'mar-p093a', 'mar-p093b', 'mar-p094a', 'mar-p094b', 'mar-p095a', 'mar-p095b', 'mar-p096a', 'mar-p096b', 'mar-p097a', 'mar-p097b', 'mar-p098_c1', 'mar-p098_c2', 'mar-p098_c3', 'mar-p098_c4', 'mar-p098a', 'mar-p098b', 'mar-p099a', 'mar-p099b', 'mar-p100a', 'mar-p100b', 'mar-p101a', 'mar-p101b', 'mar-p102a', 'mar-p102b', 'mar-p103a', 'mar-p103b', 'mar-p104a', 'mar-p104b', 'mar-p105a', 'mar-p105b', 'mar-p106a', 'mar-p106b', 'mar-p107a', 'mar-p107b', 'mar-p108a', 'mar-p108b', 'mar-p109a', 'mar-p109b', 'mar-p110a', 'mar-p110b', 'mar-p111a', 'mar-p111b', 'mar-p112a', 'mar-p112b', 'mar-p113a', 'mar-p113b', 'mar-p114a', 'mar-p114b', 'mar-p115a', 'mar-p115b', 'mar-p116a', 'mar-p116b', 'mar-p117a', 'mar-p117b', 'mar-p118a', 'mar-p118b', 'mar-p119a', 'mar-p119b', 'mar-p120a', 'mar-p120b', 'mar-p121a', 'mar-p121b', 'mar-p122a', 'mar-p122b', 'mar-p123a', 'mar-p123b'], cues:{"mar-p007b": [15, 31.66], "mar-p010b": [15.8, 28.37]} },
    { id:"g2-isl-t1", grade:"g2", title:"التربية الإسلامية",   icon:"د", cls:"g2",
      folder:"nour-g2-isl-t1", prefix:"isl", term:"الترم الأول",
      files:['isl-p008', 'isl-p009', 'isl-p010', 'isl-p011', 'isl-p012', 'isl-p013', 'isl-p014', 'isl-p015', 'isl-p016', 'isl-p017', 'isl-p018', 'isl-p019', 'isl-p020', 'isl-p021a', 'isl-p021b', 'isl-p022', 'isl-p023', 'isl-p024', 'isl-p025', 'isl-p026', 'isl-p027', 'isl-p028', 'isl-p029a', 'isl-p029b', 'isl-p030', 'isl-p031', 'isl-p032', 'isl-p033', 'isl-p034', 'isl-p035', 'isl-p036', 'isl-p037', 'isl-p038', 'isl-p039', 'isl-p040', 'isl-p041', 'isl-p042', 'isl-p043', 'isl-p044', 'isl-p045', 'isl-p046', 'isl-p047', 'isl-p048', 'isl-p049', 'isl-p050', 'isl-p051', 'isl-p052', 'isl-p053', 'isl-p054', 'isl-p055', 'isl-p056', 'isl-p057', 'isl-p058', 'isl-p059', 'isl-p060', 'isl-p061', 'isl-p062', 'isl-p063', 'isl-p064', 'isl-p065', 'isl-p066', 'isl-p067', 'isl-p068', 'isl-p069', 'isl-p070', 'isl-p071', 'isl-p072', 'isl-p073', 'isl-p074', 'isl-p075', 'isl-p076', 'isl-p077', 'isl-p078', 'isl-p079', 'isl-p080', 'isl-p081', 'isl-p082', 'isl-p083', 'isl-p084', 'isl-p085', 'isl-p086', 'isl-p087', 'isl-p088'] },
    { id:"g2-eng-t1", grade:"g2", title:"اللغة الإنجليزية",    icon:"E", cls:"b",
      folder:"nour-g2-eng-t1", prefix:"eng", term:"الترم الأول",
      files:['eng-p005', 'eng-p006', 'eng-p007', 'eng-p008', 'eng-p009', 'eng-p010', 'eng-p011', 'eng-p012', 'eng-p013', 'eng-p014', 'eng-p015', 'eng-p016', 'eng-p017', 'eng-p018', 'eng-p019', 'eng-p020', 'eng-p021', 'eng-p022', 'eng-p023', 'eng-p024', 'eng-p025', 'eng-p026', 'eng-p027', 'eng-p028', 'eng-p029', 'eng-p030', 'eng-p031', 'eng-p032', 'eng-p033', 'eng-p034', 'eng-p035', 'eng-p036', 'eng-p037', 'eng-p038', 'eng-p039', 'eng-p040', 'eng-p041', 'eng-p042', 'eng-p043', 'eng-p044', 'eng-p045', 'eng-p046', 'eng-p047', 'eng-p048', 'eng-p049', 'eng-p050', 'eng-p051', 'eng-p052', 'eng-p053', 'eng-p054', 'eng-p055', 'eng-p056', 'eng-p057', 'eng-p058', 'eng-p059', 'eng-p060', 'eng-p061', 'eng-p062', 'eng-p063', 'eng-p064', 'eng-p065', 'eng-p066', 'eng-p067', 'eng-p068', 'eng-p069', 'eng-p070', 'eng-p071', 'eng-p072', 'eng-p073', 'eng-p074', 'eng-p075', 'eng-p076', 'eng-p077', 'eng-p078', 'eng-p079', 'eng-p080', 'eng-p081', 'eng-p082', 'eng-p083', 'eng-p084', 'eng-p085', 'eng-p086', 'eng-p087', 'eng-p088', 'eng-p089', 'eng-p090', 'eng-p091', 'eng-p092', 'eng-p093', 'eng-p094', 'eng-p095', 'eng-p096', 'eng-p097', 'eng-p098', 'eng-p099', 'eng-p100', 'eng-p101', 'eng-p102', 'eng-p103', 'eng-p104'] },
    { id:"g2-men-t1", cards:true, numOffset:4, cues:{"men-p042b": [106.92, 131.62], "men-p052b": [126.96, 137.93], "men-p052b2": [137.93, 154.58], "men-p052b3": [154.58, 165.41], "men-p054b": [94.49, 104.0], "men-p054b2": [104.0, 133.01]}, cuesPending:{"men-p008b": [87.05, 103.39], "men-p009b": [109.82, 124.46], "men-p010b": [59.04, 69.22], "men-p010b2": [69.22, 77.47], "men-p011b": [101.45, 115.25], "men-p011b2": [115.25, 130.22], "men-p012b": [91.13, 105.74], "men-p013b": [122.47, 140.86], "men-p014b": [92.55, 102.97], "men-p014b2": [102.97, 120.19], "men-p015b": [95.21, 105.12], "men-p015b2": [105.12, 121.01], "men-p016b": [101.81, 111.26], "men-p016b2": [111.26, 125.93], "men-p017b": [107.54, 124.08], "men-p018b": [97.32, 106.51], "men-p018b2": [106.51, 115.82], "men-p018b3": [115.82, 132.14], "men-p019b": [83.95, 92.83], "men-p019b2": [92.83, 102.46], "men-p019b3": [102.46, 118.3], "men-p020b": [75.46, 89.38], "men-p021b": [108.67, 126.38], "men-p022b": [74.83, 114.77], "men-p022b2": [114.77, 121.9], "men-p023b": [121.87, 159.14], "men-p023b2": [159.14, 196.99], "men-p023b3": [196.99, 210.0], "men-p024b": [77.54, 86.57], "men-p025b": [152.16, 186.91], "men-p025b2": [186.91, 193.37], "men-p025b3": [193.37, 237.96], "men-p025b4": [237.96, 244.25], "men-p026b": [98.02, 112.63], "men-p122b": [168.89, 189.89], "men-p122b2": [189.89, 205.27], "men-p123b": [202.99, 222.19], "men-p123b2": [222.19, 239.18], "men-p123b3": [239.18, 257.61], "men-p123b4": [257.61, 275.01], "men-p123b5": [275.01, 292.6], "men-p124b": [142.32, 160.63], "men-p125b": [186.26, 212.18], "men-p125b2": [212.18, 222.07], "men-p125b3": [222.07, 249.62], "men-p125b4": [249.62, 275.23], "men-p125b5": [275.23, 284.95]}, grade:"g2", title:"رياضيات — إنجليزي",   icon:"M", cls:"r",
      folder:"nour-g2-men-t1", prefix:"men", term:"الترم الأول",
      files:['men-p008', 'men-p008b', 'men-p009', 'men-p009b', 'men-p010', 'men-p010b', 'men-p010b2', 'men-p011', 'men-p011b', 'men-p011b2', 'men-p012', 'men-p012b', 'men-p013', 'men-p013b', 'men-p014', 'men-p014b', 'men-p014b2', 'men-p015', 'men-p015b', 'men-p015b2', 'men-p016', 'men-p016b', 'men-p016b2', 'men-p017', 'men-p017b', 'men-p018', 'men-p018b', 'men-p018b2', 'men-p018b3', 'men-p019', 'men-p019b', 'men-p019b2', 'men-p019b3', 'men-p020', 'men-p020b', 'men-p021', 'men-p021b', 'men-p022', 'men-p022b', 'men-p022b2', 'men-p023', 'men-p023b', 'men-p023b2', 'men-p023b3', 'men-p024', 'men-p024b', 'men-p025', 'men-p025b', 'men-p025b2', 'men-p025b3', 'men-p025b4', 'men-p026', 'men-p026b', 'men-p027', 'men-p028', 'men-p029', 'men-p030', 'men-p031', 'men-p032', 'men-p033', 'men-p034', 'men-p035', 'men-p036', 'men-p037', 'men-p038', 'men-p039', 'men-p039b', 'men-p040', 'men-p041', 'men-p042', 'men-p042b', 'men-p043', 'men-p044', 'men-p045', 'men-p046', 'men-p047', 'men-p048', 'men-p049', 'men-p050', 'men-p051', 'men-p052', 'men-p052b', 'men-p052b2', 'men-p052b3', 'men-p053', 'men-p054', 'men-p054b', 'men-p054b2', 'men-p055', 'men-p056', 'men-p057', 'men-p058', 'men-p059', 'men-p060', 'men-p061', 'men-p062', 'men-p063', 'men-p064', 'men-p065', 'men-p066', 'men-p067', 'men-p068', 'men-p069', 'men-p070', 'men-p071', 'men-p072', 'men-p073', 'men-p074', 'men-p075', 'men-p076', 'men-p077', 'men-p078', 'men-p079', 'men-p080', 'men-p081', 'men-p082', 'men-p083', 'men-p084', 'men-p085', 'men-p086', 'men-p087', 'men-p088', 'men-p089', 'men-p090', 'men-p091', 'men-p092', 'men-p093', 'men-p094', 'men-p095', 'men-p096', 'men-p097', 'men-p098', 'men-p099', 'men-p100', 'men-p101', 'men-p102', 'men-p103', 'men-p104', 'men-p105', 'men-p106', 'men-p107', 'men-p108', 'men-p109', 'men-p110', 'men-p111', 'men-p112', 'men-p113', 'men-p114', 'men-p115', 'men-p116', 'men-p117', 'men-p118', 'men-p119', 'men-p120', 'men-p121', 'men-p122', 'men-p122b', 'men-p122b2', 'men-p123', 'men-p123b', 'men-p123b2', 'men-p123b3', 'men-p123b4', 'men-p123b5', 'men-p124', 'men-p124b', 'men-p125', 'men-p125b', 'men-p125b2', 'men-p125b3', 'men-p125b4', 'men-p125b5'] },
    { id:"g1-mfr-t1", grade:"g1", title:"رياضيات — فرنساوي",   icon:"Σ", cls:"p",
      folder:"nour-g1-mfr-t1", prefix:"mfr", term:"الترم الأول",
      files:['mfr-p006', 'mfr-p006a', 'mfr-p006b', 'mfr-p007', 'mfr-p007a', 'mfr-p007b', 'mfr-p007b2', 'mfr-p007b3', 'mfr-p007b4', 'mfr-p008', 'mfr-p008a', 'mfr-p008b', 'mfr-p009', 'mfr-p009a', 'mfr-p009b', 'mfr-p010', 'mfr-p010a', 'mfr-p010b', 'mfr-p011', 'mfr-p011a', 'mfr-p011b', 'mfr-p011b2', 'mfr-p011b3', 'mfr-p011b4', 'mfr-p012', 'mfr-p012a', 'mfr-p012b', 'mfr-p013', 'mfr-p013a', 'mfr-p013b', 'mfr-p013b2', 'mfr-p013b3', 'mfr-p013b4', 'mfr-p014', 'mfr-p014a', 'mfr-p014b', 'mfr-p015', 'mfr-p015a', 'mfr-p015b', 'mfr-p016', 'mfr-p016a', 'mfr-p016b', 'mfr-p017', 'mfr-p017a', 'mfr-p017b', 'mfr-p017b2', 'mfr-p017b3', 'mfr-p018', 'mfr-p018a', 'mfr-p018b', 'mfr-p019', 'mfr-p019a', 'mfr-p019b', 'mfr-p019b2', 'mfr-p019b3', 'mfr-p019b4', 'mfr-p020', 'mfr-p020a', 'mfr-p020b', 'mfr-p021', 'mfr-p021a', 'mfr-p021b', 'mfr-p021b2', 'mfr-p021b3', 'mfr-p021b4', 'mfr-p022', 'mfr-p022a', 'mfr-p022b', 'mfr-p023', 'mfr-p023a', 'mfr-p023b', 'mfr-p023b2', 'mfr-p023b3', 'mfr-p023b4', 'mfr-p024', 'mfr-p024a', 'mfr-p024b', 'mfr-p025', 'mfr-p025a', 'mfr-p025b', 'mfr-p025b2', 'mfr-p025b3', 'mfr-p025b4', 'mfr-p026', 'mfr-p026a', 'mfr-p026b', 'mfr-p027', 'mfr-p027a', 'mfr-p027b', 'mfr-p027b2', 'mfr-p027b3', 'mfr-p027b4', 'mfr-p028', 'mfr-p028a', 'mfr-p028b', 'mfr-p029', 'mfr-p029a', 'mfr-p029b', 'mfr-p029b2', 'mfr-p029b3', 'mfr-p029b4', 'mfr-p030', 'mfr-p030a', 'mfr-p030b', 'mfr-p031', 'mfr-p031a', 'mfr-p031b', 'mfr-p031b2', 'mfr-p031b3', 'mfr-p031b4', 'mfr-p031b5', 'mfr-p032', 'mfr-p032a', 'mfr-p032b', 'mfr-p033', 'mfr-p033a', 'mfr-p033b', 'mfr-p033b2', 'mfr-p033b3', 'mfr-p033b4', 'mfr-p034', 'mfr-p034a', 'mfr-p034b', 'mfr-p035', 'mfr-p035a', 'mfr-p035b', 'mfr-p035b2', 'mfr-p035b3', 'mfr-p035b4', 'mfr-p036', 'mfr-p036a', 'mfr-p036b', 'mfr-p037', 'mfr-p037a', 'mfr-p037b', 'mfr-p037b2', 'mfr-p037b3', 'mfr-p037b4', 'mfr-p038', 'mfr-p038a', 'mfr-p038b', 'mfr-p039', 'mfr-p039a', 'mfr-p039b', 'mfr-p039b2', 'mfr-p039b3', 'mfr-p039b4', 'mfr-p039b5', 'mfr-p040', 'mfr-p040a', 'mfr-p040b', 'mfr-p041', 'mfr-p041a', 'mfr-p041b', 'mfr-p041b2', 'mfr-p041b3', 'mfr-p041b4', 'mfr-p042', 'mfr-p042a', 'mfr-p042b', 'mfr-p043', 'mfr-p043a', 'mfr-p043b', 'mfr-p044', 'mfr-p044a', 'mfr-p044b', 'mfr-p045', 'mfr-p045a', 'mfr-p045b', 'mfr-p045b2', 'mfr-p045b3', 'mfr-p045b4', 'mfr-p046', 'mfr-p046a', 'mfr-p046b', 'mfr-p047', 'mfr-p047a', 'mfr-p047b', 'mfr-p047b2', 'mfr-p047b3', 'mfr-p047b4', 'mfr-p047b5', 'mfr-p048', 'mfr-p048a', 'mfr-p048b', 'mfr-p049b2', 'mfr-p049b3', 'mfr-p049b4', 'mfr-p049b5', 'mfr-p049b6', 'mfr-p050', 'mfr-p050a', 'mfr-p050b', 'mfr-p050b2', 'mfr-p051', 'mfr-p051a', 'mfr-p051b', 'mfr-p051b2', 'mfr-p051b3', 'mfr-p051b4', 'mfr-p052', 'mfr-p052a', 'mfr-p052b', 'mfr-p053', 'mfr-p053a', 'mfr-p053b', 'mfr-p053b2', 'mfr-p054', 'mfr-p054a', 'mfr-p054b', 'mfr-p054b2', 'mfr-p055', 'mfr-p055a', 'mfr-p055b', 'mfr-p055b2', 'mfr-p055b3', 'mfr-p055b4', 'mfr-p056', 'mfr-p056a', 'mfr-p056b', 'mfr-p056b2', 'mfr-p057', 'mfr-p057a', 'mfr-p057b', 'mfr-p057b2', 'mfr-p058', 'mfr-p058a', 'mfr-p058b', 'mfr-p058b2', 'mfr-p059', 'mfr-p059a', 'mfr-p059b', 'mfr-p059b2', 'mfr-p059b3', 'mfr-p059b4', 'mfr-p060', 'mfr-p060a', 'mfr-p060b', 'mfr-p061', 'mfr-p061a', 'mfr-p061b', 'mfr-p062', 'mfr-p062a', 'mfr-p062b', 'mfr-p063', 'mfr-p063a', 'mfr-p063b', 'mfr-p064', 'mfr-p064a', 'mfr-p064b', 'mfr-p064b2', 'mfr-p065', 'mfr-p065a', 'mfr-p065b', 'mfr-p065b2', 'mfr-p066', 'mfr-p066a', 'mfr-p066b', 'mfr-p066b2', 'mfr-p067', 'mfr-p067a', 'mfr-p067b', 'mfr-p067b2', 'mfr-p068', 'mfr-p068a', 'mfr-p068b', 'mfr-p068b2', 'mfr-p069', 'mfr-p069a', 'mfr-p069b', 'mfr-p069b2', 'mfr-p070', 'mfr-p070a', 'mfr-p070b', 'mfr-p070b2', 'mfr-p071', 'mfr-p071a', 'mfr-p071b', 'mfr-p071b2', 'mfr-p072', 'mfr-p072a', 'mfr-p072b', 'mfr-p072b2', 'mfr-p073', 'mfr-p073a', 'mfr-p073b', 'mfr-p073b2', 'mfr-p073b3', 'mfr-p073b4', 'mfr-p074', 'mfr-p074a', 'mfr-p074b', 'mfr-p074b2', 'mfr-p075', 'mfr-p075a', 'mfr-p075b', 'mfr-p075b2', 'mfr-p075b3', 'mfr-p075b4', 'mfr-p075b5', 'mfr-p075b6', 'mfr-p076', 'mfr-p076a', 'mfr-p076b', 'mfr-p076b2', 'mfr-p076b3', 'mfr-p077', 'mfr-p077a', 'mfr-p077b', 'mfr-p077b2', 'mfr-p077b3', 'mfr-p077b4', 'mfr-p077b5', 'mfr-p077b6', 'mfr-p078', 'mfr-p078a', 'mfr-p078b', 'mfr-p078b2', 'mfr-p078b3', 'mfr-p078b4', 'mfr-p078b5', 'mfr-p078b6', 'mfr-p079', 'mfr-p079a', 'mfr-p079b', 'mfr-p079b2', 'mfr-p079b3', 'mfr-p079b4', 'mfr-p080', 'mfr-p080a', 'mfr-p080b', 'mfr-p080b2', 'mfr-p080b3', 'mfr-p081', 'mfr-p081a', 'mfr-p081b', 'mfr-p081b2', 'mfr-p081b3', 'mfr-p081b4', 'mfr-p081b5', 'mfr-p081b6', 'mfr-p081b7', 'mfr-p082', 'mfr-p082a', 'mfr-p082b', 'mfr-p082b2', 'mfr-p082b3', 'mfr-p083', 'mfr-p083a', 'mfr-p083b', 'mfr-p083b2', 'mfr-p083b3', 'mfr-p083b4', 'mfr-p083b5', 'mfr-p083b6', 'mfr-p083b7', 'mfr-p084', 'mfr-p084a', 'mfr-p084b', 'mfr-p084b2', 'mfr-p085', 'mfr-p085a', 'mfr-p085b', 'mfr-p085b2', 'mfr-p085b3', 'mfr-p085b4', 'mfr-p086', 'mfr-p086a', 'mfr-p086b', 'mfr-p087', 'mfr-p087a', 'mfr-p087b', 'mfr-p087b2', 'mfr-p087b3', 'mfr-p087b4', 'mfr-p088', 'mfr-p088a', 'mfr-p088b', 'mfr-p088b2', 'mfr-p089', 'mfr-p089a', 'mfr-p089b', 'mfr-p089b2', 'mfr-p089b3', 'mfr-p089b4', 'mfr-p090', 'mfr-p090a', 'mfr-p090b', 'mfr-p090b2', 'mfr-p091', 'mfr-p091a', 'mfr-p091b', 'mfr-p091b2', 'mfr-p091b3', 'mfr-p091b4', 'mfr-p092', 'mfr-p092a', 'mfr-p092b', 'mfr-p092b2', 'mfr-p093', 'mfr-p093a', 'mfr-p093b', 'mfr-p093b2', 'mfr-p093b3', 'mfr-p093b4'] }
  ],
  plan: {
  "kg1": [
    "حروف الهجاء",
    "الأرقام",
    "الألوان والأشكال",
    "مفردات مصوّرة"
  ],
  "kg2": [
    "حروف الهجاء",
    "الأرقام",
    "الألوان والأشكال",
    "مفردات مصوّرة"
  ],
  "g1": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "رياضيات — عربي",
    "رياضيات — إنجليزي",
    "رياضيات — فرنساوي"
  ],
  "g2": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "رياضيات — عربي",
    "رياضيات — إنجليزي",
    "رياضيات — فرنساوي"
  ],
  "g3": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "رياضيات — عربي",
    "رياضيات — إنجليزي",
    "رياضيات — فرنساوي"
  ],
  "g4": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "الرياضيات (عربي)",
    "الرياضيات (إنجليزي)",
    "الرياضيات (فرنسي)",
    "العلوم (عربي)",
    "العلوم (إنجليزي)",
    "العلوم (فرنسي)",
    "الدراسات الاجتماعية",
    "تكنولوجيا المعلومات",
    "المهارات المهنية",
    "مهارات إدارة الأسرة",
    "مهارات الزراعة",
    "المكتبات",
    "التربية المسرحية"
  ],
  "g5": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "الرياضيات (عربي)",
    "الرياضيات (إنجليزي)",
    "الرياضيات (فرنسي)",
    "العلوم (عربي)",
    "العلوم (إنجليزي)",
    "العلوم (فرنسي)",
    "الدراسات الاجتماعية",
    "تكنولوجيا المعلومات",
    "المهارات المهنية",
    "مهارات إدارة الأسرة",
    "مهارات الزراعة",
    "المكتبات",
    "التربية المسرحية"
  ],
  "g6": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "الرياضيات (عربي)",
    "الرياضيات (إنجليزي)",
    "الرياضيات (فرنسي)",
    "العلوم (عربي)",
    "العلوم (إنجليزي)",
    "العلوم (فرنسي)",
    "الدراسات الاجتماعية",
    "تكنولوجيا المعلومات",
    "المهارات المهنية",
    "مهارات إدارة الأسرة",
    "مهارات الزراعة",
    "المكتبات",
    "الإعلام التربوي"
  ],
  "p1": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "الدراسات الاجتماعية",
    "الرياضيات",
    "العلوم",
    "التربية الدينية"
  ],
  "p2": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "الدراسات الاجتماعية",
    "الرياضيات",
    "العلوم",
    "التربية الدينية"
  ],
  "p3": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "الدراسات الاجتماعية",
    "الرياضيات",
    "العلوم",
    "التربية الدينية"
  ],
  "s1": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "الرياضيات",
    "العلوم",
    "التاريخ",
    "الجغرافيا",
    "الفلسفة",
    "التربية الدينية"
  ],
  "s2": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "الرياضيات",
    "الفيزياء",
    "الكيمياء",
    "الأحياء",
    "التاريخ",
    "الجغرافيا"
  ],
  "s3": [
    "اللغة العربية",
    "اللغة الإنجليزية",
    "الرياضيات",
    "الفيزياء",
    "الكيمياء",
    "الأحياء",
    "التاريخ",
    "الجغرافيا"
  ]
},
  library: [
    { name:"بنك المعرفة المصري",      note:"مصادر الوزارة الرسمية",       url:"https://www.ekb.eg/",                icon:"★", cls:"b"  },
    { name:"وزارة التربية والتعليم",   note:"المناهج والقرارات الرسمية",   url:"https://moe.gov.eg/",                icon:"▤", cls:"y"  },
    { name:"خان أكاديمي — عربي",       note:"شرح مجاني لكل المواد",        url:"https://ar.khanacademy.org/",        icon:"◉", cls:"g2" },
    { name:"نفهم",                     note:"فيديوهات المنهج المصري",      url:"https://www.nafham.com/egypt",       icon:"▶", cls:"o"  },
    { name:"نجوى",                     note:"حصص مباشرة مع مدرسين",        url:"https://www.nagwa.com/ar/eg/",       icon:"✎", cls:"p"  }
  ]
};
