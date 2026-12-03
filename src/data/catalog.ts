export type SeasonType = 'summer' | 'winter' | 'all-season';
export type WheelFinish = 'matte-black' | 'satin-bronze' | 'machined-black' | 'platinum';

export interface TireProduct {
  id: string;
  type: 'tire';
  brand: string;
  model: string;
  width: number;
  profile: number;
  diameter: number;
  sizeLabel: string;
  loadSpeedIndex: string;
  season: SeasonType;
  studded: boolean;
  runFlat: boolean;
  euLabel: {
    fuel: 'A' | 'B' | 'C';
    wet: 'A' | 'B';
    noiseDb: number;
  };
  price: number;
  fittingPerTire: number;
  stock: number;
  rating: number;
  popularity: number;
  country: string;
  year: number;
  image: string;
  highlight?: string;
  isNew?: boolean;
}

export interface WheelProduct {
  id: string;
  type: 'wheel';
  brand: string;
  model: string;
  widthJ: number;
  diameter: number;
  pcd: string;
  et: number;
  dia: number;
  sizeLabel: string;
  finishName: string;
  finishType: WheelFinish;
  forged: boolean;
  weightKg: number;
  price: number;
  fittingPerWheel: number;
  stock: number;
  rating: number;
  popularity: number;
  image: string;
  visualizerId: string;
  isNew?: boolean;
}

export type CatalogProduct = TireProduct | WheelProduct;

export const IMG_HERO_WHEEL = '/src/assets/images/hero_wheel_studio_1796057901638.jpg';
export const IMG_TIRE_SUMMER = '/src/assets/images/tire_summer_sport_1796057902839.jpg';
export const IMG_TIRE_WINTER = '/src/assets/images/tire_winter_alpine_1796057903746.jpg';
export const IMG_TIRE_ALLSEASON = '/src/assets/images/tire_allseason_touring_1796057904106.jpg';
export const IMG_WHEEL_BRONZE = '/src/assets/images/wheel_forged_monoblock_1796057903206.jpg';
export const IMG_WHEEL_MESH = '/src/assets/images/wheel_split_mesh_1796057905828.jpg';

