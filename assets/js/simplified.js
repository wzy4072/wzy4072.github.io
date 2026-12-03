// ===================================静态数据==================================
const computerInfo =
  "Intel Core i5 4th Gen processor, 8GB RAM and 256GB SSD(Computer configuration is optional);Bluetooth and Wi-Fi support;Integrated power system;Adjustable camera mount;";
const printersData = [
  {
    showImg: true,
    id: "5acc_printer_rx1hs",
    nameCn: "DNP RX1HS",
    introduction: "",
    weight: 19,
    priceUsd: 779,
  },
  {
    showImg: false,
    id: "5acc_printer_rx1hspaper",
    nameCn: "DNP RX1HS Photo Paper",
    introduction:
      "1、一箱2卷，共1400张6寸；单卷相纸容量700张；2、可以打印4*6寸照片（可裁切为2张6*2寸照片）;",
    weight: 10,
    priceUsd: 243,
  },
  {
    showImg: true,
    id: "5acc_printer_ds620",
    nameCn: "DNP DS620",
    introduction: "",
    weight: 16,
    priceUsd: 1135,
  },
  {
    showImg: false,
    id: "5acc_printer_ds620paper",
    nameCn: "DNP DS620 Photo Paper",
    introduction: "",
    weight: 10,
    priceUsd: 180,
  },
  {
    showImg: true,
    id: "5acc_printer_qw410",
    nameCn: "DNP QW410",
    introduction: "",
    weight: 20,
    priceUsd: 636,
  },
  {
    showImg: false,
    id: "5acc_printer_qw410paper",
    nameCn: "DNP QW410  Photo Paper",
    introduction: "",
    weight: 10,
    priceUsd: 95,
  },
  {
    showImg: true,
    id: "5acc_printer_p525l",
    nameCn: "HITI P525L",
    introduction: "",
    weight: 20,
    priceUsd: 613,
  },
  {
    showImg: false,
    id: "5acc_printer_p525lpaper",
    nameCn: "HITI P525L Photo Paper",
    introduction: "",
    weight: 10,
    priceUsd: 161,
  },
];
const camerasData = [
  {
    showImg: true,
    id: "acc_cam_canon_r100",
    nameCn: "Canon EOS R100 Mirrorless Camera Kit (with lens)",
    introduction: "",
    weight: 1,
    priceUsd: 490,
  },
  {
    showImg: true,
    id: "acc_cam_canon_r50",
    nameCn: "Canon EOS R50 Mirrorless Camera Kit (with lens)",
    introduction: "",
    weight: 1,
    priceUsd: 780,
  },
];
const lightStandData = [
  {
    showImg: true,
    id: "4stand_01",
    nameCn: "Straight Stand 15cm",
    introduction: "",
    weight: 0,
    priceUsd: 2,
  },
  {
    showImg: true,
    id: "4stand_04",
    nameCn: "Tripod Stand",
    introduction: "",
    weight: 0.5,
    priceUsd: 50,
  },
];
const customParts_wooden = [
  {
    showImg: true,
    id: "7audio_marshall",
    nameCn: "Marshall Bluetooth Speaker",
    introduction: "",
    weight: 0,
    priceUsd: 120,
  },
  {
    showImg: true,
    id: "7audio_pullRod",
    nameCn: "Retractable Trolley Handle",
    introduction: "",
    weight: 0,
    priceUsd: 60,
  },
  {
    showImg: false,
    id: "7audio_Color",
    nameCn: "Custom Color",
    introduction: "",
    weight: 0,
    priceUsd: 80,
  },
  {
    showImg: true,
    id: "7audio_handle",
    nameCn: "Carry Handle",
    introduction: "",
    weight: 0,
    priceUsd: 20,
  },
  {
    showImg: false,
    id: "7audio_motherBoard",
    nameCn: "motherBoard Update i5-6th-8G",
    introduction: "",
    weight: 0,
    priceUsd: 45,
  },
  {
    showImg: false,
    id: "7audio_motherBoard2",
    nameCn: "motherBoard Update i5-8th-16G",
    introduction: "",
    weight: 0,
    priceUsd: 168,
  },
  {
    showImg: false,
    id: "7audio_motherBoard3",
    nameCn: "motherBoard Update i5-12th-16G",
    introduction: "",
    weight: 0,
    priceUsd: 283,
  },
  {
    showImg: true,
    id: "7audio_sftLightUmbrella",
    nameCn: "Softbox Umbrella",
    introduction: "",
    weight: 0,
    priceUsd: 10,
  },
  {
    showImg: false,
    id: "7audio_panelLock",
    nameCn: "Panel Lock",
    introduction: "",
    weight: 0,
    priceUsd: 5,
  },
  {
    showImg: true,
    id: "7audio_roundpall",
    nameCn: "Rounded Panel Corners",
    introduction: "",
    weight: 0,
    priceUsd: 50,
  },
  {
    showImg: true,
    id: "7audio_roundpal2",
    nameCn: "Colorful Fan",
    introduction: "",
    weight: 0,
    priceUsd: 20,
  },
  {
    showImg: true,
    id: "7audio_roundpal3",
    nameCn: "FlightCase",
    introduction: "for metal printer stand",
    weight: 13,
    priceUsd: 53,
  },
  {
    showImg: true,
    id: "7audio_roundpal4",
    nameCn: "Booth Base Add wheels",
    introduction: "Add wheels to the metal photo booth elliptical base",
    weight: 13,
    priceUsd: 50,
  },
];
// ===================================静态数据==================================

