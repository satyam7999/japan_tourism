export interface HeroDestination {
  id: string;
  index: string;
  name: string;
  region: string;
  kanji: string;
  elevation: string;
  elevationMeters: number;
  coordinates: string;
  story: string;
  image: string;
  ridgeX: number;
  ridgeY: number;
  highlights: string[];
  bestSeason: string;
}

export interface CuratedRegion {
  id: string;
  index: string;
  name: string;
  epithet: string;
  kanji: string;
  coordinates: string;
  elevation: string;
  image: string;
  description: string;
  highlights: string[];
  bestTime: string;
  shinkansenTime: string;
  sanctuaryNote: string;
}

export type SeasonId = "haru" | "natsu" | "aki" | "fuyu";

export interface SeasonData {
  id: SeasonId;
  kanji: string;
  romaji: string;
  english: string;
  motif: string;
  accentHex: string;
  glowRgba: string;
  avgTemp: string;
  months: string;
  poeticLine: string;
  description: string;
  highlights: string[];
  festivals: string[];
  image: string;
}

export interface CraftPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  kanji: string;
  description: string;
  detail: string;
  image: string;
  spanClass: string;
}

export interface ItineraryDay {
  day: string;
  title: string;
  location: string;
  kanji: string;
  elevation: string;
  distance: string;
  railLeg: string;
  description: string;
}

export interface JourneyPlan {
  id: "7d" | "10d" | "14d";
  durationLabel: string;
  title: string;
  subtitle: string;
  totalDistance: string;
  maxElevation: string;
  pace: string;
  days: ItineraryDay[];
}

export const HERO_DESTINATIONS: HeroDestination[] = [
  {
    id: "fuji",
    index: "01",
    name: "Mount Fuji",
    region: "Shizuoka",
    kanji: "富士山",
    elevation: "3,776m",
    elevationMeters: 3776,
    coordinates: "35.3606° N, 138.7274° E",
    story:
      "Rising in solitary symmetry above cedar mist and mirror lakes, Japan’s sacred stratovolcano anchors centuries of woodblock poetry, alpine pilgrimage, and silent dawn light.",
    image:
      "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1800&q=85",
    ridgeX: 140,
    ridgeY: 22,
    highlights: [
      "Lake Kawaguchi Dawn Reflection",
      "Chureito Pagoda Ridge",
      "Fujiyoshida Cedar Shrines",
    ],
    bestSeason: "Late Autumn — Early Winter",
  },
  {
    id: "arashiyama",
    index: "02",
    name: "Arashiyama",
    region: "Kyoto",
    kanji: "嵐山",
    elevation: "180m",
    elevationMeters: 180,
    coordinates: "35.0094° N, 135.6668° E",
    story:
      "Where emerald bamboo corridors filter morning wind into whispered percussion, and mossy Zen villas overlook the slow jade bend of the Katsura River.",
    image:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1800&q=85",
    ridgeX: 340,
    ridgeY: 64,
    highlights: [
      "Sagano Bamboo Grove at First Light",
      "Tenryu-ji Sogenchi Pond Garden",
      "Otagi Nenbutsu-ji Moss Terraces",
    ],
    bestSeason: "Spring Mist & November Maple",
  },
  {
    id: "kamikochi",
    index: "03",
    name: "Kamikochi",
    region: "Japanese Alps",
    kanji: "上高地",
    elevation: "1,500m",
    elevationMeters: 1500,
    coordinates: "36.2465° N, 137.6382° E",
    story:
      "A high glacial valley carved between granite spires of the Northern Alps, where meltwater runs glass-clear over white river stone beneath larch and alpine birch.",
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1800&q=85",
    ridgeX: 550,
    ridgeY: 36,
    highlights: [
      "Kappabashi Suspension Horizon",
      "Taisho Pond Submerged Pines",
      "Myojin-ike Sacred Mirror Pool",
    ],
    bestSeason: "May Thaw & October Gold",
  },
  {
    id: "miyajima",
    index: "04",
    name: "Miyajima",
    region: "Hiroshima",
    kanji: "宮島",
    elevation: "535m",
    elevationMeters: 535,
    coordinates: "34.2960° N, 132.3198° E",
    story:
      "An island sanctuary on the Seto Inland Sea where a vermilion torii rises from shifting tides and primeval forests ascend the granite slopes of Mount Misen.",
    image:
      "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=1800&q=85",
    ridgeX: 760,
    ridgeY: 52,
    highlights: [
      "Itsukushima Floating Corridor",
      "Mount Misen Primeval Rope Trail",
      "Lanterns of Daisho-in",
    ],
    bestSeason: "Autumn Tides & Quiet Winter",
  },
];