export const TIRES: TireProduct[] = [
  {
    id: 'tire-michelin-ps5',
    type: 'tire',
    brand: 'Michelin',
    model: 'Pilot Sport 5',
    width: 245,
    profile: 40,
    diameter: 18,
    sizeLabel: '245/40 R18',
    loadSpeedIndex: '97Y XL',
    season: 'summer',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'C', wet: 'A', noiseDb: 72 },
    price: 7531,
    fittingPerTire: 350,
    stock: 16,
    rating: 4.9,
    popularity: 99,
    country: 'Іспанія',
    year: 2026,
    image: IMG_TIRE_SUMMER,
    highlight: 'Топ-вибір для спорт-седанів',
    isNew: true,
  },
  {
    id: 'tire-michelin-pa5',
    type: 'tire',
    brand: 'Michelin',
    model: 'Pilot Alpin 5 SUV',
    width: 255,
    profile: 45,
    diameter: 20,
    sizeLabel: '255/45 R20',
    loadSpeedIndex: '105W XL',
    season: 'winter',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'C', wet: 'B', noiseDb: 70 },
    price: 15023,
    fittingPerTire: 400,
    stock: 12,
    rating: 4.9,
    popularity: 97,
    country: 'Німеччина',
    year: 2025,
    image: IMG_TIRE_WINTER,
    highlight: 'Омологація Porsche N0',
  },
  {
    id: 'tire-continental-sc7',
    type: 'tire',
    brand: 'Continental',
    model: 'SportContact 7',
    width: 265,
    profile: 35,
    diameter: 21,
    sizeLabel: '265/35 R21',
    loadSpeedIndex: '101Y XL',
    season: 'summer',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'C', wet: 'A', noiseDb: 72 },
    price: 15739,
    fittingPerTire: 450,
    stock: 8,
    rating: 5.0,
    popularity: 96,
    country: 'Німеччина',
    year: 2025,
    image: IMG_TIRE_SUMMER,
    highlight: 'Рекордне гальмування на мокрому',
    isNew: true,
  },
  {
    id: 'tire-continental-ts870p',
    type: 'tire',
    brand: 'Continental',
    model: 'WinterContact TS 870 P',
    width: 235,
    profile: 55,
    diameter: 19,
    sizeLabel: '235/55 R19',
    loadSpeedIndex: '105H XL',
    season: 'winter',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'B', wet: 'B', noiseDb: 71 },
    price: 11169,
    fittingPerTire: 380,
    stock: 20,
    rating: 4.9,
    popularity: 95,
    country: 'Чехія',
    year: 2025,
    image: IMG_TIRE_WINTER,
  },
  {
    id: 'tire-pirelli-pzero',
    type: 'tire',
    brand: 'Pirelli',
    model: 'P Zero (PZ4)',
    width: 275,
    profile: 40,
    diameter: 20,
    sizeLabel: '275/40 R20',
    loadSpeedIndex: '106Y XL',
    season: 'summer',
    studded: false,
    runFlat: true,
    euLabel: { fuel: 'B', wet: 'A', noiseDb: 70 },
    price: 13940,
    fittingPerTire: 420,
    stock: 8,
    rating: 4.8,
    popularity: 93,
    country: 'Італія',
    year: 2025,
    image: IMG_TIRE_SUMMER,
    highlight: 'RunFlat · Омологація BMW',
  },
  {
    id: 'tire-pirelli-sottozero3',
    type: 'tire',
    brand: 'Pirelli',
    model: 'Winter Sottozero 3',
    width: 245,
    profile: 45,
    diameter: 19,
    sizeLabel: '245/45 R19',
    loadSpeedIndex: '102V XL',
    season: 'winter',
    studded: false,
    runFlat: true,
    euLabel: { fuel: 'C', wet: 'B', noiseDb: 72 },
    price: 14212,
    fittingPerTire: 380,
    stock: 12,
    rating: 4.8,
    popularity: 91,
    country: 'Італія',
    year: 2024,
    image: IMG_TIRE_WINTER,
  },
  {
    id: 'tire-nokian-hakka10',
    type: 'tire',
    brand: 'Nokian',
    model: 'Hakkapeliitta 10 SUV',
    width: 225,
    profile: 50,
    diameter: 17,
    sizeLabel: '225/50 R17',
    loadSpeedIndex: '98T XL',
    season: 'winter',
    studded: true,
    runFlat: false,
    euLabel: { fuel: 'C', wet: 'B', noiseDb: 73 },
    price: 9308,
    fittingPerTire: 320,
    stock: 14,
    rating: 4.9,
    popularity: 92,
    country: 'Фінляндія',
    year: 2025,
    image: IMG_TIRE_WINTER,
    highlight: 'Подвійний шип · Арктичний склад',
    isNew: true,
  },
  {
    id: 'tire-nokian-hakkar5',
    type: 'tire',
    brand: 'Nokian',
    model: 'Hakkapeliitta R5 SUV',
    width: 255,
    profile: 55,
    diameter: 19,
    sizeLabel: '255/55 R19',
    loadSpeedIndex: '111R XL',
    season: 'winter',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'A', wet: 'B', noiseDb: 71 },
    price: 10850,
    fittingPerTire: 380,
    stock: 10,
    rating: 4.8,
    popularity: 89,
    country: 'Фінляндія',
    year: 2025,
    image: IMG_TIRE_WINTER,
  },
  {
    id: 'tire-bridgestone-potenza',
    type: 'tire',
    brand: 'Bridgestone',
    model: 'Potenza Sport',
    width: 245,
    profile: 35,
    diameter: 19,
    sizeLabel: '245/35 R19',
    loadSpeedIndex: '93Y XL',
    season: 'summer',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'C', wet: 'A', noiseDb: 71 },
    price: 10974,
    fittingPerTire: 380,
    stock: 8,
    rating: 4.8,
    popularity: 88,
    country: 'Польща',
    year: 2025,
    image: IMG_TIRE_SUMMER,
  },
  {
    id: 'tire-bridgestone-blizzak',
    type: 'tire',
    brand: 'Bridgestone',
    model: 'Blizzak LM005',
    width: 215,
    profile: 60,
    diameter: 16,
    sizeLabel: '215/60 R16',
    loadSpeedIndex: '99H XL',
    season: 'winter',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'C', wet: 'A', noiseDb: 71 },
    price: 5390,
    fittingPerTire: 280,
    stock: 24,
    rating: 4.9,
    popularity: 94,
    country: 'Угорщина',
    year: 2025,
    image: IMG_TIRE_WINTER,
    highlight: 'Клас A на мокрому асфальті',
  },
  {
    id: 'tire-goodyear-f1',
    type: 'tire',
    brand: 'Goodyear',
    model: 'Eagle F1 Asymmetric 6',
    width: 235,
    profile: 45,
    diameter: 18,
    sizeLabel: '235/45 R18',
    loadSpeedIndex: '98Y XL',
    season: 'summer',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'A', wet: 'A', noiseDb: 69 },
    price: 7432,
    fittingPerTire: 350,
    stock: 16,
    rating: 4.9,
    popularity: 90,
    country: 'Німеччина',
    year: 2025,
    image: IMG_TIRE_SUMMER,
    highlight: 'Тихий хід · Клас EV Ready',
  },
  {
    id: 'tire-goodyear-ugp3',
    type: 'tire',
    brand: 'Goodyear',
    model: 'UltraGrip Performance 3',
    width: 225,
    profile: 45,
    diameter: 17,
    sizeLabel: '225/45 R17',
    loadSpeedIndex: '94V XL',
    season: 'winter',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'B', wet: 'B', noiseDb: 70 },
    price: 7719,
    fittingPerTire: 320,
    stock: 20,
    rating: 4.8,
    popularity: 91,
    country: 'Словенія',
    year: 2025,
    image: IMG_TIRE_WINTER,
    isNew: true,
  },
  {
    id: 'tire-michelin-cc2',
    type: 'tire',
    brand: 'Michelin',
    model: 'CrossClimate 2 SUV',
    width: 225,
    profile: 55,
    diameter: 18,
    sizeLabel: '225/55 R18',
    loadSpeedIndex: '102V XL',
    season: 'all-season',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'B', wet: 'B', noiseDb: 71 },
    price: 8640,
    fittingPerTire: 350,
    stock: 12,
    rating: 4.8,
    popularity: 87,
    country: 'Іспанія',
    year: 2025,
    image: IMG_TIRE_ALLSEASON,
    highlight: 'Сертифікат 3PMSF для зими',
    isNew: true,
  },
  {
    id: 'tire-pirelli-scorpion-as',
    type: 'tire',
    brand: 'Pirelli',
    model: 'Scorpion All Season SF2',
    width: 265,
    profile: 50,
    diameter: 20,
    sizeLabel: '265/50 R20',
    loadSpeedIndex: '111V XL',
    season: 'all-season',
    studded: false,
    runFlat: false,
    euLabel: { fuel: 'B', wet: 'B', noiseDb: 70 },
    price: 12755,
    fittingPerTire: 400,
    stock: 8,
    rating: 4.7,
    popularity: 84,
    country: 'Румунія',
    year: 2024,
    image: IMG_TIRE_ALLSEASON,
  },
];