const SHIPPING_DATA = {
  version: "2026.10-flat-en",
  currency: "RMB",
  formula:
    "Total freight = chargeable weight (kg) * unit price (RMB/kg) + fixed fee per shipment (RMB)",
  notes:
    "Sea freight / truck / rail only. Flat by country; when the same mode appears in multiple cities, the lowest unit price and shortest transit time are kept. Air freight and CBM-based pricing removed.",
  data: [
    //  USA France UK Germany Canada Australia Netherlands Malaysia Poland
    {
      country: "United States",
      countryCn: "USA",
      schemes: [
        {
          mode: "Sea",
          schemeName: "",
          transitTime: "35 days",
          unitPricePerKg: 15.0,
          fixedFeePerShipment: 180,
        },
        {
          mode: "Sea",
          schemeName: "",
          transitTime: "25-30 days",
          unitPricePerKg: 22.0,
          fixedFeePerShipment: 0,
        },
        {
          mode: "Sea",
          schemeName: "",
          transitTime: "15-20 days",
          unitPricePerKg: 24.0,
          fixedFeePerShipment: 0,
        },
      ],
    },
    {
      country: "France",
      countryCn: "France",
      schemes: [
        {
          mode: "Sea",
          schemeName: "France Standard Sea Freight DDP",
          transitTime: "50-60 days",
          unitPricePerKg: 15.5,
          fixedFeePerShipment: 200,
        },
        {
          mode: "Rail",
          schemeName: "China-Europe Railway Express DDP",
          transitTime: "30-35 days",
          unitPricePerKg: 17.0,
          fixedFeePerShipment: 150,
        },
        {
          mode: "Truck",
          schemeName: "China-Europe Truck (DDP)",
          transitTime: "25-30 days",
          unitPricePerKg: 27.0,
          fixedFeePerShipment: 100,
        },
      ],
    },
    {
      country: "United Kingdom",
      countryCn: "UK",
      schemes: [
        {
          mode: "Sea",
          schemeName: "",
          transitTime: "50-60 days",
          unitPricePerKg: 12.5,
          fixedFeePerShipment: 150,
        },
        {
          mode: "Truck",
          schemeName: "",
          transitTime: "30-35 days",
          unitPricePerKg: 19,
          fixedFeePerShipment: 100,
        },
        {
          mode: "Air",
          schemeName: "",
          transitTime: "12-15days",
          unitPricePerKg: 51.0,
          fixedFeePerShipment: 150,
        },
      ],
    },
    {
      country: "Germany",
      countryCn: "Germany",
      schemes: [
        {
          mode: "Truck",
          schemeName: "China-Europe Truck DDP",
          transitTime: "28-32 days",
          unitPricePerKg: 26.0,
          fixedFeePerShipment: 100,
        },
        {
          mode: "Rail",
          schemeName: "China-Europe Railway Express DDP",
          transitTime: "30-35 days",
          unitPricePerKg: 16.5,
          fixedFeePerShipment: 150,
        },
        {
          mode: "Sea",
          schemeName: "Standard Sea Freight DDP",
          transitTime: "45-50 days",
          unitPricePerKg: 13.5,
          fixedFeePerShipment: 100,
        },
      ],
    },
    {
      country: "Canada",
      countryCn: "Canada",
      schemes: [
        {
          mode: "Sea",
          schemeName: "Canada Express Sea Freight DDP",
          transitTime: "28-35 days",
          unitPricePerKg: 21.0,
          fixedFeePerShipment: 0,
        },
        {
          mode: "Sea",
          schemeName: "Canada Slow Boat Direct DDP",
          transitTime: "33-38 days",
          unitPricePerKg: 19.5,
          fixedFeePerShipment: 0,
        },
      ],
    },

    {
      country: "Australia", //   // 二次核对
      countryCn: "Australia",
      schemes: [
        {
          mode: "Sea",
          schemeName: " ",
          transitTime: "35 days",
          unitPricePerKg: 15.0,
          fixedFeePerShipment: 0,
        },
        {
          mode: "Air",
          schemeName: " ",
          transitTime: "10days",
          unitPricePerKg: 53.0,
          fixedFeePerShipment: 0,
        },
      ],
    },
    {
      country: "Netherlands", // 二次确认
      countryCn: "Netherlands",
      schemes: [
        {
          mode: "Sea",
          schemeName: "Netherlands Sea Freight DDP Option 1",
          transitTime: "50-55 days",
          unitPricePerKg: 16,
          fixedFeePerShipment: 150,
        },
        {
          mode: "Truck",
          schemeName: "Rail/Truck Pickup",
          transitTime: "30-35 days",
          unitPricePerKg: 14.0,
          fixedFeePerShipment: 0,
        },
      ],
    },
    {
      country: "Netherlands",
      countryCn: "Netherlands",
      schemes: [
        {
          mode: "Sea",
          schemeName: "Netherlands Sea Freight DDP Option 1",
          transitTime: "50-55 days",
          unitPricePerKg: 14.5,
          fixedFeePerShipment: 150,
        },
        {
          mode: "Truck",
          schemeName: "Rail/Truck Pickup",
          transitTime: "30-35 days",
          unitPricePerKg: 14.0,
          fixedFeePerShipment: 0,
        },
      ],
    },
    {
      country: "Malaysia",
      countryCn: "Malaysia",
      schemes: [
        {
          mode: "Sea",
          schemeName: "West Malaysia Door-to-Door Sea Freight (Tax Included)",
          transitTime: "15-20 days",
          unitPricePerKg: 11.0,
          fixedFeePerShipment: 0,
        },
      ],
    },
    {
      country: "Poland", // 二次确认
      countryCn: "Poland",
      schemes: [
        {
          mode: "Sea",
          schemeName: " ",
          transitTime: "55-60 days",
          unitPricePerKg: 15.0,
          fixedFeePerShipment: 100,
        },
      ],
    },
    {
      country: "Italia", // 意大利 二次确认
      countryCn: "Italia",
      schemes: [
        {
          mode: "Sea",
          schemeName: " ",
          transitTime: "55-60 days",
          unitPricePerKg: 16.0,
          fixedFeePerShipment: 150,
        },

        {
          mode: "air",
          schemeName: " ",
          transitTime: "35 days",
          unitPricePerKg: 38.0,
          fixedFeePerShipment: 100,
        },
        {
          mode: "air",
          schemeName: " ",
          transitTime: "18 days",
          unitPricePerKg: 68.0,
          fixedFeePerShipment: 100,
        },
      ],
    },
  ],
};

