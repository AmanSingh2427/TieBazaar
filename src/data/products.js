export const CATEGORIES = {
  NECK_TIES: 'Neck Ties',
  BOW_TIES: 'Bow Ties',
  SCHOOL_UNIFORMS: 'School Uniforms',
  SCHOOL_BELTS: 'School Belts',
  SCHOOL_SOCKS: 'School Socks',
  POCKET_SQUARES: 'Pocket Squares'
};

export const SUB_CATEGORIES = {
  MEN_COLLECTION: 'Men Collection',
  KIDS_COLLECTION: 'Kids Collection'
};

export const products = [
  // ================= NECK TIES =================
  {
    id: 'neckties-zip-tie',
    name: 'Zip Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Highly convenient pre-tied zipper neckties designed for easy wear and uniform standards. Excellent for school uniforms and institutional dress codes.',
    specifications: {
      'Material': 'Premium Polyester Microfiber / Silk Satin Blend',
      'Width': '3.25 Inches (Adult), 2.5 Inches (Kids)',
      'Length': '20 Inches (Adult), 14 Inches (Kids) pre-tied zipper mechanism',
      'Packaging': 'Individual polybag or gift set box options',
      'Min Order (MOQ)': '100 Units',
      'Customization': 'Embroidered school/organization logo options available'
    },
    imageFolder: '/Images/Nack Tie/Zip Tie Set',
    // Zip Tie Set folder is empty on disk — use Solid Silk Tie Set images as representative
    images: [
      '/Images/Nack Tie/Solid Silk Tie Set/3_7c669c6f-884a-4857-af9f-face50a6f0fb_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/Final3_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SatinTieSWTH-216_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SatinTieSWTH-231Champagne_320x416.jpg'
    ],
    featured: true
  },
  {
    id: 'neckties-pattern-tie',
    name: 'Pattern Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Classic striped, checked, and jacquard patterned neckties. Ideal for corporate branding, executive school uniforms, and formal events.',
    specifications: {
      'Material': 'Woven Jacquard Polyester / Premium Silk',
      'Width': '3.25 Inches / 3.0 Inches',
      'Length': '58 Inches (Standard), 48 Inches (Kids)',
      'Min Order (MOQ)': '50 Units',
      'Customization': 'Custom club/institutional stripes and jacquard weaving'
    },
    imageFolder: '/Images/Nack Tie/Pattern Tie Set',
    images: [
      '/Images/Nack Tie/Pattern Tie Set/WTH-A107Final_480x320.jpg',
      '/Images/Nack Tie/Pattern Tie Set/WTH-A172Final_480x320.jpg',
      '/Images/Nack Tie/Pattern Tie Set/WTH-A228Final_480x320.jpg',
      '/Images/Nack Tie/Pattern Tie Set/WTH-A262Final_480x320.jpg',
      '/Images/Nack Tie/Pattern Tie Set/LTD-BB20Final_c38853c8-a6d8-4aef-98c3-45f442478a39_480x320.jpg',
      '/Images/Nack Tie/Pattern Tie Set/WTH-A337_352x320.jpg'
    ],
    featured: true
  },
  {
    id: 'neckties-pin-dot-tie',
    name: 'Pin Dot Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Elegant pin-dot textured ties offering a sophisticated modern look for teachers, board members, and high-tier academic personnel.',
    specifications: {
      'Material': '100% Woven Microfiber / Silk',
      'Width': '3.0 Inches',
      'Length': '58 Inches',
      'Min Order (MOQ)': '50 Units',
      'Colors': 'Navy Blue, Burgundy Red, Emerald Green, Royal Blue'
    },
    imageFolder: '/Images/Nack Tie/Pin Dot Tie Set',
    images: [
      '/Images/Nack Tie/Pin Dot Tie Set/SWTHPD-05Final_384x320.jpg',
      '/Images/Nack Tie/Pin Dot Tie Set/SWTHPD-06_352x320.jpg',
      '/Images/Nack Tie/Pin Dot Tie Set/SWTHPD-07_352x320.jpg',
      '/Images/Nack Tie/Pin Dot Tie Set/SWTHPD-12_352x320.jpg',
      '/Images/Nack Tie/Pin Dot Tie Set/SWTHPD-22_352x320.jpg',
      '/Images/Nack Tie/Pin Dot Tie Set/SWTHPD-46BrightRed_416x320.jpg'
    ],
    featured: true
  },
  {
    id: 'neckties-solid-silk-tie',
    name: 'Solid Silk Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Lustrous, premium quality solid color silk ties. Perfect for special uniform ceremonies, school band performances, and formal school clubs.',
    specifications: {
      'Material': '100% Pure Mulberry Silk / Heavy Satin',
      'Width': '3.25 Inches',
      'Length': '58 Inches',
      'Min Order (MOQ)': '50 Units',
      'Finish': 'Premium satin gloss finish'
    },
    imageFolder: '/Images/Nack Tie/Solid Silk Tie Set',
    images: [
      '/Images/Nack Tie/Solid Silk Tie Set/3_7c669c6f-884a-4857-af9f-face50a6f0fb_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/Final3_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/IMG_0001copy_09b731f6-1b19-43e6-9de1-0f1fd6dfb0f7_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SatinTieSWTH-216_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SatinTieSWTH-218Coral_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SatinTieSWTH-248_320x416.jpg'
    ],
    featured: true
  },
  {
    id: 'neckties-solid-micro-grid-tie',
    name: 'Solid Micro Grid Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Ties featuring a subtle micro-grid waffle pattern, providing texture and a contemporary corporate look for senior student leaders and staff.',
    specifications: {
      'Material': 'High-density Microfiber Jacquard',
      'Width': '3.0 Inches',
      'Length': '58 Inches',
      'Min Order (MOQ)': '100 Units',
      'Texture': 'Grid/Waffle weave'
    },
    imageFolder: '/Images/Nack Tie/Solid Micro Grid Tie Set',
    images: [
      '/Images/Nack Tie/Solid Micro Grid Tie Set/SWTH-01BFinal_480x320.webp',
      '/Images/Nack Tie/Solid Micro Grid Tie Set/SWTH-01WFinal_480x320.jpg',
      '/Images/Nack Tie/Solid Micro Grid Tie Set/SWTH-07_320x320.jpg',
      '/Images/Nack Tie/Solid Micro Grid Tie Set/SWTH-08_320x320.jpg',
      '/Images/Nack Tie/Solid Micro Grid Tie Set/SWTH-10_320x320.jpg',
      '/Images/Nack Tie/Solid Micro Grid Tie Set/SWTH-14_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'neckties-corded-weave-tie',
    name: 'Corded Weave Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Structured corded-texture ties that are durable and robust, offering a sharp look that holds its shape through all-day wear.',
    specifications: {
      'Material': 'Ribbed Polyester Weave',
      'Width': '3.25 Inches',
      'Length': '58 Inches',
      'Min Order (MOQ)': '100 Units',
      'Features': 'Heavy interlining for structure, stain resistant finish'
    },
    imageFolder: '/Images/Nack Tie/Corded Weave Tie Set',
    images: [
      '/Images/Nack Tie/Corded Weave Tie Set/SWTH-135B_6ee356cb-29e7-4bf1-ad8f-1c2c93d5374f_320x416.jpg',
      '/Images/Nack Tie/Corded Weave Tie Set/SWTH-136A_25c06aeb-d284-415a-845f-a883add50174_320x416.jpg',
      '/Images/Nack Tie/Corded Weave Tie Set/SWTH-140A_320x320.jpg',
      '/Images/Nack Tie/Corded Weave Tie Set/SWTH-150A_320x320.jpg',
      '/Images/Nack Tie/Corded Weave Tie Set/SWTH-152B1_320x416.jpg',
      '/Images/Nack Tie/Corded Weave Tie Set/SWTH-157_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'neckties-solid-silk-skinny-tie',
    name: 'Solid Silk Skinny Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Trendy slim-profile solid ties catering to high school students, college events, and modern corporate attire.',
    specifications: {
      'Material': 'Mulberry Silk Satin',
      'Width': '2.0 Inches / 2.25 Inches (Skinny profile)',
      'Length': '57 Inches',
      'Min Order (MOQ)': '100 Units',
      'Color Palette': 'Full selection of school house colors'
    },
    imageFolder: '/Images/Nack Tie/Solid Silk Skinny Tie Set',
    // Solid Silk Skinny Tie Set folder is empty — use Skinny Tie images
    images: [
      '/Images/Nack Tie/Skinny Tie/SatinSkinnySSKT-231Champagne_320x416.jpg',
      '/Images/Nack Tie/Skinny Tie/SatinSkinnySSKT-235Cinnamon_320x416.jpg',
      '/Images/Nack Tie/Skinny Tie/SSKT-208Final_480x320.jpg',
      '/Images/Nack Tie/Skinny Tie/SSKT-204Final_492f2112-6bc8-43ff-ac38-d6f7612ea76c_480x320.jpg'
    ],
    featured: false
  },
  {
    id: 'neckties-knit-tie',
    name: 'Knit Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Square-bottom knitted ties giving a sophisticated, semi-formal appeal. Extremely popular for university clubs and premium institutional uniforms.',
    specifications: {
      'Material': '100% Knitted Polyester / Wool-blend',
      'Width': '2.25 Inches (Flat square end)',
      'Length': '58 Inches',
      'Min Order (MOQ)': '100 Units',
      'Style': 'Classic textured knit'
    },
    imageFolder: '/Images/Nack Tie/Skinny Tie',
    images: [
      '/Images/Nack Tie/Skinny Tie/CWSKT-135A_320x416.jpg',
      '/Images/Nack Tie/Skinny Tie/CWSKT-140copy_320x320.jpg',
      '/Images/Nack Tie/Skinny Tie/CWSKT-142copy_320x320.jpg',
      '/Images/Nack Tie/Skinny Tie/CWSKT-143copy_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'neckties-skinny-tie',
    name: 'Skinny Tie',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Youthful and energetic slim ties, suitable for school music bands, drama clubs, and secondary school uniforms.',
    specifications: {
      'Material': 'Woven Microfiber / Cotton-blend',
      'Width': '2.0 Inches',
      'Length': '57 Inches',
      'Min Order (MOQ)': '100 Units'
    },
    imageFolder: '/Images/Nack Tie/Skinny Tie',
    images: [
      '/Images/Nack Tie/Skinny Tie/CWSKT-145copy_320x320.jpg',
      '/Images/Nack Tie/Skinny Tie/CWSKT-146copy_320x320.jpg',
      '/Images/Nack Tie/Skinny Tie/CWSKT-153copy_320x320.jpg',
      '/Images/Nack Tie/Skinny Tie/CWSKT-158copy_320x320.jpg',
      '/Images/Nack Tie/Skinny Tie/CWSKT-160copy_320x320.jpg',
      '/Images/Nack Tie/Skinny Tie/HorizontalSkinnyStripesSSKHT-119BeigeGold_320x416.jpg'
    ],
    featured: false
  },
  {
    id: 'neckties-tall-tie',
    name: 'Tall Tie Set',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Extra-long neckties specifically manufactured for tall students, teachers, and university staff requiring customized proportions.',
    specifications: {
      'Material': 'Premium Woven Polyester Jacquard',
      'Width': '3.25 Inches',
      'Length': '63 Inches (Extra long)',
      'Min Order (MOQ)': '50 Units',
      'Customization': 'Available in striped or solid designs'
    },
    imageFolder: '/Images/Nack Tie/Tall Tie Set',
    images: [
      '/Images/Nack Tie/Tall Tie Set/LTD-9Final_27b3a98c-b4aa-4341-a97c-feaba13fde74_480x320.jpg',
      '/Images/Nack Tie/Tall Tie Set/LTDWXL-08_480x320.jpg',
      '/Images/Nack Tie/Tall Tie Set/LTDXL-585_320x352.jpg',
      '/Images/Nack Tie/Tall Tie Set/WTH-812_352x320.jpg',
      '/Images/Nack Tie/Tall Tie Set/WTHXL-872_384x320.jpg',
      '/Images/Nack Tie/Tall Tie Set/WTHXL-907_384x320.jpg'
    ],
    featured: false
  },
  {
    id: 'neckties-white-tie',
    name: 'White Tie',
    category: CATEGORIES.NECK_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Pure white formal ties. Essential for laboratory coats, nursing schools, special convocation ceremonies, and national day uniform routines.',
    specifications: {
      'Material': 'Premium Satin / Easy-wash Microfiber',
      'Width': '3.0 Inches',
      'Length': '58 Inches (Adult), 14 Inches (Kids Zip)',
      'Min Order (MOQ)': '100 Units',
      'Care': 'Stain-guard coating applied for durability'
    },
    imageFolder: '/Images/Nack Tie/Solid Silk Tie Set',
    images: [
      '/Images/Nack Tie/Solid Silk Tie Set/SWTH-225Final1_384x320.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SatinTieSWTH-245DustySage_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SatinTieSWTH-246_320x416.jpg',
      '/Images/Nack Tie/Solid Silk Tie Set/SWTH-255Final_480x320.webp'
    ],
    featured: false
  },

  // ================= BOW TIES =================
  {
    id: 'bowties-pre-tied-solid-silk',
    name: 'Pre-Tied Solid Silk Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Luxurious pre-tied solid silk bow ties with an adjustable neck strap. Perfect for formal uniform events, choirs, and academic galas.',
    specifications: {
      'Material': '100% Pure Silk Satin',
      'Bow Size': '4.5" x 2.5" (Adult), 3.75" x 2.0" (Kids)',
      'Strap': 'Adjustable sliding metal buckle fits neck sizes up to 20"',
      'Min Order (MOQ)': '50 Sets',
      'Color Range': 'Gold, Royal Navy, Maroon, Crimson, Emerald, Black'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/Darker_ad05f9fa-19b7-4d5c-a6df-86a09f268da4_320x416.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/FinalTest_416x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/IMG_0003copy_509b8c4f-48db-4cfd-ba3b-4b1f3e1987f5_320x416.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-145_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-208_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SatinPre-TiedBowTieSPTBT-216_320x416.jpg'
    ],
    featured: true
  },
  {
    id: 'bowties-pre-tied-solid-micro-grid',
    name: 'Pre-Tied Solid Micro Grid Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Textured micro-grid weave bow ties that resist wrinkles, holding a crisp shape for senior prefects and institutional hosts.',
    specifications: {
      'Material': 'Jacquard Woven Microfiber',
      'Bow Size': '4.75" x 2.5"',
      'Min Order (MOQ)': '100 Sets',
      'Texture': 'Waffle / Micro grid'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-solid-micro-grid-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-solid-micro-grid-bow-tie-set/MGPTBT-01_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-micro-grid-bow-tie-set/MGPTBT-05BFinal_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-micro-grid-bow-tie-set/MGPTBT-06_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-micro-grid-bow-tie-set/MGPTBT-08_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-micro-grid-bow-tie-set/IMG_0002copy_cd564066-5bc5-4c00-8f61-fb5b4bc69553_416x320.jpg'
    ],
    featured: false
  },
  {
    id: 'bowties-pre-tied-pattern',
    name: 'Pre-Tied Pattern Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Polka dot, striped, and school tartan plaid patterned bow ties. A bright, professional addition to pre-school and elementary school uniform sets.',
    specifications: {
      'Material': 'Fine Polyester Jacquard',
      'Min Order (MOQ)': '100 Sets',
      'Patterns': 'Stripes, Checks, Polka Dots, Tartan Plaid'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-pattern-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1318_320x320.webp',
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1456Final_320x352.jpg',
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1837Final_320x384.jpg',
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1856Final_320x352.jpg',
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1319_d684a98c-d5e2-4875-b25e-9d9a3dc9d45b_320x320.jpg'
    ],
    featured: true
  },
  {
    id: 'bowties-pre-tied-pin-dot',
    name: 'Pre-Tied Pin Dot Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Dotted micro-texture bow ties offering a subtle, smart design that matches formal blazers and administrative uniforms.',
    specifications: {
      'Material': 'Premium Polyester',
      'Min Order (MOQ)': '100 Sets',
      'Detailing': 'Tonal pin dots'
    },
    imageFolder: '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set',
    images: [
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-11Final_320x320.jpg',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-21Final_320x320.jpg',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-25Final_320x320.jpg',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-37Final_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'bowties-pre-tied-corded-weave',
    name: 'Pre-Tied Corded Weave Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Heavy corded structure bow ties that provide a matte finish and premium B2B quality for high-use corporate uniforms.',
    specifications: {
      'Material': 'Ribbed Woven Polyester',
      'Min Order (MOQ)': '100 Sets',
      'Texture': 'Corded ridges'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-136_0c1e524b-bd35-4f35-9eac-e44351e80f43_320x320.jpg',
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-138DPlatinumDarkGreyFinal_320x352.jpg',
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-141_320x320.jpg',
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-138_2f67fa93-7cb6-4a3e-8fdf-a21c33a58833_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'bowties-pre-tied-velvet',
    name: 'Pre-Tied Velvet Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION, SUB_CATEGORIES.KIDS_COLLECTION],
    description: 'Plush velvet bow ties featuring deep, rich colors. Premium items for high-end boarding school dress uniforms and musical orchestra bands.',
    specifications: {
      'Material': 'Premium Cotton/Silk Velvet',
      'Bow Size': '4.5" x 2.6"',
      'Min Order (MOQ)': '50 Sets',
      'Lining': 'Stiff double interlining'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-velvet-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-velvet-bow-tie-set/PTVBT103_320x320.jpg',
      '/Images/Bow Tie/pre-tied-velvet-bow-tie-set/VLVT-02MaroonFinal_480x320.webp',
      '/Images/Bow Tie/pre-tied-velvet-bow-tie-set/VLVT-05Final_480x320.jpg',
      '/Images/Bow Tie/pre-tied-velvet-bow-tie-set/VLVT-08Final_480x320.webp',
      '/Images/Bow Tie/pre-tied-velvet-bow-tie-set/VLVT-09Final_480x320.webp',
      '/Images/Bow Tie/pre-tied-velvet-bow-tie-set/VLVT-100Final_480x320.webp'
    ],
    featured: false
  },
  {
    id: 'bowties-self-tie-pattern',
    name: 'Self-Tie Pattern Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Traditional self-tie bow ties in striped and plaid school patterns. Promotes heritage styling for elite institutions and private academies.',
    specifications: {
      'Material': 'Woven Jacquard Silk / Polyester',
      'Style': 'Self-Tie (Freestyle)',
      'Adjustability': 'Collar size markers (14" to 19")',
      'Min Order (MOQ)': '50 Sets'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-pattern-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-2005Final_320x384.webp',
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1837Final_320x384.jpg',
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1856Final_320x352.jpg',
      '/Images/Bow Tie/pre-tied-pattern-bow-tie-set/BWTH-1456Final_320x352.jpg'
    ],
    featured: false
  },
  {
    id: 'bowties-self-tie-solid-silk',
    name: 'Self-Tie Solid Silk Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Freestyle solid color silk bow ties. The benchmark of premium university societies and graduation formal dinners.',
    specifications: {
      'Material': '100% Habotai Silk / Satin',
      'Style': 'Self-Tie',
      'Min Order (MOQ)': '50 Sets'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-235Final1_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-237Final_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-240Final1_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-242Final1_320x320.jpg',
      '/Images/Bow Tie/pre-tied-solid-silk-bow-tie-set/SPTBT-244Final_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'bowties-self-tie-solid-pin-dot',
    name: 'Self-Tie Solid Pin Dot Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Freestyle bow ties featuring classic woven pin-dots. Blends historical style with sharp executive uniform demands.',
    specifications: {
      'Material': 'Woven Microfiber',
      'Style': 'Self-Tie (Adjustable)',
      'Min Order (MOQ)': '100 Sets'
    },
    imageFolder: '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set',
    images: [
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/BWTH-874Final_320x384.jpg',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-11Final_320x320.jpg',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-21Final_320x320.jpg',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-22Final_320x320.webp',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-25Final_320x320.jpg',
      '/Images/Bow Tie/self-tie-solid-pin-dot-bow-tie-set/PDPTBT-37Final_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'bowties-self-tie-corded-weave',
    name: 'Self-Tie Corded Weave Bow Tie Set',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Classic ribbed freestyle bow ties. Durable texture ensures knot stability for corporate hospitality and academic groups.',
    specifications: {
      'Material': '100% Ribbed Woven Polyester',
      'Min Order (MOQ)': '100 Sets'
    },
    imageFolder: '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set',
    images: [
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-136_320x320.webp',
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-141_55458daa-8d47-48dd-b859-1360a3fcc5da_320x320.webp',
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-138DPlatinumDarkGreyFinal_320x352.jpg',
      '/Images/Bow Tie/pre-tied-corded-weave-bow-tie-set/CWPTBT-136_0c1e524b-bd35-4f35-9eac-e44351e80f43_320x320.jpg'
    ],
    featured: false
  },
  {
    id: 'bowties-knit-bow-tie',
    name: 'Knit Bow Tie',
    category: CATEGORIES.BOW_TIES,
    subcategories: [SUB_CATEGORIES.MEN_COLLECTION],
    description: 'Textured knitted bow ties with pre-tied elastic bands. Provides an outstanding smart-casual or creative identity for schools and colleges.',
    specifications: {
      'Material': 'Knitted Mercerized Polyester',
      'Min Order (MOQ)': '100 Sets',
      'Elastic Strap': 'Comfort fit stretch band'
    },
    imageFolder: '/Images/Bow Tie/knit-bow-tie',
    images: [
      '/Images/Bow Tie/knit-bow-tie/KNITBT-01Final_27d8b8cc-3839-42bb-afbe-7eadf2cb43fb_320x320.jpg',
      '/Images/Bow Tie/knit-bow-tie/KNITBT-02Final_320x320.jpg',
      '/Images/Bow Tie/knit-bow-tie/KNITBT-03Final_320x320.jpg',
      '/Images/Bow Tie/knit-bow-tie/KNITBT-04Final_320x320.jpg',
      '/Images/Bow Tie/knit-bow-tie/KNITBT-05Final_320x320.jpg',
      '/Images/Bow Tie/knit-bow-tie/KNITBT-06Final_1541cdd9-74d5-4b82-bd75-65a0d7063859_320x320.jpg'
    ],
    featured: false
  },

  // ================= SCHOOL UNIFORMS =================
  {
    id: 'uniform-half-sleeve-shirt',
    name: 'School Uniform Half-Sleeve Shirt',
    category: CATEGORIES.SCHOOL_UNIFORMS,
    description: 'Premium quality school shirts crafted from breathable, easy-iron poly-cotton blend. Features double-stitched seams for daily active school wear.',
    specifications: {
      'Material': '65% Polyester / 35% Cotton (Easy-iron)',
      'Sizes Available': 'Nursery to 12th Standard sizes',
      'Colors': 'White, Sky Blue, Cream, Light Pink, Stripes',
      'Fabric Weight': '115 - 130 GSM',
      'Min Order (MOQ)': '200 Units'
    },
    imageFolder: '/Images/School Dress',
    images: [
      '/Images/School Dress/resized-Amity Summer Boys Half Sleeves Shirt - Class Nursery, KG to 12-1646813013547.webp',
      '/Images/School Dress/resized-KVS 1-1646998142960.webp',
      '/Images/School Dress/resized-gd-goenka-bluet-shirt-1646992970142.webp',
      '/Images/School Dress/resized-bbps 7-1646991476645.webp'
    ],
    featured: true
  },
  {
    id: 'uniform-tunic-skirt',
    name: 'Institutional Pleated Tunic & Skirt',
    category: CATEGORIES.SCHOOL_UNIFORMS,
    description: 'Durable, neat, and crease-resistant pleated tunics and skirts for girls. Features side pockets and high-grade zippers designed for longevity.',
    specifications: {
      'Material': 'Polyester Viscose (PV Blend) / Woolen Blend for Winter',
      'Sizes Available': 'All standard school age brackets',
      'Patterns': 'Solid Navy, Grey, Bottle Green, Pleated Checks, Tartans',
      'Min Order (MOQ)': '100 Units'
    },
    imageFolder: '/Images/School Dress',
    images: [
      '/Images/School Dress/resized-Amity Summer Girls Tunic - Class 1 to 3-1646809007238.webp',
      '/Images/School Dress/resized-prudence tunic-1679570741409.webp',
      '/Images/School Dress/resized-psdm summer tunic (1)-1646995404689.webp',
      '/Images/School Dress/resized-gdg blueskirt6-12-1643703264201.webp',
      '/Images/School Dress/resized-skir_gallas-1646300874321.webp'
    ],
    featured: true
  },
  {
    id: 'uniform-trousers-shorts',
    name: 'School Uniform Trousers & Shorts',
    category: CATEGORIES.SCHOOL_UNIFORMS,
    description: 'Tailored school shorts and trousers with reinforced knees and adjustable waistbands, delivering comfort and durability all year.',
    specifications: {
      'Material': 'Polyester Viscose / Cotton Drill',
      'Features': 'Stain-resistant coating, adjustable waist elastic',
      'Min Order (MOQ)': '100 Units'
    },
    imageFolder: '/Images/School Dress',
    images: [
      '/Images/School Dress/resized-Amity Summer Boys Shorts - Class 1 to 5-1646824340802.webp',
      '/Images/School Dress/resized-Grey Short-1646302269204.webp',
      '/Images/School Dress/resized-gdg blue trouser-1643782668852.webp',
      '/Images/School Dress/resized-gdg capri 3-5-1643705231272.webp'
    ],
    featured: false
  },
  {
    id: 'uniform-house-tshirts',
    name: 'House Activity T-Shirts',
    category: CATEGORIES.SCHOOL_UNIFORMS,
    description: 'Vibrant house and sports activity T-shirts made of breathable dry-fit or pure cotton fabrics. Ensures flexibility and freshness during sports events.',
    specifications: {
      'Material': '100% Combed Cotton / Honeycomb Matty / Polyester Dry-Fit',
      'House Colors': 'Red (Ruby), Blue (Sapphire), Green (Emerald), Yellow (Topaz)',
      'Min Order (MOQ)': '200 Units'
    },
    imageFolder: '/Images/School Dress',
    images: [
      '/Images/School Dress/resized-Amity Summer Unisex Red House T-Shirt - Class 1 to 12-1646806168774.webp',
      '/Images/School Dress/resized-Amity Summer Unisex Blue House T-Shirt - Class 1 to 12-1646803461015.webp',
      '/Images/School Dress/resized-Amity Summer Unisex Green House T-Shirt - Class 1 to 12-1646805499696.webp',
      '/Images/School Dress/resized-Amity Summer Unisex Yellow House T-Shirt - Class 1 to 12-1646806776287.webp',
      '/Images/School Dress/resized-DTEA HARMONY HOUSE T-SHIRT-1647002550677.webp'
    ],
    featured: true
  },
  {
    id: 'uniform-winter-pullover',
    name: 'Winter Sweaters & Blazers',
    category: CATEGORIES.SCHOOL_UNIFORMS,
    description: 'Thick, warm, and anti-pilling school pullovers and formal blazers. Tailored to keep students warm while preserving institutional styling.',
    specifications: {
      'Material': 'Acrylic Wool / Premium Blended Tweed for Blazers',
      'Design': 'V-Neck sweaters, full sleeve, ribbed cuffs and hem',
      'Min Order (MOQ)': '100 Units'
    },
    imageFolder: '/Images/School Dress',
    images: [
      '/Images/School Dress/resized-GD GOENKA FULL SLEEVE PULLOVER-1763014448463.webp',
      '/Images/School Dress/resized-stxaviercoatmaroon-1661237014080.webp',
      '/Images/School Dress/resized-stxavierpullover-1661237727468.webp',
      '/Images/School Dress/resized-DAV 8-1679403497002.webp'
    ],
    featured: false
  },
  {
    id: 'uniform-sports-track-suit',
    name: 'Sports Fleece Track Suit',
    category: CATEGORIES.SCHOOL_UNIFORMS,
    description: 'Cozy and durable fleece tracksuits for physical education classes. Offers unrestricted mobility and high heat retention for winters.',
    specifications: {
      'Material': 'Super Poly Fleece / Polyester Spandex',
      'Includes': 'Track Jacket and matching Joggers',
      'Min Order (MOQ)': '100 Sets'
    },
    imageFolder: '/Images/School Dress',
    images: [
      '/Images/School Dress/resized-Fleece-Track-Suit-1663420156451 (1).webp',
      '/Images/School Dress/resized-Fleece-Track-Lower-1663420830563.webp',
      '/Images/School Dress/resized-MDRN Kurta-1644046956492.webp'
    ],
    featured: false
  },

  // ================= SCHOOL BELTS =================
  {
    id: 'belts-school-belt',
    name: 'Custom Logo School Belts',
    category: CATEGORIES.SCHOOL_BELTS,
    description: 'Highly durable elastic belts with custom metal buckles. Buckles can be engraved or printed with the school crest or emblem.',
    specifications: {
      'Material': 'Heavy-duty Elasticated Nylon Strap',
      'Buckle': 'Zinc Alloy Metal Buckle / Chrome or Gold finish',
      'Width': '1.25 Inches / 1.5 Inches',
      'Locking': 'Adjustable sliding clip / Premium automatic clamp',
      'Min Order (MOQ)': '250 Units'
    },
    imageFolder: '/Images/School Dress',
    images: [
      '/Images/School Dress/resized-AIS_Unisex_Belt-1646807527419.webp',
      '/Images/School Dress/resized-dps rkp belt-1646991755141.webp',
      '/Images/School Dress/resized-bbps 8-1646991230385.webp',
      '/Images/School Dress/resized-bbps 15-1643112536124.webp'
    ],
    featured: true
  },

  // ================= SCHOOL SOCKS =================
  {
    id: 'socks-school-socks',
    name: 'Ribbed Cotton School Socks',
    category: CATEGORIES.SCHOOL_SOCKS,
    description: 'Soft, breathable combed cotton socks with elastic support. Designed to withstand daily running, washing, and long wear times without sagging.',
    specifications: {
      'Material': '80% Combed Cotton / 15% Nylon / 5% Elastane',
      'Design': 'Ribbed top, heel & toe reinforcement, flat toe seam',
      'Sizes': 'Small (Kids) to Extra Large (Senior)',
      'Min Order (MOQ)': '500 Pairs',
      'Style': 'Ankle Length, Crew Length, Knee-High options with house stripes'
    },
    imageFolder: '/Images/Socks',
    images: [
      '/Images/Socks/SOCKS-01_320x352.jpg',
      '/Images/Socks/SOCKS-02_0e58f27d-0740-4813-8e8b-8ee71dccd143_320x352.jpg',
      '/Images/Socks/SOCKS-03_320x352.jpg',
      '/Images/Socks/SOCKS-04_320x352.jpg',
      '/Images/Socks/SOCKS-05_320x384.webp',
      '/Images/Socks/SOCK-06_320x352.jpg',
      '/Images/Socks/SOCKS-07_320x352.jpg',
      '/Images/Socks/SOCKS-08_320x416.jpg',
      '/Images/Socks/SOCKS-09_320x352.jpg',
      '/Images/Socks/Sock_Collection.webp'
    ],
    featured: true
  },

  // ================= POCKET SQUARES =================
  {
    id: 'pocketsquares-premium',
    name: 'Premium Silk Pocket Square',
    category: CATEGORIES.POCKET_SQUARES,
    description: 'Exquisite, hand-rolled edges pocket squares. The perfect accent for institutional uniforms, debate clubs, blazers, and corporate dress uniforms.',
    specifications: {
      'Material': '100% Pure Mulberry Silk / Woven Microfiber',
      'Size': '12" x 12" (Standard) / 10" x 10" (Slim)',
      'Edge': 'Hand-rolled edges / Clean machine hemmed',
      'Patterns': 'Solid, Paisley, Dots, Crest printed, Border designs',
      'Min Order (MOQ)': '100 Units'
    },
    imageFolder: '/Images/Pocket Squares',
    images: [
      '/Images/Pocket Squares/PSQ-135_7e5b64e2-ae86-4b99-bab7-2a09535fd674_320x320.jpg',
      '/Images/Pocket Squares/PSQ-139_320x320.jpg',
      '/Images/Pocket Squares/PSQ-142_320x320.jpg',
      '/Images/Pocket Squares/PSQ-143_320x320.jpg',
      '/Images/Pocket Squares/PSQ-144_320x320.jpg',
      '/Images/Pocket Squares/PSQ-149_320x320.jpg',
      '/Images/Pocket Squares/PSQ-155_320x320.jpg',
      '/Images/Pocket Squares/PSQ-210Gold_320x480.jpg',
      '/Images/Pocket Squares/PSQ-231Champagne_320x480.jpg',
      '/Images/Pocket Squares/DPSQ-9Final_320x416.webp'
    ],
    featured: true
  }
];

export const getProductsByCategory = (category) => {
  return products.filter(p => p.category === category);
};

export const getFeaturedProducts = () => {
  return products.filter(p => p.featured);
};