export const WHEELS: WheelProduct[] = [
  {
    id: 'wheel-vossen-hf5',
    type: 'wheel',
    brand: 'Vossen',
    model: 'HF-5 Hybrid Forged',
    widthJ: 9.5,
    diameter: 20,
    pcd: '5x112',
    et: 35,
    dia: 66.6,
    sizeLabel: '9.5J × 20 · ET35 · 5×112',
    finishName: 'Satin Bronze',
    finishType: 'satin-bronze',
    forged: true,
    weightKg: 10.4,
    price: 34200,
    fittingPerWheel: 450,
    stock: 8,
    rating: 5.0,
    popularity: 98,
    image: IMG_WHEEL_BRONZE,
    visualizerId: 'vossen-hf5',
    isNew: true,
  },
  {
    id: 'wheel-vossen-hf2',
    type: 'wheel',
    brand: 'Vossen',
    model: 'HF-2 Mesh',
    widthJ: 10.0,
    diameter: 21,
    pcd: '5x120',
    et: 38,
    dia: 72.6,
    sizeLabel: '10.0J × 21 · ET38 · 5×120',
    finishName: 'Matte Gunmetal',
    finishType: 'matte-black',
    forged: true,
    weightKg: 11.2,
    price: 38900,
    fittingPerWheel: 500,
    stock: 4,
    rating: 4.9,
    popularity: 95,
    image: IMG_HERO_WHEEL,
    visualizerId: 'bbs-cir',
  },
  {
    id: 'wheel-bbs-cir',
    type: 'wheel',
    brand: 'BBS',
    model: 'CI-R Nurburgring Edition',
    widthJ: 8.5,
    diameter: 19,
    pcd: '5x112',
    et: 40,
    dia: 66.6,
    sizeLabel: '8.5J × 19 · ET40 · 5×112',
    finishName: 'Diamond Cut Black',
    finishType: 'machined-black',
    forged: false,
    weightKg: 10.1,
    price: 25400,
    fittingPerWheel: 420,
    stock: 8,
    rating: 4.9,
    popularity: 96,
    image: IMG_WHEEL_MESH,
    visualizerId: 'bbs-cir',
    isNew: true,
  },
  {
    id: 'wheel-bbs-chr',
    type: 'wheel',
    brand: 'BBS',
    model: 'CH-R Motorsport',
    widthJ: 9.0,
    diameter: 20,
    pcd: '5x114.3',
    et: 35,
    dia: 73.1,
    sizeLabel: '9.0J × 20 · ET35 · 5×114.3',
    finishName: 'Satin Black',
    finishType: 'matte-black',
    forged: false,
    weightKg: 11.4,
    price: 28600,
    fittingPerWheel: 450,
    stock: 4,
    rating: 4.8,
    popularity: 91,
    image: IMG_HERO_WHEEL,
    visualizerId: 'oz-ultraleggera',
  },
  {
    id: 'wheel-oz-ultraleggera',
    type: 'wheel',
    brand: 'OZ Racing',
    model: 'Ultraleggera HLT',
    widthJ: 8.0,
    diameter: 18,
    pcd: '5x112',
    et: 45,
    dia: 57.1,
    sizeLabel: '8.0J × 18 · ET45 · 5×112',
    finishName: 'Matte Bronze',
    finishType: 'satin-bronze',
    forged: false,
    weightKg: 8.7,
    price: 18900,
    fittingPerWheel: 380,
    stock: 12,
    rating: 4.9,
    popularity: 93,
    image: IMG_WHEEL_BRONZE,
    visualizerId: 'oz-ultraleggera',
  },
  {
    id: 'wheel-hre-p101',
    type: 'wheel',
    brand: 'HRE',
    model: 'P101SC Monoblock Forged',
    widthJ: 10.5,
    diameter: 22,
    pcd: '5x130',
    et: 42,
    dia: 71.6,
    sizeLabel: '10.5J × 22 · ET42 · 5×130',
    finishName: 'Frozen Dark Bronze',
    finishType: 'satin-bronze',
    forged: true,
    weightKg: 9.6,
    price: 58400,
    fittingPerWheel: 550,
    stock: 4,
    rating: 5.0,
    popularity: 97,
    image: IMG_WHEEL_BRONZE,
    visualizerId: 'hre-p101',
    isNew: true,
  },
  {
    id: 'wheel-hre-ff11',
    type: 'wheel',
    brand: 'HRE',
    model: 'FF11 FlowForm',
    widthJ: 9.0,
    diameter: 19,
    pcd: '5x120',
    et: 32,
    dia: 72.6,
    sizeLabel: '9.0J × 19 · ET32 · 5×120',
    finishName: 'Machined Silver / Black',
    finishType: 'machined-black',
    forged: false,
    weightKg: 9.9,
    price: 24800,
    fittingPerWheel: 420,
    stock: 8,
    rating: 4.8,
    popularity: 89,
    image: IMG_WHEEL_MESH,
    visualizerId: 'hre-p101',
  },
  {
    id: 'wheel-forgiato-tec',
    type: 'wheel',
    brand: 'Forgiato',
    model: 'Tec 2.4 Monoblock',
    widthJ: 9.5,
    diameter: 20,
    pcd: '5x112',
    et: 30,
    dia: 66.6,
    sizeLabel: '9.5J × 20 · ET30 · 5×112',
    finishName: 'Gloss Black Diamond',
    finishType: 'machined-black',
    forged: true,
    weightKg: 10.2,
    price: 41500,
    fittingPerWheel: 480,
    stock: 4,
    rating: 4.9,
    popularity: 86,
    image: IMG_WHEEL_MESH,
    visualizerId: 'forgiato-aero',
  },
];