const PRODUCT_DATA_METAL = {
  currency: "USD",
  dataVersion: "2026.10",
  baseBoothModels: [
    {
      showImg: true,
      id: "1metal_booth_opt1",
      nameCn: "Oval PC 14 Inch Touch Screen",
      nameEn: "",
      introduction:
        "14/13.3 Inch touchscreen with built-in PC;" +
        computerInfo +
        "Built-in speaker and cooling fan;With Flight Case",
      weight: 42,
      priceUsd: 680,
    },
    {
      showImg: true,
      id: "1metal_booth_opt2",
      nameCn: "Square PC 15.6 Touch",
      nameEn: "",
      introduction: "",
      weight: 42,
      priceUsd: 750,
    },
    {
      showImg: true,
      id: "1metal_booth_opt3",
      nameCn: "Height Adjustable Printer Tray",
      nameEn: "",
      introduction: "",
      weight: 42,
      priceUsd: 390,
    },
    {
      showImg: true,
      id: "1metal_booth_opt4",
      nameCn: "Glass Faceplate",
      nameEn: "",
      introduction: "",
      weight: 29,
      priceUsd: 1200,
    },
    {
      showImg: true,
      id: "1metal_booth_opt5",
      nameCn: "Height Adjustable Replaceable iPad Panel",
      nameEn: "",
      introduction: "Metal casing, available in black or white; ring-shaped LED light strip with adjustable color, brightness, and running light effects; rear door with lock; L-shaped camera bracket; iPad holder panel (suitable for 10.9/11/12.9/13 inches, can be customized according to model); height-adjustable square column; oval base platform; power cord suitable for your country; packed in a flight case for transportation.",
      weight: 42,
      priceUsd: 380,
    },
    {
      showImg: true,
      id: "1metal_booth_opt6",
      nameCn: "Self Moving",
      nameEn: "",
      introduction: "",
      weight: 29,
      priceUsd: 1200,
    },
    {
      showImg: true,
      id: "1metal_booth_opt7",
      nameCn: "Oval-iPad",
      nameEn: "",
      introduction:
        "Camera mount; adjustable LED ring fill light;  lighting remote control;customized front panel tailored to your iPad model;Equipped with a power cord suitable for the local region. includes flight case With wheels",
      weight: 42,
      priceUsd: 400,
    },
    {
      showImg: true,
      id: "1metal_booth_opt8",
      nameCn: "Square Head Oval Stand",
      nameEn: "",
      introduction: "",
      weight: 42,
      priceUsd: 410,
    },
    {
      showImg: true,
      id: "1metal_booth_opt9",
      nameCn: "Round Infinity Mirror",
      nameEn: "",
      introduction: "",
      weight: 42,
      priceUsd: 580,
    },
    {
      showImg: true,
      id: "1metal_booth_opt10",
      nameCn: "Slim Oval iPad Head",
      nameEn: "",
      introduction: "With Flight Case",
      weight: 42,
      priceUsd: 400,
    },
    {
      showImg: true,
      id: "1metal_booth_opt11",
      nameCn: "Slim Triangular iPad Head",
      nameEn: "",
      introduction: "",
      weight: 42,
      priceUsd: 380,
    },
  ],
  accessoriesAndModules: {
    printerStands: [
      {
        showImg: true,
        id: "2metal_stand_11",
        nameCn: "For DNP DS620-carton",
        introduction: "carton packing",
        weight: 10.5 + 3.5,
        priceUsd: 140,
      },
      {
        showImg: true,
        id: "2metal_stand_12",
        nameCn: "For DNP DS620  With Drawer",
        introduction: "carton packing",
        weight: 19,
        priceUsd: 170,
      },
      {
        showImg: true,
        id: "2metal_stand_13",
        nameCn: "For DPN RX1HS / HITI P525L ",
        introduction: "carton packing",
        weight: 15,
        priceUsd: 140,
      },
      {
        showImg: true,
        id: "2metal_stand_14",
        nameCn: "For DPN RX1HS / HITI P525L With Drawer",
        introduction: "carton packing",
        weight: 19,
        priceUsd: 170,
      },
      {
        showImg: true,
        id: "2metal_stand_15",
        nameCn: "For QW410, D70 and Other Printers",
        introduction: "carton packing",
        weight: 19,
        priceUsd: 200,
      },
      {
        showImg: true,
        id: "2metal_stand_16",
        nameCn: "Portable universal support frame",
        introduction: "carton packing",
        weight: 19,
        priceUsd: 99,
      },
    ],
    lighting: [
      {
        showImg: true,
        id: "3nice_GY180",
        nameCn: "NiceFoto GY180+Softbox Umbrella+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 80,
      },
      {
        showImg: true,
        id: "3godox_ms200v",
        nameCn: "GODOX MS200V+Beauty Dish Reflector+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 120,
      },
      {
        showImg: true,
        id: "3godox_ms300v",
        nameCn: "GODOX MS300V+Beauty Dish Reflector+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 160,
      },
    ],
    lightStand: lightStandData,
    printers: printersData,
    camerasAndPower: camerasData,
    audio: customParts_wooden,
  },
  // "recommendedTurnkeyPackages": [
  //   { "packageId": "pkg_starter_diy", "packageNameCn": "入门创业包 (自带相机与打印机)", "packagePriceUsd": 1320, "discountUsd": 50 },
  //   { "packageId": "pkg_standard_pro", "packageNameCn": "标准专业包 (含佳能单反全套)", "packagePriceUsd": 1890, "discountUsd": 70 },
  //   { "packageId": "pkg_turnkey_complete", "packageNameCn": "一站式全套商用豪华包 (到手即用)", "packagePriceUsd": 2480, "discountUsd": 100 }
  // ]
};