export const MANIFESTO_CONTENT = {
  watermark: "静寂と美",
  watermarkTranslation: "Stillness & Beauty",
  eyebrow: "THE PHILOSOPHY OF MA · 間",
  sentences: [
    "In Japanese aesthetics, meaning is shaped not merely by stone, timber, or ink, but by Ma — the deliberate interval of stillness held between forms.",
    "Across volcanic ridges, cedar shrines, and tide-washed sanctuaries, silence ceases to be emptiness and becomes architecture you can step inside.",
    "To travel slowly through Nippon is to listen to rain on hinoki eaves, trace centuries of craft, and let unhurried space restore the eye.",
  ],
  pillars: [
    { value: "47", label: "Prefectures", note: "From subarctic Hokkaido to subtropical Okinawa" },
    { value: "26", label: "UNESCO Sites", note: "Living heritage of wood, stone, and sacred peaks" },
    { value: "04", label: "Distinct Seasons", note: "Seventy-two micro-seasons woven into daily ritual" },
  ],
};

export const CURATED_REGIONS: CuratedRegion[] = [
  {
    id: "kyoto",
    index: "01",
    name: "Kyoto",
    epithet: "Ancient Spirit",
    kanji: "京都",
    coordinates: "35.0116° N, 135.7681° E",
    elevation: "50m — 848m",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85",
    description:
      "A thousand years of imperial stillness preserved in raked gravel gardens, machiya tea houses, and cedar-scented temple corridors.",
    highlights: [
      "Private dawn entry to Daitoku-ji sub-temples",
      "Tea ceremony in a 17th-century Uji pavilion",
      "Lantern-lit walks along Philosopher’s Path",
    ],
    bestTime: "March–April & November",
    shinkansenTime: "2h 15m from Tokyo Station",
    sanctuaryNote:
      "Stay in a restored cedar machiya with an enclosed tsubo-niwa courtyard garden.",
  },
  {
    id: "hokkaido",
    index: "02",
    name: "Hokkaido",
    epithet: "Untamed North",
    kanji: "北海道",
    coordinates: "43.0618° N, 141.3545° E",
    elevation: "0m — 2,291m",
    image:
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1400&q=85",
    description:
      "Vast caldera lakes, drifting sea ice, birch forests, and steaming volcanic rotenburo baths beneath crisp northern skies.",
    highlights: [
      "Shiretoko Peninsula coastal wilderness",
      "Akan-Mashu volcanic caldera mist",
      "Snow-lit architectural retreats in Niseko & Biei",
    ],
    bestTime: "January–February & July–September",
    shinkansenTime: "4h 00m via Hayabusa + Air / Rail Link",
    sanctuaryNote:
      "Open-air mineral baths framed by silent silver birch and powder snowfall.",
  },
  {
    id: "hakone",
    index: "03",
    name: "Hakone",
    epithet: "Volcanic Sanctuary",
    kanji: "箱根",
    coordinates: "35.2324° N, 139.1069° E",
    elevation: "723m",
    image:
      "https://images.unsplash.com/photo-1578469645742-46cae010e5d4?auto=format&fit=crop&w=1400&q=85",
    description:
      "Where sulfur clouds rise beside Lake Ashi, old Tokaido cedar avenues wind through mist, and modern sculpture meets ryokan hospitality.",
    highlights: [
      "Pola Museum forested glass galleries",
      "Private hinoki wood onsen overlooking ravines",
      "Early-morning cedar avenue of Moto-Hakone",
    ],
    bestTime: "October–February (Crispest Fuji Views)",
    shinkansenTime: "35m to Odawara + Mountain Rail",
    sanctuaryNote:
      "Secluded thermal ryokan tucked inside mossy cryptomeria forests.",
  },
  {
    id: "naoshima",
    index: "04",
    name: "Naoshima",
    epithet: "Art Island",
    kanji: "直島",
    coordinates: "34.4601° N, 133.9956° E",
    elevation: "120m",
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1400&q=85",
    description:
      "Tadao Ando’s raw architectural concrete carved into the sunlit hills of the Seto Inland Sea, dissolving the boundary between ocean, silence, and contemporary art.",
    highlights: [
      "Chichu Art Museum subterranean light chambers",
      "Benesse House oceanfront cliff galleries",
      "Art House Project in Honmura wooden alleys",
    ],
    bestTime: "April–June & September–November",
    shinkansenTime: "3h 20m to Okayama + Uno Ferry",
    sanctuaryNote:
      "Sleep inside the museum itself and walk the galleries after dusk in solitude.",
  },
  {
    id: "kanazawa",
    index: "05",
    name: "Kanazawa",
    epithet: "Samurai Craft",
    kanji: "金沢",
    coordinates: "36.5613° N, 136.6562° E",
    elevation: "26m",
    image:
      "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=1400&q=85",
    description:
      "Untouched by modern upheaval, Kanazawa preserves Edo-era samurai walls, gold-leaf ateliers, winter snow ropes at Kenroku-en, and Sea of Japan kaiseki.",
    highlights: [
      "Kenroku-en Garden yukizuri winter pine bracing",
      "Nagamachi earthen samurai district",
      "Higashi Chaya wooden teahouse quarter",
    ],
    bestTime: "November–March & April",
    shinkansenTime: "2h 30m via Hokuriku Shinkansen",
    sanctuaryNote:
      "Intimate craftsman ateliers blending 400-year-old lacquerware with minimalist architecture.",
  },
];