export interface CarModification {
  label: string;
  width: number;
  profile: number;
  diameter: number;
  pcd: string;
}

export interface CarModel {
  name: string;
  years: string[];
  modifications: CarModification[];
}

export interface CarBrand {
  name: string;
  models: CarModel[];
}

export const CAR_DATABASE: CarBrand[] = [
  {
    name: 'Porsche',
    models: [
      {
        name: 'Cayenne (E3)',
        years: ['2024', '2023', '2022', '2021', '2020'],
        modifications: [
          { label: '3.0 V6 / S (255/45 R20)', width: 255, profile: 45, diameter: 20, pcd: '5x130' },
          { label: 'Turbo GT (275/40 R20)', width: 275, profile: 40, diameter: 20, pcd: '5x130' },
        ],
      },
      {
        name: 'Macan',
        years: ['2024', '2023', '2022', '2021'],
        modifications: [
          { label: '2.0 / S (235/55 R19)', width: 235, profile: 55, diameter: 19, pcd: '5x112' },
          { label: 'GTS (265/35 R21)', width: 265, profile: 35, diameter: 21, pcd: '5x112' },
        ],
      },
    ],
  },
  {
    name: 'BMW',
    models: [
      {
        name: 'X5 (G05)',
        years: ['2025', '2024', '2023', '2022', '2021'],
        modifications: [
          { label: 'xDrive30d / 40i (275/40 R20)', width: 275, profile: 40, diameter: 20, pcd: '5x112' },
          { label: 'M50i / M60i (265/35 R21)', width: 265, profile: 35, diameter: 21, pcd: '5x112' },
        ],
      },
      {
        name: '5 Series (G30/G60)',
        years: ['2025', '2024', '2023', '2022', '2020'],
        modifications: [
          { label: '520d / 530i (245/45 R19)', width: 245, profile: 45, diameter: 19, pcd: '5x112' },
          { label: '540i M-Sport (245/40 R18)', width: 245, profile: 40, diameter: 18, pcd: '5x112' },
        ],
      },
    ],
  },
  {
    name: 'Audi',
    models: [
      {
        name: 'Q7 / Q8',
        years: ['2025', '2024', '2023', '2022', '2021'],
        modifications: [
          { label: '50 TDI / 55 TFSI (265/50 R20)', width: 265, profile: 50, diameter: 20, pcd: '5x112' },
          { label: 'SQ7 / SQ8 (265/35 R21)', width: 265, profile: 35, diameter: 21, pcd: '5x112' },
        ],
      },
      {
        name: 'A6 (C8)',
        years: ['2024', '2023', '2022', '2020'],
        modifications: [
          { label: '45 TFSI quattro (245/45 R19)', width: 245, profile: 45, diameter: 19, pcd: '5x112' },
          { label: '40 TDI (225/55 R18)', width: 225, profile: 55, diameter: 18, pcd: '5x112' },
        ],
      },
    ],
  },
  {
    name: 'Mercedes-Benz',
    models: [
      {
        name: 'GLE (V167)',
        years: ['2025', '2024', '2023', '2022'],
        modifications: [
          { label: 'GLE 350d / 450 (255/55 R19)', width: 255, profile: 55, diameter: 19, pcd: '5x112' },
          { label: 'GLE 53 AMG (275/40 R20)', width: 275, profile: 40, diameter: 20, pcd: '5x112' },
        ],
      },
      {
        name: 'E-Class (W213/W214)',
        years: ['2025', '2024', '2023', '2021'],
        modifications: [
          { label: 'E220d / E300 (245/40 R18)', width: 245, profile: 40, diameter: 18, pcd: '5x112' },
          { label: 'E450 AMG Line (245/35 R19)', width: 245, profile: 35, diameter: 19, pcd: '5x112' },
        ],
      },
    ],
  },
  {
    name: 'Volkswagen',
    models: [
      {
        name: 'Touareg (CR)',
        years: ['2024', '2023', '2022', '2020'],
        modifications: [
          { label: '3.0 V6 TDI (255/55 R19)', width: 255, profile: 55, diameter: 19, pcd: '5x112' },
          { label: 'R-Line (255/45 R20)', width: 255, profile: 45, diameter: 20, pcd: '5x112' },
        ],
      },
      {
        name: 'Tiguan / Passat',
        years: ['2024', '2023', '2022', '2021'],
        modifications: [
          { label: '2.0 TSI / TDI (235/55 R19)', width: 235, profile: 55, diameter: 19, pcd: '5x112' },
          { label: 'Comfortline (215/60 R16)', width: 215, profile: 60, diameter: 16, pcd: '5x112' },
        ],
      },
    ],
  },
];