const PRODUCT_DATA = {
  currency: "USD",
  dataVersion: "2026.10",
  baseBoothModels: [
    {
      showImg: true,
      id: "1wood_booth_opt1",
      nameCn: "Dual Sided PC + iPad",
      nameEn: "",
      introduction:
        "18.5 inch touchscreen with built-in PC;Front iPad slot panel;" +
        computerInfo +
        "Built-in speaker and cooling fan;With Flight Case",
      weight: 29,
      priceUsd: 820,
    },
    {
      showImg: true,
      id: "1wood_booth_opt2",
      nameCn: "Dual Sided Dual Touchscreen",
      nameEn: "",
      introduction:
        "Dual touchscreen design: 18.5 inch + 14/13.3 inch ;" +
        computerInfo +
        "Built-in speaker and cooling fan;With Flight Case",
      weight: 29,
      priceUsd: 1013,
    },
    {
      showImg: true,
      id: "1wood_booth_opt3",
      nameCn: "Single Sided iPad + DSLR",
      nameEn: "",
      introduction:
        "lightweight design;Integrated power system;Adjustable camera mount;With Flight Case;",
      weight: 29,
      priceUsd: 450,
    },
    {
      showImg: true,
      id: "1wood_booth_opt4",
      nameCn: '15.6" Touchscreen with Printer Support',
      nameEn: "",
      introduction:
        '15.6" horizontal touchscreen with built-in PC;' +
        computerInfo +
        "Built-in speaker and cooling fan;Printer-compatible design with pull-out photo drawer; LED fill light; Compatible with printer;With Flight Case",
      weight: 29,
      priceUsd: 1200,
    },
    {
      showImg: true,
      id: "1wood_booth_opt5",
      nameCn: 'Single Sided 14" Touchscreen',
      nameEn: "",
      introduction:
        "14 inch touchscreen with built-in PC;Front iPad slot panel;" +
        computerInfo +
        "Built-in speaker and cooling fan;With Flight Case",
      weight: 29,
      priceUsd: 820,
    },
    {
      showImg: true,
      id: "1wood_booth_opt6",
      nameCn: "Single Sided iPad Shell",
      nameEn: "",
      introduction:
        "lightweight design;Integrated power system;No need for a camera and flash;With Flight Case;",
      weight: 29,
      priceUsd: 495,
    },
    {
      showImg: true,
      id: "1wood_booth_opt7",
      nameCn: 'Single Sided 15.6" Touchscreen',
      nameEn: "",
      introduction:
        '15.6" horizontal touchscreen with built-in PC;' +
        computerInfo +
        "Built-in speaker and cooling fan;With Flight Case",
      weight: 29,
      priceUsd: 850,
    },
  ],

  accessoriesAndModules: {
    printerStands: [
      {
        showImg: true,
        id: "2acc_stand_11",
        nameCn: "For DPN RX1HS / HITI P525L Printer",
        introduction: "With Flight Case;",
        weight: 27,
        priceUsd: 250,
      },
      {
        showImg: true,
        id: "2acc_stand_12",
        nameCn: "For DNP DS620 Printer",
        introduction: "With Flight Case;",
        weight: 27,
        priceUsd: 250,
      },
      {
        showImg: true,
        id: "2acc_stand_15",
        nameCn: "Detachable style, packed in cardboard boxes",
        introduction: "With Flight Case;",
        weight: 18,
        priceUsd: 210,
      },
      {
        showImg: false,
        id: "2acc_stand_14",
        nameCn: "Customizable to Fit QW410, D70 and Other Printers",
        introduction: "With Flight Case;",
        weight: 27,
        priceUsd: 280,
      },
    ],
    lighting: [
      {
        showImg: true,
        id: "3nice_GY180",
        nameCn: "NiceFoto GY180+Softbox Umbrella+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 80,
      },
      {
        showImg: true,
        id: "3godox_ms200v",
        nameCn: "GODOX MS200V+Beauty Dish Reflector+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 120,
      },
      {
        showImg: true,
        id: "3godox_ms300v",
        nameCn: "GODOX MS300V+Beauty Dish Reflector+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 160,
      },
      {
        showImg: true,
        id: "3godox_ms3002v",
        nameCn: "GODOX SK300IIV+Beauty Dish Reflector+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 160,
      },
      {
        showImg: true,
        id: "3godox_ms4002v",
        nameCn: "GODOX SK400IIV+Beauty Dish Reflector+Flash Trigger",
        introduction: "",
        weight: 2,
        priceUsd: 180,
      },
    ],
    lightStand: lightStandData,
    printers: printersData,
    camerasAndPower: camerasData,
    audio: customParts_wooden,
  },
  // "recommendedTurnkeyPackages": [
  //   { "packageId": "pkg_starter_diy", "packageNameCn": "入门创业包 (自带相机与打印机)", "packagePriceUsd": 1320, "discountUsd": 50 },
  //   { "packageId": "pkg_standard_pro", "packageNameCn": "标准专业包 (含佳能单反全套)", "packagePriceUsd": 1890, "discountUsd": 70 },
  //   { "packageId": "pkg_turnkey_complete", "packageNameCn": "一站式全套商用豪华包 (到手即用)", "packagePriceUsd": 2480, "discountUsd": 100 }
  // ]
};

const RMB_TO_USD = 0.149; // TODO: 按实际汇率调整