export const SEASONS_DATA: SeasonData[] = [
  {
    id: "haru",
    kanji: "春",
    romaji: "Haru",
    english: "Spring · Sakura",
    motif: "Ephemeral Renewal",
    accentHex: "#D8A7B1",
    glowRgba: "rgba(216, 167, 177, 0.22)",
    avgTemp: "11°C — 18°C",
    months: "Late March — May",
    poeticLine: "Petals drift across temple canals like slow snow in warm wind.",
    description:
      "Spring awakens the archipelago from Kyushu to Aomori in a sweeping front of pale Yoshino blossoms, misty mountain valleys, and luminous bamboo shoots.",
    highlights: [
      "Dawn hanami in Kyoto’s Maruyama & Philosopher’s Path",
      "Weeping sakura illuminated along Kakunodate samurai walls",
      "First-flush Uji shincha green tea harvest",
    ],
    festivals: [
      "Miyako Odori Geiko Performances",
      "Takayama Spring Matsuri Floats",
    ],
    image:
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "natsu",
    kanji: "夏",
    romaji: "Natsu",
    english: "Summer · Emerald",
    motif: "Deep Canopy & Light",
    accentHex: "#7DA88B",
    glowRgba: "rgba(125, 168, 139, 0.22)",
    avgTemp: "22°C — 31°C",
    months: "June — August",
    poeticLine: "Lanterns echo over mountain streams while fireflies trace the cedar dusk.",
    description:
      "Highland valleys bloom into luminous moss and emerald beech forests, offering cool retreats beside glacial rivers, wind chimes, and sacred night processions.",
    highlights: [
      "Kibune kawadoko riverside dining above mountain rapids",
      "Kamikochi alpine hikes beneath granite peaks",
      "Furano lavender ridges and Rishiri coastal light",
    ],
    festivals: [
      "Kyoto Gion Matsuri Yamaboko",
      "Aomori Nebuta Lantern Procession",
    ],
    image:
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "aki",
    kanji: "秋",
    romaji: "Aki",
    english: "Autumn · Momiji",
    motif: "Crimson Contemplation",
    accentHex: "#C85A3B",
    glowRgba: "rgba(200, 90, 59, 0.22)",
    avgTemp: "10°C — 19°C",
    months: "October — November",
    poeticLine: "Maple leaves burn scarlet against charcoal slate roofs and quiet ponds.",
    description:
      "Crisp cobalt skies bring unparalleled visibility to Mount Fuji while temple gardens ignite in vermilion momiji, golden ginkgo, and harvest matsutake.",
    highlights: [
      "Tofuku-ji wooden bridge above a sea of crimson maples",
      "Lake Towada & Oirase Gorge autumn stream trails",
      "Clear post-rain Mount Fuji silhouettes from Hakone",
    ],
    festivals: [
      "Jidai Matsuri Historical Procession",
      "Eikando Night Autumn Illumination",
    ],
    image:
      "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "fuyu",
    kanji: "冬",
    romaji: "Fuyu",
    english: "Winter · Snow",
    motif: "Monochrome Silence",
    accentHex: "#A8C0D6",
    glowRgba: "rgba(168, 192, 214, 0.22)",
    avgTemp: "-4°C — 7°C",
    months: "December — February",
    poeticLine: "Fresh powder hushes thatched eaves as steaming mineral springs greet the frost.",
    description:
      "Japan enters its purest ink-wash state: snow-crowned cedar groves, quiet temple courtyards, drifting sea ice in Hokkaido, and deeply restorative onsen warmth.",
    highlights: [
      "Shirakawa-go gassho-zukuri farmhouses under deep snow",
      "Snow monkeys and steaming cedar baths in Nagano",
      "Zao frost-covered pine silhouettes & Kanazawa crab season",
    ],
    festivals: [
      "Yokote Kamakura Snow Dome Vigil",
      "Nagasaki Lantern Evening",
    ],
    image:
      "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=1800&q=85",
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: "kaiseki",
    index: "01",
    title: "Kaiseki & Izakaya",
    subtitle: "Culinary Mastery",
    kanji: "懐石料理",
    description:
      "From multi-course Kyoto kaiseki shaped by seventy-two micro-seasons to intimate eight-seat cedar counters tucked inside lantern alleys.",
    detail: "Seasonal provenance · Dashi clarity · Hand-thrown ceramic vessels",
    image:
      "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=1400&q=85",
    spanClass: "md:col-span-7 md:row-span-2",
  },
  {
    id: "ryokan",
    index: "02",
    title: "Ryokan & Onsen",
    subtitle: "Thermal Sanctuaries",
    kanji: "旅館温泉",
    description:
      "Hinoki wood soaking tubs fed by volcanic springs, woven tatami thresholds, and omotenashi hospitality that anticipates without intrusion.",
    detail: "Geothermal mineral waters · Private cedar baths · Tatami minimalism",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1400&q=85",
    spanClass: "md:col-span-5",
  },
  {
    id: "shinkansen",
    index: "03",
    title: "Shinkansen Journeys",
    subtitle: "Precision Rail Travel",
    kanji: "新幹線",
    description:
      "Gliding silently at 320 km/h past tea fields, coastal bays, and snow-dusted volcanic silhouettes with choreography measured to the second.",
    detail: "Gran Class quietude · Ekiben regional craft · Seamless transfers",
    image:
      "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1400&q=85",
    spanClass: "md:col-span-5",
  },
  {
    id: "architecture",
    index: "04",
    title: "Wabi-Sabi Architecture",
    subtitle: "Timeless Temples & Modern Form",
    kanji: "侘寂建築",
    description:
      "Where thousand-year-old mortise-and-tenon cypress shrines converse with Tadao Ando’s serene concrete light wells and Kengo Kuma’s timber lattices.",
    detail: "Joinery without nails · Borrowed scenery (Shakkei) · Shadow & stone",
    image:
      "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&w=1400&q=85",
    spanClass: "md:col-span-12",
  },
];