export interface PlateLookupResult {
  plate: string;
  carName: string;
  year: number;
  engine: string;
  recommendedSize: {
    width: number;
    profile: number;
    diameter: number;
  };
  pcd: string;
}

const KNOWN_PLATES: Record<string, PlateLookupResult> = {
  'AA1234BB': {
    plate: 'AA 1234 BB',
    carName: 'BMW X5 xDrive40i (G05)',
    year: 2023,
    engine: '3.0 Бензин · M-Sport',
    recommendedSize: { width: 275, profile: 40, diameter: 20 },
    pcd: '5x112',
  },
  'KA7777OO': {
    plate: 'KA 7777 OO',
    carName: 'Porsche Cayenne S (E3)',
    year: 2024,
    engine: '4.0 V8 · PASM',
    recommendedSize: { width: 255, profile: 45, diameter: 20 },
    pcd: '5x130',
  },
  'BC0505AA': {
    plate: 'BC 0505 AA',
    carName: 'Audi A6 quattro (C8)',
    year: 2022,
    engine: '2.0 TDI · S-Line',
    recommendedSize: { width: 245, profile: 45, diameter: 19 },
    pcd: '5x112',
  },
  'AE9900KA': {
    plate: 'AE 9900 KA',
    carName: 'Volkswagen Tiguan R-Line',
    year: 2023,
    engine: '2.0 TSI · 4Motion',
    recommendedSize: { width: 235, profile: 55, diameter: 19 },
    pcd: '5x112',
  },
};

const FALLBACK_CARS: Omit<PlateLookupResult, 'plate'>[] = [
  {
    carName: 'Mercedes-Benz E 300 4MATIC',
    year: 2023,
    engine: '2.0 Гібрид · AMG Line',
    recommendedSize: { width: 245, profile: 40, diameter: 18 },
    pcd: '5x112',
  },
  {
    carName: 'Audi Q8 55 TFSI',
    year: 2022,
    engine: '3.0 V6 · quattro',
    recommendedSize: { width: 265, profile: 50, diameter: 20 },
    pcd: '5x112',
  },
  {
    carName: 'BMW 530i xDrive (G30)',
    year: 2021,
    engine: '2.0 Бензин · Luxury Line',
    recommendedSize: { width: 245, profile: 45, diameter: 19 },
    pcd: '5x112',
  },
  {
    carName: 'Volkswagen Passat B8',
    year: 2022,
    engine: '2.0 TDI · Elegance',
    recommendedSize: { width: 225, profile: 45, diameter: 17 },
    pcd: '5x112',
  },
];

export async function lookupByLicensePlate(rawPlate: string): Promise<PlateLookupResult> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  const normalized = rawPlate.toUpperCase().replace(/[^A-ZА-ЯІЇЄ0-9]/g, '');
  if (KNOWN_PLATES[normalized]) {
    return KNOWN_PLATES[normalized];
  }
  const charSum = normalized.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const template = FALLBACK_CARS[charSum % FALLBACK_CARS.length];
  const formatted =
    normalized.length >= 6
      ? `${normalized.slice(0, 2)} ${normalized.slice(2, 6)} ${normalized.slice(6, 8)}`.trim()
      : rawPlate.toUpperCase();
  return {
    plate: formatted,
    ...template,
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  priceFrom: number;
  unit: string;
  duration: string;
  description: string;
  features: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'fitting',
    title: 'Шиномонтаж',
    priceFrom: 1200,
    unit: 'за 4 колеса',
    duration: '30 хв',
    description:
      'Безконтактний монтаж низькопрофільних шин і шин RunFlat до R24 на італійських верстатах Corghi без ризику пошкодження лаку диска.',
    features: ['Моментне затягування динамометричним ключем', 'Чистка привалочної площини маточини', 'Заміна вентилів'],
  },
  {
    id: 'balancing',
    title: 'Лазерне балансування',
    priceFrom: 600,
    unit: 'за 4 колеса',
    duration: '20 хв',
    description:
      'Високоточне балансування з діагностикою геометрії та силової неоднорідності колеса на стенді Hunter Road Force Elite.',
    features: ['Чорні або сріблясті приховані грузики', 'Мінімізація вібрації на швидкості 140+ км/год', 'Звіт геометрії'],
  },
  {
    id: 'hotel',
    title: 'Шинний готель',
    priceFrom: 1800,
    unit: 'за сезон (6 міс)',
    duration: '15 хв прийом',
    description:
      'Сезонне зберігання шин та дисків у спеціалізованому сховищі зі стабільною температурою, вологістю та захистом від ультрафіолету.',
    features: ['Автоматична мийка коліс перед закладанням', 'Консервація гуми захисним складом', 'Страхування на повну вартість'],
  },
  {
    id: 'rim-repair',
    title: 'Ремонт і правка дисків',
    priceFrom: 900,
    unit: 'за 1 диск',
    duration: 'від 45 хв',
    description:
      'Гідравлічна рихтовка геометрії легкосплавних та кованих дисків, аргонне зварювання тріщин і відновлення алмазної проточки.',
    features: ['Перевірка биття до 0.1 мм', 'Безпечна технологія без перегріву сплаву', 'Локальне фарбування порошком'],
  },
];