export const JOURNEY_PLANS: JourneyPlan[] = [
  {
    id: "7d",
    durationLabel: "07 DAYS",
    title: "The Golden Route",
    subtitle: "Tokyo Contrasts · Mount Fuji Horizon · Kyoto Quietude",
    totalDistance: "515 km",
    maxElevation: "1,100m",
    pace: "Unrushed Essentials",
    days: [
      {
        day: "DAY 01 — 02",
        title: "Tokyo Architectural Awakening",
        location: "Minato & Yanaka, Tokyo",
        kanji: "東京",
        elevation: "40m",
        distance: "Arrival",
        railLeg: "Private Transfer · 45m",
        description:
          "Settle into a serene timber-and-stone suite above the city canopy, explore Nezu Museum’s bamboo court, and dine at an intimate six-seat Edomae counter.",
      },
      {
        day: "DAY 03 — 04",
        title: "Volcanic Mist & Fuji Mirrors",
        location: "Hakone & Lake Ashi",
        kanji: "箱根",
        elevation: "723m",
        distance: "85 km",
        railLeg: "Romancecar · 1h 20m",
        description:
          "Ascend into cedar mist on mountain switchbacks, walk the mossy Tokaido trail, and soak in open-air hinoki thermal waters overlooking Owakudani.",
      },
      {
        day: "DAY 05 — 07",
        title: "Moss Gardens & Bamboo Dawn",
        location: "Arashiyama & Higashiyama, Kyoto",
        kanji: "京都",
        elevation: "180m",
        distance: "430 km",
        railLeg: "Tokaido Shinkansen · 2h 05m",
        description:
          "Enter Arashiyama before sunrise, share matcha inside a private Zen sub-temple, and linger over seasonal kaiseki along the Kamo River.",
      },
    ],
  },
  {
    id: "10d",
    durationLabel: "10 DAYS",
    title: "Culture & Alps",
    subtitle: "Tokyo · Kamikochi Peaks · Kanazawa Craft · Kyoto",
    totalDistance: "890 km",
    maxElevation: "1,500m",
    pace: "Balanced Immersion",
    days: [
      {
        day: "DAY 01 — 02",
        title: "Quiet Edges of Tokyo",
        location: "Aoyama & Kiyosumi, Tokyo",
        kanji: "東京",
        elevation: "40m",
        distance: "Arrival",
        railLeg: "Private Transfer · 45m",
        description:
          "Roast single-origin pour-over in Kiyosumi, wander contemporary architectural galleries, and adjust gently to JST twilight.",
      },
      {
        day: "DAY 03 — 05",
        title: "Granite Ridges of the Alps",
        location: "Matsumoto & Kamikochi",
        kanji: "上高地",
        elevation: "1,500m",
        distance: "240 km",
        railLeg: "Azusa Limited Express · 2h 40m",
        description:
          "Follow glacial Azusa River trails from Taisho Pond to Myojin Shrine before unwinding in a cedar-beam mountain ryokan.",
      },
      {
        day: "DAY 06 — 07",
        title: "Samurai Walls & Sea of Japan",
        location: "Kanazawa, Ishikawa",
        kanji: "金沢",
        elevation: "26m",
        distance: "190 km",
        railLeg: "Hokuriku Shinkansen · 1h 15m",
        description:
          "Meet fourth-generation gold-leaf and lacquer artisans, stroll Kenroku-en at dusk, and taste winter crab and nodoguro.",
      },
      {
        day: "DAY 08 — 10",
        title: "The Old Capital in Silence",
        location: "Kyoto & Uji",
        kanji: "京都",
        elevation: "180m",
        distance: "225 km",
        railLeg: "Thunderbird + Shinkansen · 2h 10m",
        description:
          "Three slow days weaving between Kyoto’s mossy stone sanctuaries, Uji tea fields, and lantern-lit kaiseki tables.",
      },
    ],
  },
  {
    id: "14d",
    durationLabel: "14 DAYS",
    title: "Deep Japan",
    subtitle: "Tokyo · Alps · Kanazawa · Kyoto · Naoshima · Miyajima",
    totalDistance: "1,640 km",
    maxElevation: "1,500m",
    pace: "Deep Archival Expedition",
    days: [
      {
        day: "DAY 01 — 03",
        title: "Tokyo & Hakone Threshold",
        location: "Tokyo → Hakone Ridge",
        kanji: "東京・箱根",
        elevation: "723m",
        distance: "90 km",
        railLeg: "Shinkansen & Mountain Rail · 1h 10m",
        description:
          "Bridge urban minimalism with volcanic calm, framing Mount Fuji across Lake Ashi before heading west.",
      },
      {
        day: "DAY 04 — 06",
        title: "Highland Timber & Kanazawa Craft",
        location: "Takayama → Shirakawa-go → Kanazawa",
        kanji: "高山・金沢",
        elevation: "580m",
        distance: "270 km",
        railLeg: "Hida Wide View + Private Car · 2h 30m",
        description:
          "Step beneath centuries-old thatch roofs in the Hida mountains and trace artisan lineages on the Noto coast.",
      },
      {
        day: "DAY 07 — 10",
        title: "Kyoto Sanctuary & Uji Tea",
        location: "Kyoto Prefecture",
        kanji: "京都",
        elevation: "180m",
        distance: "230 km",
        railLeg: "Hokuriku Rail · 2h 10m",
        description:
          "Unhurried mornings inside secluded Zen gardens, private koto recitals, and evening walks through Pontocho.",
      },
      {
        day: "DAY 11 — 14",
        title: "Seto Inland Art & Sacred Tides",
        location: "Naoshima → Miyajima, Hiroshima",
        kanji: "直島・宮島",
        elevation: "535m",
        distance: "390 km",
        railLeg: "Sanyo Shinkansen + Sea Ferry · 2h 45m",
        description:
          "Meditate inside Chichu’s subterranean light wells on Naoshima before crossing to Miyajima as high tide cradles the vermilion torii.",
      },
    ],
  },
];