export interface HotelTier {
  id: string;
  sizeRange: string;
  label: string;
  priceSeason: number;
  note: string;
}

export const HOTEL_TIERS: HotelTier[] = [
  {
    id: 'hotel-r17',
    sizeRange: 'R15 – R17',
    label: 'Легкові авто та компактні кросовери',
    priceSeason: 1800,
    note: 'Без дисків або у зборі з дисками',
  },
  {
    id: 'hotel-r19',
    sizeRange: 'R18 – R19',
    label: 'Бізнес-седани та середньорозмірні SUV',
    priceSeason: 2300,
    note: 'Мийка, консервація та маркування в комплекті',
  },
  {
    id: 'hotel-r22',
    sizeRange: 'R20 – R22+',
    label: 'Преміум SUV, спорткари та різноширокі',
    priceSeason: 2900,
    note: 'Пріоритетний запис на сезонну заміну за 20 хв',
  },
];

export interface VisualizerCarColor {
  id: string;
  name: string;
  bodyHex: string;
  highlightHex: string;
  shadowHex: string;
}

export const VISUALIZER_COLORS: VisualizerCarColor[] = [
  { id: 'obsidian-black', name: 'Чорний обсидіан', bodyHex: '#161619', highlightHex: '#3A3A42', shadowHex: '#070709' },
  { id: 'titanium-grey', name: 'Титановий сірий', bodyHex: '#717B88', highlightHex: '#BCC6D2', shadowHex: '#333942' },
  { id: 'amber-bronze', name: 'Бурштиновий металік', bodyHex: '#D96B08', highlightHex: '#FBBF24', shadowHex: '#7C2D12' },
  { id: 'emerald-dark', name: 'Темний смарагд', bodyHex: '#13402D', highlightHex: '#2A7A58', shadowHex: '#071D13' },
  { id: 'pearl-white', name: 'Білий перламутр', bodyHex: '#E5E5E3', highlightHex: '#FFFFFF', shadowHex: '#9CA3AF' },
  { id: 'midnight-blue', name: 'Глибокий синій', bodyHex: '#1D4ED8', highlightHex: '#60A5FA', shadowHex: '#1E3A8A' },
];

export interface VisualizerWheelDesign {
  id: string;
  brand: string;
  name: string;
  spokeStyle: 'y-spoke' | 'monoblock-10' | 'mesh' | 'turbine' | 'five-split' | 'aero';
  finishHex: string;
  rimHex: string;
  diameterLabel: string;
  priceFrom: number;
}

export const VISUALIZER_WHEELS: VisualizerWheelDesign[] = [
  {
    id: 'vossen-hf5',
    brand: 'Vossen',
    name: 'HF-5 Satin Bronze',
    spokeStyle: 'y-spoke',
    finishHex: '#B68A5A',
    rimHex: '#8C653D',
    diameterLabel: '20" – 22"',
    priceFrom: 34200,
  },
  {
    id: 'bbs-cir',
    brand: 'BBS',
    name: 'CI-R Diamond Cut',
    spokeStyle: 'mesh',
    finishHex: '#D4D4D8',
    rimHex: '#27272A',
    diameterLabel: '19" – 20"',
    priceFrom: 25400,
  },
  {
    id: 'oz-ultraleggera',
    brand: 'OZ Racing',
    name: 'Ultraleggera HLT',
    spokeStyle: 'monoblock-10',
    finishHex: '#3F3F46',
    rimHex: '#18181B',
    diameterLabel: '18" – 20"',
    priceFrom: 18900,
  },
  {
    id: 'hre-p101',
    brand: 'HRE',
    name: 'P101SC Forged',
    spokeStyle: 'five-split',
    finishHex: '#9D7B56',
    rimHex: '#715639',
    diameterLabel: '20" – 22"',
    priceFrom: 58400,
  },
  {
    id: 'forgiato-aero',
    brand: 'Forgiato',
    name: 'Tec 2.4 Turbine',
    spokeStyle: 'turbine',
    finishHex: '#E4E4E7',
    rimHex: '#52525B',
    diameterLabel: '20" – 22"',
    priceFrom: 41500,
  },
  {
    id: 'torque-track',
    brand: 'TORQUE',
    name: 'GT-Spec Aero Disc',
    spokeStyle: 'aero',
    finishHex: '#27272A',
    rimHex: '#F5A524',
    diameterLabel: '19" – 21"',
    priceFrom: 31000,
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  car: string;
  service: string;
  rating: number;
  date: string;
  text: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Олександр Кравчук',
    car: 'Porsche Cayenne S',
    service: 'Michelin Pilot Alpin 5 + монтаж',
    rating: 5,
    date: '14 листопада 2026',
    text: 'Підібрали комплект по держномеру за хвилину, вранці приїхав на Столичне шосе — за 28 хвилин перевзули на верстатах без жодного торкання до диска. Літній комплект залишив у шинному готелі.',
  },
  {
    id: 'rev-2',
    author: 'Дмитро Мельник',
    car: 'BMW M340i (G20)',
    service: 'Диски Vossen HF-5 + балансування',
    rating: 5,
    date: '2 листопада 2026',
    text: 'Дуже крута подача та сервіс рівня офіційного дилера, тільки без черг. На стенді Hunter прибрали мікро-вібрацію після іншого сервісу, тепер на 180 км/год кермо ідеально спокійне.',
  },
  {
    id: 'rev-3',
    author: 'Ірина Соколова',
    car: 'Audi Q7',
    service: 'Continental TS 870 P + Шинний готель',
    rating: 5,
    date: '25 жовтня 2026',
    text: 'Вперше бачу настільки охайний шиномонтаж: чиста зона очікування, еспресо, прозорий чек з моментом затягування болтів. Оформили оплату частинами від Monobank за 2 хвилини.',
  },
  {
    id: 'rev-4',
    author: 'Максим Гончаренко',
    car: 'Mercedes-Benz GLE 450',
    service: 'Правка дисків + Pirelli Scorpion',
    rating: 5,
    date: '18 жовтня 2026',
    text: 'Після траси Київ–Одеса загнув внутрішню полицю 21-го диска. Хлопці вирівняли геометрію без тріщин і перефарбувань, одразу поставили нову пару шин. Професійний підхід.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-when',
    question: 'Коли саме потрібно міняти літні шини на зимові?',
    answer:
      'Оптимальний момент переходу — коли середньодобова температура стабільно опускається до +7 °C і нижче. При такій температурі літня гумова суміш втрачає еластичність, а гальмівний шлях збільшується на 20–30%, навіть на сухому асфальті.',
  },
  {
    id: 'faq-marking',
    question: 'Як правильно читати маркування шини, наприклад 255/45 R20 105V XL?',
    answer:
      '255 — ширина профілю в міліметрах; 45 — висота профілю у відсотках від ширини; R — радіальна конструкція; 20 — посадковий діаметр диска в дюймах; 105 — індекс навантаження (925 кг на колесо); V — індекс швидкості (до 240 км/год); XL — посилена боковина (Extra Load).',
  },
  {
    id: 'faq-delivery',
    question: 'Як працює доставка по Україні та самовивіз у Києві?',
    answer:
      'У Києві ви можете забрати замовлення на нашому сервісі за адресою Столичне шосе, 104 або одразу записатися на безкоштовний/акційний монтаж. По Україні відправляємо Новою поштою щодня: замовлення до 16:00 виїжджають у той самий день за спеціальним тарифом від 120 ₴/шина.',
  },
  {
    id: 'faq-installments',
    question: 'Чи можна оформити "Оплату частинами" від Monobank або ПриватБанку?',
    answer:
      'Так. На всі комплекти шин і кованих дисків діє безвідсоткова розстрочка "Оплата частинами" від Monobank (до 6 платежів) та ПриватБанку (до 5 платежів) без переплат і прихованих комісій — як онлайн, так і на касі шиномонтажу.',
  },
  {
    id: 'faq-warranty',
    question: 'Яка гарантія на шини, диски та роботи шиномонтажу?',
    answer:
      'Ми є офіційним дилером Michelin, Continental, Pirelli, Bridgestone, Vossen та BBS — надаємо заводську гарантію 24 місяці та розширений захист від бічних порізів і гриж. На роботи шиномонтажу й балансування діє гарантія 30 днів.',
  },
];

export const BRAND_MARQUEE = [
  'MICHELIN',
  'CONTINENTAL',
  'PIRELLI',
  'BRIDGESTONE',
  'NOKIAN TYRES',
  'GOODYEAR',
  'VOSSEN',
  'BBS',
  'HRE FORGED',
  'OZ RACING',
];
