/**
 * HoroMatch — Curated Horological Database (Phase 2)
 * Contains 36 real, historically verified watches (9 per archetype):
 *   1. Independent Art & Concept Dials ("art")
 *   2. Field, Mountaineering & Explorer ("field")
 *   3. Vintage Dress & Bauhaus Minimalism ("dress")
 *   4. Heritage Divers & Space Chronographs ("tool")
 *
 * Schema per entry:
 *   - id, brand, model, reference, year
 *   - archetype: "art" | "field" | "dress" | "tool"
 *   - tags: array of 3-4 lifestyle/habit matching attributes
 *   - movement: "automatic" | "mechanical" | "quartz"
 *   - budgetTier: "entry" (<$500) | "mid" ($500-$1,500) | "luxury" ($1,500+)
 *   - priceDisplay: formatted retail price string
 *   - caseSize: "compact" (<38mm) | "balanced" (38-40mm) | "bold" (41mm+)
 *   - specs: { caseDiameter, lugToLug, waterResistance, crystal, caliber, strap }
 *   - history: 2-3 factual sentences on horological origin
 *   - matchReason: 1-2 tailored sentences on the wearer profile it rewards
 *   - onlineLinks: array of 2 objects ({ label, url }) for Brand & Chrono24
 *   - physicalStores: array of 2-3 real boutique/authorized dealer locations
 *   - visualTheme: { dialColor, caseColor, accentColor, caseShape }
 */

const WATCH_DATABASE = [
  /* ==========================================================================
     ARCHETYPE 1: INDEPENDENT ART & CONCEPT DIALS ("art") — 9 WATCHES
     ========================================================================== */
  {
    id: "mr-jones-useless-afternoon",
    image: "img/watches/1.jpg",
    brand: "Mr Jones Watches",
    model: "A Perfectly Useless Afternoon",
    reference: "MJW-APUA-QTZ",
    year: 2018,
    archetype: "art",
    tags: ["artistic", "conversation-starter", "creative-studio", "weekend-leisure"],
    movement: "quartz",
    budgetTier: "entry",
    priceDisplay: "$275",
    caseSize: "compact",
    specs: {
      caseDiameter: "37mm",
      lugToLug: "46mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Sapphire Crystal",
      caliber: "Ronda 515 Single-Jewel Quartz",
      strap: "18mm Silver Stainless Steel Milanese Mesh"
    },
    history: "Designed by Belgian illustrator Kristof Devos and hand-printed in Mr Jones Watches' London workshop, this whimsical timepiece replaces conventional hands with a figure lounging in a swimming pool. The outstretched leg points to the hours while a floating yellow rubber duck orbits the dial to indicate the minutes.",
    matchReason: "Matched for creative thinkers who view timekeeping as poetic philosophizing rather than rigid scheduling, turning every glance at the wrist into a reminder to slow down.",
    onlineLinks: [
      { label: "Mr Jones Official Boutique", url: "https://mrjoneswatches.com/products/a-perfectly-useless-afternoon" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Mr+Jones+A+Perfectly+Useless+Afternoon" }
    ],
    physicalStores: [
      "Mr Jones Watches Flagship — Neal's Yard, Covent Garden, London",
      "Nişantaşı Independent Design Concept Store — Şişli, Istanbul"
    ],
    visualTheme: {
      dialColor: "#249EA0",
      caseColor: "#D8DEE9",
      accentColor: "#F4C430",
      caseShape: "round"
    }
  },
  {
    id: "hamilton-ventura-quartz",
    image: "img/watches/2.jpg",
    brand: "Hamilton",
    model: "Ventura Quartz",
    reference: "H24411732",
    year: 1957,
    archetype: "art",
    tags: ["artistic", "conversation-starter", "formal", "heritage-icon"],
    movement: "quartz",
    budgetTier: "mid",
    priceDisplay: "$995",
    caseSize: "compact",
    specs: {
      caseDiameter: "32.3mm x 50.3mm",
      lugToLug: "50.3mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Domed Mineral Crystal",
      caliber: "ETA F05.111 Swiss Quartz",
      strap: "Black Embossed Calfskin Leather with Folding Clasp"
    },
    history: "Originally unveiled in 1957 as the world's first electrical battery-powered watch, the Hamilton Ventura was sculpted by legendary mid-century industrial designer Richard Arbib. Its radical asymmetric shield case gained immortality on the wrist of Elvis Presley in the 1961 film Blue Hawaii.",
    matchReason: "Rewards bold individualists with a penchant for mid-century architectural geometry and rock-and-roll heritage that stands apart from every round watch in the room.",
    onlineLinks: [
      { label: "Hamilton Official Catalog", url: "https://www.hamiltonwatch.com/en-int/h24411732-ventura-quartz.html" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Hamilton+Ventura+H24411732" }
    ],
    physicalStores: [
      "Konyalı Saat Authorized Boutique — İstinyePark, Istanbul",
      "Edip Saat Gallery — Bağdat Caddesi, Kadıköy, Istanbul",
      "Hamilton Flagship Boutique — Lancaster & Zurich"
    ],
    visualTheme: {
      dialColor: "#0B192C",
      caseColor: "#E2E8F0",
      accentColor: "#C5A059",
      caseShape: "triangular"
    }
  },
  {
    id: "venezianico-redentore-ultrablack",
    image: "img/watches/3.jpg",
    brand: "Venezianico",
    model: "Redentore Ultrablack",
    reference: "1221510",
    year: 2022,
    archetype: "art",
    tags: ["artistic", "formal", "minimalist", "conversation-starter"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$650",
    caseSize: "balanced",
    specs: {
      caseDiameter: "40mm",
      lugToLug: "46.7mm",
      waterResistance: "100m (10 ATM)",
      crystal: "Sapphire Crystal with Anti-Reflective Coating",
      caliber: "Seiko NH35A Automatic",
      strap: "20mm Black Aniline Italian Leather"
    },
    history: "Inspired by Venetian architect Andrea Palladio's 16th-century Basilica del Redentore, this Italian microbrand piece features a dial coated in Japanese Musou Black acrylic paint. Absorbing 99.4% of visible light, the index-free dial creates the optical illusion of polished dauphine hands floating over an infinite void.",
    matchReason: "Tailored for gallery minimalists and architectural purists who appreciate dramatic contrast, negative space, and contemporary optical materiality.",
    onlineLinks: [
      { label: "Venezianico Official Atelier", url: "https://www.venezianico.com/products/redentore-ultrablack-1221510" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Venezianico+Redentore+Ultrablack" }
    ],
    physicalStores: [
      "Venezianico Showroom — San Donà di Piave, Venice, Italy",
      "Abt Saat Authorized Microbrand Dealer — Nişantaşı, Istanbul"
    ],
    visualTheme: {
      dialColor: "#030303",
      caseColor: "#E5E7EB",
      accentColor: "#C5A059",
      caseShape: "round"
    }
  },
  {
    id: "xeric-halograph-ii-auto",
    image: "img/watches/4.jpg",
    brand: "Xeric",
    model: "Halograph II Automatic",
    reference: "HGA-1156",
    year: 2019,
    archetype: "art",
    tags: ["artistic", "conversation-starter", "mechanical-curiosity", "weekend-leisure"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$750",
    caseSize: "bold",
    specs: {
      caseDiameter: "42mm",
      lugToLug: "49mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Ultra-Scratch-Resistant Sapphire Crystal",
      caliber: "Miyota 82S7 Open-Heart Automatic",
      strap: "20mm Horween Leather with Built-In Quick Release"
    },
    history: "Born in California as a horological Kickstarter phenomenon, the Xeric Halograph II deconstructs the traditional dial into two concentric halo arcs. As the central skeletonized hands sweep across dual semi-circular tracks, luminous rings encircle the exact passing hour and minute.",
    matchReason: "Built for mechanical experimentalists who want exotic wandering-arc display architecture typically reserved for five-figure Swiss independents.",
    onlineLinks: [
      { label: "Xeric Official Store", url: "https://www.xeric.com/collections/halograph-ii-automatic-watches" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Xeric+Halograph+Automatic" }
    ],
    physicalStores: [
      "Watches.com Concept Showroom — San Francisco, California",
      "Karaköy Horology Collective — Beyoğlu, Istanbul"
    ],
    visualTheme: {
      dialColor: "#14263E",
      caseColor: "#C5A059",
      accentColor: "#E06D53",
      caseShape: "round"
    }
  },
  {
    id: "farer-lander-iv-gmt",
    image: "img/watches/5.jpg",
    brand: "Farer",
    model: "Lander IV GMT",
    reference: "FAR-LND-IV",
    year: 2021,
    archetype: "art",
    tags: ["artistic", "travel", "office", "conversation-starter"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$1,450",
    caseSize: "balanced",
    specs: {
      caseDiameter: "39.5mm",
      lugToLug: "45mm",
      waterResistance: "100m (10 ATM)",
      crystal: "Boxed Capped Sapphire Crystal",
      caliber: "Sellita SW330-2 Top Grade GMT (56-Hr Power Reserve)",
      strap: "20mm Barenia Bridle Leather with Bronze Crown Insert"
    },
    history: "Designed in Britain and hand-assembled in Rovio, Switzerland, the Farer Lander IV is named after 19th-century Cornish explorer Richard Lemon Lander. Its sea-green sunray triple-stepped dial, bright orange central GMT hand, and signature solid bronze crown cap helped define the modern British colorful horological renaissance.",
    matchReason: "Ideal for design-conscious international travelers who demand Swiss Top-Grade GMT precision infused with vibrant, painterly color theory.",
    onlineLinks: [
      { label: "Farer Universal British Watchmakers", url: "https://usd.farer.com/products/lander" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Farer+Lander+GMT" }
    ],
    physicalStores: [
      "Farer Design Studio Showroom — Ascot, Berkshire, UK",
      "Windup Watch Shop Gallery — SoHo, New York"
    ],
    visualTheme: {
      dialColor: "#0E6B6E",
      caseColor: "#D1D5DB",
      accentColor: "#F97316",
      caseShape: "round"
    }
  },
  {
    id: "anordain-model-1-fume",
    image: "img/watches/6.jpg",
    brand: "anOrdain",
    model: "Model 1 Payne's Grey Fumé",
    reference: "ANO-M1-FUME",
    year: 2020,
    archetype: "art",
    tags: ["artistic", "formal", "heritage-craft", "conversation-starter"],
    movement: "automatic",
    budgetTier: "luxury",
    priceDisplay: "$2,950",
    caseSize: "balanced",
    specs: {
      caseDiameter: "38mm",
      lugToLug: "46mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Sapphire with 6 Layers of Anti-Reflective Coating",
      caliber: "La Joux-Perret G101 Automatic (68-Hr Power Reserve)",
      strap: "18mm Hand-Stitched Shell Cordovan Leather"
    },
    history: "Crafted by a team of jewelers and typographers in Glasgow, Scotland, anOrdain revived the nearly lost art of grand feu vitreous enamel dial making. Their signature Fumé dials require sifting translucent vitreous enamel powder over a hand-engraved silver disc and firing it at 830°C until it fuses into a jewel-like gradient.",
    matchReason: "Matched for connoisseurs of artisanal craft and bespoke typography who cherish old-world hand-enameling over mass-produced luxury status symbols.",
    onlineLinks: [
      { label: "anOrdain Glasgow Studio", url: "https://anordain.com/products/model-1-paynes-grey-fume" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=anOrdain+Model+1+Fume" }
    ],
    physicalStores: [
      "anOrdain Enamel Workshop — Brigait, Glasgow, Scotland",
      "Nişantaşı Private Collector Salon — Abdi İpekçi Cad., Istanbul"
    ],
    visualTheme: {
      dialColor: "#1E3A5F",
      caseColor: "#E5E7EB",
      accentColor: "#C5A059",
      caseShape: "round"
    }
  },
  {
    id: "studio-underd0g-watermel0n",
    image: "img/watches/7.jpg",
    brand: "Studio Underd0g",
    model: "01Series Watermel0n Gen2",
    reference: "SU-01-WMG2",
    year: 2021,
    archetype: "art",
    tags: ["artistic", "conversation-starter", "mechanical-curiosity", "weekend-leisure"],
    movement: "mechanical",
    budgetTier: "mid",
    priceDisplay: "$675",
    caseSize: "balanced",
    specs: {
      caseDiameter: "38.5mm",
      lugToLug: "44.5mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Double-Domed Sapphire Crystal",
      caliber: "Seagull ST-1901 Hand-Wound Column-Wheel Chronograph",
      strap: "20mm Epsom Calfskin by The Strap Tailor"
    },
    history: "Conceived by British industrial designer Richard Benc during the 2020 lockdowns, the Studio Underd0g Watermel0n pairs playful fruit-inspired pink-and-green degrade textures with serious vintage chronograph engineering. Beneath its seed-shaped hour markers beats a regulated hand-wound column-wheel swan-neck chronograph movement.",
    matchReason: "Rewards collectors who have a sense of humor yet refuse to compromise on mechanical credibility—combining joyful color with visible column-wheel mechanics.",
    onlineLinks: [
      { label: "Studio Underd0g Official", url: "https://underd0g.com/products/01wmb" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Studio+Underd0g+Watermelon" }
    ],
    physicalStores: [
      "Studio Underd0g Pop-Up Atelier — London, UK",
      "Time+Tide Watch Discovery Studio — Mayfair, London"
    ],
    visualTheme: {
      dialColor: "#D6456B",
      caseColor: "#E2E8F0",
      accentColor: "#2E7D32",
      caseShape: "round"
    }
  },
  {
    id: "brew-metric-retro-dial",
    image: "img/watches/8.jpg",
    brand: "Brew Watch Co.",
    model: "Metric Retro Dial",
    reference: "BRW-MTR-RETRO",
    year: 2021,
    archetype: "art",
    tags: ["artistic", "office", "creative-studio", "conversation-starter"],
    movement: "quartz",
    budgetTier: "entry",
    priceDisplay: "$450",
    caseSize: "compact",
    specs: {
      caseDiameter: "36mm",
      lugToLug: "41.5mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Sapphire Crystal",
      caliber: "Seiko VK68 Hybrid Meca-Quartz Chronograph",
      strap: "19.85mm Integrated Brushed 316L Steel Bracelet"
    },
    history: "Founded in New York by industrial designer Jonathan Ferrer, Brew Watch Co. celebrates the ritual and engineering of commercial espresso machines. The 1970s TV-screen-inspired Metric Retro features a dedicated colorful scale between 25 and 35 seconds on the chronograph track to time the ideal espresso shot extraction.",
    matchReason: "Perfected for architects, designers, and specialty coffee devotees who love 1970s industrial proportions and tactile meca-quartz chronograph pushers.",
    onlineLinks: [
      { label: "Brew Watch Co. NYC", url: "https://www.brew-watches.com/products/brew-metric-retro-black" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Brew+Metric+Retro" }
    ],
    physicalStores: [
      "Brew Watch Studio — New York City, NY",
      "Moda Specialty Design & Horology Corner — Kadıköy, Istanbul"
    ],
    visualTheme: {
      dialColor: "#0B192C",
      caseColor: "#CBD5E1",
      accentColor: "#F59E0B",
      caseShape: "tonneau"
    }
  },
  {
    id: "meistersinger-neo-single-hand",
    image: "img/watches/9.jpg",
    brand: "MeisterSinger",
    model: "Neo Single-Hand 36mm",
    reference: "NE908N",
    year: 2015,
    archetype: "art",
    tags: ["artistic", "minimalist", "formal", "office"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$1,395",
    caseSize: "compact",
    specs: {
      caseDiameter: "36mm",
      lugToLug: "43mm",
      waterResistance: "30m (3 ATM)",
      crystal: "Domed Hardened Acrylic Glass",
      caliber: "Sellita SW200-1 Modified Single-Hand Automatic",
      strap: "18mm Suede Velour Leather Strap"
    },
    history: "Founded by Manfred Brassler in Münster, Germany, MeisterSinger draws inspiration from medieval tower clocks and 18th-century scientific instruments that operated with only a single needle-sharp hand. Subdivided into 5-minute increments with double-digit Helvetica numerals, the Neo transforms time perception into calm, stress-free intervals.",
    matchReason: "Matched for philosophical minimalists and German design admirers who prefer experiencing time in serene five-minute chapters rather than frantic ticking seconds.",
    onlineLinks: [
      { label: "MeisterSinger Official", url: "https://www.meistersinger.com/int/product/neo-blue/" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=MeisterSinger+Neo" }
    ],
    physicalStores: [
      "Tevfik Aydın Saat — Kanyon & Nişantaşı, Istanbul",
      "MeisterSinger Boutique Dealer — Münster & Munich, Germany"
    ],
    visualTheme: {
      dialColor: "#142D4C",
      caseColor: "#E5E7EB",
      accentColor: "#C5A059",
      caseShape: "round"
    }
  },

  /* ==========================================================================
     ARCHETYPE 2: FIELD, MOUNTAINEERING & EXPLORER ("field") — 9 WATCHES
     ========================================================================== */
  {
    id: "seiko-alpinist-spb121",
    image: "img/watches/10.jpg",
    brand: "Seiko",
    model: "Prospex Alpinist",
    reference: "SPB121",
    year: 2020,
    archetype: "field",
    tags: ["rugged", "waterproof", "travel", "heritage-icon"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$725",
    caseSize: "balanced",
    specs: {
      caseDiameter: "39.5mm",
      lugToLug: "46.4mm",
      waterResistance: "200m (20 ATM)",
      crystal: "Sapphire with Cyclops Magnifier & AR Coating",
      caliber: "Seiko 6R35 Automatic (70-Hr Power Reserve)",
      strap: "20mm Brown Calfskin Leather with Deployant Clasp"
    },
    history: "Tracing its lineage to 1959 when Seiko built its first sports watch for Japanese 'Yama-otoko' (mountain men), the green-and-gold Alpinist has achieved cult status among collectors worldwide. The SPB121 pairs an emerald sunray dial and gilt cathedral hands with an internal rotating compass bezel operated by the secondary 4 o'clock crown.",
    matchReason: "The ultimate gentleman-adventurer watch—equally capable of surviving a 200-meter mountain deluge or pairing effortlessly with tweed and tailored wool in the city.",
    onlineLinks: [
      { label: "Seiko Prospex Official", url: "https://www.seikowatches.com/global-en/products/prospex/spb121j1" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Seiko+Alpinist+SPB121" }
    ],
    physicalStores: [
      "Aydın Saat Seiko Boutique — Zorlu Center & Akasya, Istanbul",
      "Konyalı Saat — İstinyePark, Istanbul",
      "Seiko Dream Square — Ginza, Tokyo"
    ],
    visualTheme: {
      dialColor: "#1B4332",
      caseColor: "#E2E8F0",
      accentColor: "#C5A059",
      caseShape: "round"
    }
  },
  {
    id: "hamilton-khaki-field-mechanical",
    image: "img/watches/11.jpg",
    brand: "Hamilton",
    model: "Khaki Field Mechanical 38mm",
    reference: "H69439931",
    year: 2018,
    archetype: "field",
    tags: ["rugged", "daily-beater", "heritage-icon", "tactile-ritual"],
    movement: "mechanical",
    budgetTier: "mid",
    priceDisplay: "$625",
    caseSize: "balanced",
    specs: {
      caseDiameter: "38mm",
      lugToLug: "47mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Sapphire Crystal",
      caliber: "Hamilton H-50 Hand-Wound (80-Hr Power Reserve)",
      strap: "20mm Green NATO Textile with Leather Keepers"
    },
    history: "A direct descendant of the MIL-W-3818B military specification watches Hamilton supplied to soldiers in the 1960s, the Khaki Field Mechanical features a bead-blasted matte steel case to eliminate glare. Its high-contrast 12/24-hour dial and 80-hour H-50 hand-wound caliber preserve the authentic morning winding ritual.",
    matchReason: "Matched for purists who value historical military utility, matte non-reflective surfaces, and the daily tactile connection of hand-winding a mechanical mainspring.",
    onlineLinks: [
      { label: "Hamilton Official Catalog", url: "https://www.hamiltonwatch.com/en-int/h69439931-khaki-field-mechanical.html" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Hamilton+Khaki+Field+H69439931" }
    ],
    physicalStores: [
      "Konyalı Saat — Cevahir & İstinyePark, Istanbul",
      "Saat & Saat Flagship — Nişantaşı & Zorlu Center, Istanbul"
    ],
    visualTheme: {
      dialColor: "#1A1D20",
      caseColor: "#94A3B8",
      accentColor: "#D4A373",
      caseShape: "round"
    }
  },
  {
    id: "smiths-everest-prs25",
    image: "img/watches/12.jpg",
    brand: "Smiths",
    model: "Everest PRS-25",
    reference: "PRS-25-BLK",
    year: 2018,
    archetype: "field",
    tags: ["rugged", "waterproof", "heritage-icon", "office"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$520",
    caseSize: "compact",
    specs: {
      caseDiameter: "36mm",
      lugToLug: "43.5mm",
      waterResistance: "100m (10 ATM)",
      crystal: "Hi-Dome Sapphire Crystal",
      caliber: "Miyota 9039 High-Beat Automatic (28,800 vph)",
      strap: "20mm Tapered 316L Solid-Link Oyster Bracelet"
    },
    history: "In May 1953, Sir Edmund Hillary carried a British-made Smiths Deluxe A409 to the summit of Mount Everest—the watch now resides in the Clockmakers' Museum in London. Revived by Sheffield-based Timefactors, the PRS-25 honors that expedition heritage with classic 36mm proportions, 3-6-9 explorer numerals, and a 20,000 A/m antimagnetic cage.",
    matchReason: "Built for vintage-proportioned mountaineering purists who want true 36mm 1950s expedition heritage backed by modern 100m screw-down reliability.",
    onlineLinks: [
      { label: "Timefactors Smiths Official", url: "https://www.timefactors.com/collections/smiths/products/smiths-everest-prs-25-36mm-black-dial" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Smiths+Everest+PRS-25" }
    ],
    physicalStores: [
      "Timefactors Direct Atelier — Sheffield, United Kingdom",
      "Çukurcuma Vintage & Heritage Horology Gallery — Beyoğlu, Istanbul"
    ],
    visualTheme: {
      dialColor: "#0F172A",
      caseColor: "#E2E8F0",
      accentColor: "#F8FAFC",
      caseShape: "round"
    }
  },
  {
    id: "boldr-venture-carbon-black",
    image: "img/watches/13.jpg",
    brand: "BOLDR Supply Co.",
    model: "Venture Carbon Black",
    reference: "BLD-VEN-CB",
    year: 2020,
    archetype: "field",
    tags: ["rugged", "waterproof", "daily-beater", "lightweight-titanium"],
    movement: "automatic",
    budgetTier: "entry",
    priceDisplay: "$299",
    caseSize: "balanced",
    specs: {
      caseDiameter: "38mm",
      lugToLug: "44mm",
      waterResistance: "200m (20 ATM)",
      crystal: "Flat Sapphire Crystal with AR Coating",
      caliber: "SII NH35A Automatic",
      strap: "20mm Nylon NATO Strap with Titanium Buckles"
    },
    history: "Engineered in Singapore for extreme outdoor use, the BOLDR Venture reimagines the classic military field watch in solid, ultra-lightweight matte Grade 2 Titanium. Its angular tonneau-inspired case and 4 o'clock screw-down crown deliver full 200-meter dive-grade water resistance without biting into the back of the wrist during climbs.",
    matchReason: "Rewards active outdoorsmen and trail runners who need featherweight titanium ergonomics paired with 200m waterproof toughness at an accessible entry point.",
    onlineLinks: [
      { label: "BOLDR Supply Co. Official", url: "https://www.boldrsupply.co/products/venture-carbon-black" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Boldr+Venture" }
    ],
    physicalStores: [
      "BOLDR Flagship — Singapore",
      "Karaköy Outdoor & Horology Outpost — Istanbul"
    ],
    visualTheme: {
      dialColor: "#111827",
      caseColor: "#64748B",
      accentColor: "#F97316",
      caseShape: "tonneau"
    }
  },
  {
    id: "sinn-556-i",
    image: "img/watches/14.jpg",
    brand: "Sinn Spezialuhren",
    model: "556 I",
    reference: "556.010",
    year: 2008,
    archetype: "field",
    tags: ["rugged", "waterproof", "office", "minimalist"],
    movement: "automatic",
    budgetTier: "luxury",
    priceDisplay: "$1,580",
    caseSize: "balanced",
    specs: {
      caseDiameter: "38.5mm",
      lugToLug: "45.5mm",
      waterResistance: "200m (20 ATM) + Low Pressure Resistant",
      crystal: "Sapphire Crystal (Front & Exhibition Back)",
      caliber: "Sellita SW200-1 Top Grade Automatic",
      strap: "20mm Satinized Solid H-Link Stainless Steel Bracelet"
    },
    history: "Founded in Frankfurt am Main in 1961 by blind-flying instructor Helmut Sinn, Sinn Spezialuhren builds pilot and instrument watches to DIN German industrial standards. The 556 I translates cockpit instrument clarity into a glossy jet-black dial with crisp white baton markers, certified for both 20-bar diving depth and high-altitude cockpit decompression.",
    matchReason: "The definitive 'one-watch collection' for engineers and pragmatists who demand German cockpit legibility that transitions seamlessly from field duty to boardroom tailoring.",
    onlineLinks: [
      { label: "Sinn Spezialuhren Frankfurt", url: "https://www.sinn.de/en/Modell/556_I.htm" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Sinn+556+I" }
    ],
    physicalStores: [
      "Sinn Römerberg Boutique — Frankfurt am Main, Germany",
      "Abt Saat Authorized German Watch Specialist — Nişantaşı, Istanbul"
    ],
    visualTheme: {
      dialColor: "#05070A",
      caseColor: "#CBD5E1",
      accentColor: "#FFFFFF",
      caseShape: "round"
    }
  },
  {
    id: "vaer-c5-field-black",
    image: "img/watches/15.jpg",
    brand: "Vaer",
    model: "C5 Field Black Solar 40mm",
    reference: "VR-C5-SOLAR",
    year: 2019,
    archetype: "field",
    tags: ["rugged", "waterproof", "daily-beater", "grab-and-go"],
    movement: "quartz",
    budgetTier: "entry",
    priceDisplay: "$259",
    caseSize: "balanced",
    specs: {
      caseDiameter: "40mm",
      lugToLug: "48mm",
      waterResistance: "100m (10 ATM) Screw-Down Crown",
      crystal: "Single-Domed Sapphire Crystal",
      caliber: "Epson VS42 Solar-Powered Quartz (6-Month Reserve)",
      strap: "20mm Quick-Release FKM Tropik Rubber + Khaki Nylon"
    },
    history: "Founded by ocean surfers Ryan Torres and Reagan Cook in Venice, California, Vaer was created to bridge the gap between vintage military field watch styling and surf-ready ocean durability. Assembled in the USA, the C5 Solar harnesses any light source through a semi-translucent matte dial to run perpetually without battery replacements.",
    matchReason: "Matched for low-maintenance coastal adventurers who want classic mid-century field typography with zero-worry solar autonomy and ocean-proof sealing.",
    onlineLinks: [
      { label: "Vaer Watches Official", url: "https://www.vaerwatches.com/products/c5-field-black-40mm-usa-solar" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Vaer+C5+Field" }
    ],
    physicalStores: [
      "Vaer Flagship Studio — Venice Beach, California",
      "Bebek Coastal Lifestyle & Watch Concept — Beşiktaş, Istanbul"
    ],
    visualTheme: {
      dialColor: "#141A24",
      caseColor: "#D1D5DB",
      accentColor: "#EAB308",
      caseShape: "round"
    }
  },
  {
    id: "tudor-ranger-m79950",
    image: "img/watches/16.jpg",
    brand: "Tudor",
    model: "Ranger",
    reference: "M79950-0001",
    year: 2022,
    archetype: "field",
    tags: ["rugged", "waterproof", "travel", "heritage-icon"],
    movement: "automatic",
    budgetTier: "luxury",
    priceDisplay: "$3,225",
    caseSize: "balanced",
    specs: {
      caseDiameter: "39mm",
      lugToLug: "47.7mm",
      waterResistance: "100m (10 ATM)",
      crystal: "Domed Sapphire Crystal",
      caliber: "Tudor Manufacture Calibre MT5402 (COSC, 70-Hr Reserve)",
      strap: "20mm Satin-Brushed 316L Steel Bracelet with T-Fit Clasp"
    },
    history: "Released to mark the 70th anniversary of the 1952 British North Greenland Expedition—where 30 scientists wore Tudor Oyster Prince watches across two years on Arctic ice sheets—the modern Tudor Ranger embodies pure expedition austerity. It houses Tudor's COSC-certified manufacture caliber MT5402 with a silicon balance spring and burgundy-tipped seconds hand.",
    matchReason: "Tailored for collectors seeking lifelong heirloom durability, COSC chronometer accuracy, and understated Arctic expedition pedigree without ostentatious flash.",
    onlineLinks: [
      { label: "Tudor Official Catalog", url: "https://www.tudorwatch.com/en/watches/ranger/m79950-0001" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Tudor+Ranger+79950" }
    ],
    physicalStores: [
      "Rhodium Tudor Authorized Boutique — İstinyePark & Zorlu Center, Istanbul",
      "Konyalı Saat Tudor Salon — Suadiye, Istanbul",
      "Tudor Boutique — Rue du Rhône, Geneva"
    ],
    visualTheme: {
      dialColor: "#16191D",
      caseColor: "#CBD5E1",
      accentColor: "#991B1B",
      caseShape: "round"
    }
  },
  {
    id: "casio-gshock-ga2100-casioak",
    image: "img/watches/17.jpg",
    brand: "Casio G-Shock",
    model: "GA-2100-1A1 'CasiOak'",
    reference: "GA-2100-1A1ER",
    year: 2019,
    archetype: "field",
    tags: ["rugged", "waterproof", "daily-beater", "grab-and-go"],
    movement: "quartz",
    budgetTier: "entry",
    priceDisplay: "$110",
    caseSize: "bold",
    specs: {
      caseDiameter: "45.4mm (11.8mm Slim Profile)",
      lugToLug: "48.5mm",
      waterResistance: "200m (20 ATM) + Carbon Core Guard",
      crystal: "Hardened Mineral Glass",
      caliber: "Casio Module 5611 Ana-Digi Quartz (World Time & Chrono)",
      strap: "Resin Integrated Quick-Release Strap"
    },
    history: "Nicknamed the 'CasiOak' by the horological community for its striking octagonal bezel silhouette, the GA-2100 revolutionized Kikuo Ibe's 1983 original G-Shock philosophy. By embedding the module inside a carbon-fiber-reinforced resin Carbon Core Guard case, Casio created the thinnest G-Shock ever while preserving 200m water and free-fall shock resistance.",
    matchReason: "Matched for urban tacticians and weekend adventurers who want an indestructible, architectural cult icon that shrugs off extreme impact without hesitation.",
    onlineLinks: [
      { label: "G-Shock Official Catalog", url: "https://www.casio.com/intl/watches/gshock/product.GA-2100-1A1/" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Casio+GA-2100-1A1" }
    ],
    physicalStores: [
      "Ersa Saat Casio Boutique — Mall of Istanbul & Kanyon, Istanbul",
      "Konyalı Saat — Akasya & Cevahir, Istanbul"
    ],
    visualTheme: {
      dialColor: "#0A0C10",
      caseColor: "#1E293B",
      accentColor: "#64748B",
      caseShape: "tonneau"
    }
  },
  {
    id: "citizen-promaster-tough",
    image: "img/watches/18.jpg",
    brand: "Citizen",
    model: "Promaster Tough Super Titanium",
    reference: "BN0241-59H",
    year: 2023,
    archetype: "field",
    tags: ["rugged", "waterproof", "daily-beater", "lightweight-titanium"],
    movement: "quartz",
    budgetTier: "mid",
    priceDisplay: "$575",
    caseSize: "bold",
    specs: {
      caseDiameter: "41mm",
      lugToLug: "46.5mm",
      waterResistance: "200m (20 ATM)",
      crystal: "Spherical Anti-Reflective Sapphire Crystal",
      caliber: "Citizen Eco-Drive E168 Solar Quartz",
      strap: "Integrated Super Titanium Bracelet with Duratect Coating"
    },
    history: "Built around a monocoque (one-piece) Super Titanium case with no removable caseback—eliminating a primary point of water ingress—the Citizen Promaster Tough is treated with Citizen's proprietary Duratect surface hardening. Achieving over 1,000 Vickers hardness, it is five times more scratch-resistant than stainless steel while weighing 40% less.",
    matchReason: "Ideal for survivalists and field engineers who prioritize monocoque structural armor, scratch-proof titanium metallurgy, and maintenance-free solar power.",
    onlineLinks: [
      { label: "Citizen Promaster Official", url: "https://www.citizenwatch.com/us/en/product/BN0241-59H.html" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Citizen+Promaster+Tough" }
    ],
    physicalStores: [
      "Arıkan Saat Citizen Authorized Dealer — Zorlu Center & İstinyePark, Istanbul",
      "Citizen Flagship Store — Times Square, New York & Tokyo"
    ],
    visualTheme: {
      dialColor: "#1F2937",
      caseColor: "#9CA3AF",
      accentColor: "#F59E0B",
      caseShape: "round"
    }
  },

  /* ==========================================================================
     ARCHETYPE 3: VINTAGE DRESS & BAUHAUS MINIMALISM ("dress") — 9 WATCHES
     ========================================================================== */
  {
    id: "junghans-max-bill-automatic",
    image: "img/watches/19.jpg",
    brand: "Junghans",
    model: "Max Bill Automatic",
    reference: "27/3500.02",
    year: 1961,
    archetype: "dress",
    tags: ["minimalist", "formal", "office", "heritage-icon"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$1,390",
    caseSize: "balanced",
    specs: {
      caseDiameter: "38mm",
      lugToLug: "40mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Domed Sapphire Crystal with Dual-Sided AR Coating",
      caliber: "Junghans Calibre J800.1 Automatic (ETA 2824-2 Base)",
      strap: "20mm Black Calfskin Leather with Stainless Buckle"
    },
    history: "Designed in 1961 by Swiss architect, sculptor, and Bauhaus Dessau alumnus Max Bill, this Schramberg-made classic remains virtually unchanged over sixty years later. Its ultra-narrow bezel, custom rounded Bauhaus numerals, and short 40mm lug-to-lug footprint embody the modernist principle that form follows function.",
    matchReason: "Matched for architects, academicians, and minimalists who revere authentic Bauhaus lineage and serene typographic balance under a tailored cuff.",
    onlineLinks: [
      { label: "Junghans Germany Official", url: "https://www.junghans.de/en/collection/watches/junghans-max-bill/max-bill-automatic/27350002" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Junghans+Max+Bill+Automatic" }
    ],
    physicalStores: [
      "Tevfik Aydın Saat — Nişantaşı & Kanyon, Istanbul",
      "Abt Saat — Bağdat Caddesi, Istanbul",
      "Junghans Terrassenbau Museum — Schramberg, Germany"
    ],
    visualTheme: {
      dialColor: "#F8F9FA",
      caseColor: "#E2E8F0",
      accentColor: "#0B192C",
      caseShape: "round"
    }
  },
  {
    id: "orient-bambino-v2-cream",
    image: "img/watches/20.jpg",
    brand: "Orient",
    model: "Bambino Version 2 (Cream Dial)",
    reference: "FAC00009N0",
    year: 2016,
    archetype: "dress",
    tags: ["formal", "office", "heritage-icon", "classic-tailoring"],
    movement: "automatic",
    budgetTier: "entry",
    priceDisplay: "$245",
    caseSize: "balanced",
    specs: {
      caseDiameter: "40.5mm",
      lugToLug: "46.8mm",
      waterResistance: "30m (3 ATM)",
      crystal: "High-Domed Mineral Crystal",
      caliber: "Orient In-House Calibre F6724 (Hacking & Hand-Winding)",
      strap: "21mm Dark Brown Embossed Leather Strap"
    },
    history: "Manufactured entirely in-house by Japanese watchmaker Orient (founded in Tokyo in 1950), the Bambino Version 2 is universally celebrated as an entry gateway into fine mechanical dress horology. Its antique cream dial, heat-styled blued Alpha hands, Roman numerals, and railway minute track evoke 1950s Geneva observatory chronometers.",
    matchReason: "Rewards classicists and young professionals seeking an authentic in-house automatic mechanical movement with mid-century charm at an unbeatable value.",
    onlineLinks: [
      { label: "Orient Watch Official", url: "https://www.orientwatchusa.com/collections/orient-bambino" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Orient+Bambino+FAC00009N0" }
    ],
    physicalStores: [
      "Aslan Saat Authorized Orient Dealer — Sirkeci & Nişantaşı, Istanbul",
      "Edip Saat — Kadıköy, Istanbul"
    ],
    visualTheme: {
      dialColor: "#F5EEDC",
      caseColor: "#D1D5DB",
      accentColor: "#1D4ED8",
      caseShape: "round"
    }
  },
  {
    id: "nomos-tangente-38",
    image: "img/watches/21.jpg",
    brand: "NOMOS Glashütte",
    model: "Tangente 38",
    reference: "164",
    year: 1992,
    archetype: "dress",
    tags: ["minimalist", "formal", "tactile-ritual", "heritage-craft"],
    movement: "mechanical",
    budgetTier: "luxury",
    priceDisplay: "$2,140",
    caseSize: "balanced",
    specs: {
      caseDiameter: "37.5mm (6.7mm Ultra-Thin)",
      lugToLug: "47.7mm",
      waterResistance: "30m (3 ATM)",
      crystal: "Sapphire Crystal Glass Front & Exhibition Back",
      caliber: "NOMOS In-House Alpha Manual-Wind (43-Hr Reserve)",
      strap: "19mm Genuine Horween Shell Cordovan Black"
    },
    history: "Launched shortly after the fall of the Berlin Wall when Roland Schwertner founded NOMOS in the historic Saxon watchmaking town of Glashütte, the Tangente is Germany's most awarded modern mechanical watch. At just 6.7mm thin, it houses the in-house Alpha caliber adorned with Glashütte ribbing, tempered blue screws, and a three-quarter plate.",
    matchReason: "Crafted for discerning minimalists and architectural thinkers who desire true Glashütte in-house manufacture prestige inside a razor-thin 6.7mm silhouette.",
    onlineLinks: [
      { label: "NOMOS Glashütte Official", url: "https://nomos-glashuette.com/en/tangente/tangente-38-164" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=NOMOS+Tangente+164" }
    ],
    physicalStores: [
      "Tevfik Aydın Saat NOMOS Authorized Salon — Kanyon, Istanbul",
      "NOMOS Glashütte Kaufhaus — Glashütte, Saxony, Germany"
    ],
    visualTheme: {
      dialColor: "#FFFFFF",
      caseColor: "#E2E8F0",
      accentColor: "#1E40AF",
      caseShape: "round"
    }
  },
  {
    id: "tissot-prx-powermatic-80",
    image: "img/watches/22.jpg",
    brand: "Tissot",
    model: "PRX Powermatic 80",
    reference: "T137.407.11.041.00",
    year: 2021,
    archetype: "dress",
    tags: ["office", "formal", "waterproof", "heritage-icon"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$725",
    caseSize: "balanced",
    specs: {
      caseDiameter: "40mm",
      lugToLug: "44.6mm",
      waterResistance: "100m (10 ATM)",
      crystal: "Scratch-Resistant Sapphire with AR Coating",
      caliber: "Powermatic 80.111 (80-Hr Reserve, Nivachron Hairspring)",
      strap: "Integrated Tapered Brushed 316L Stainless Steel Bracelet"
    },
    history: "Reborn from Tissot's 1978 Seastar integrated-bracelet quartz design, the PRX ('Precise, Robust, and X for 10 Atmospheres') became a global horological sensation. Its tonneau-shaped brushed barrel case flows seamlessly into a single-link satin bracelet, framing an embossed navy waffle-tapestry dial powered by an 80-hour Nivachron movement.",
    matchReason: "Ideal for style-forward executives and versatility seekers who love late-1970s integrated steel sports-dress architecture that works from boardroom to cocktail bar.",
    onlineLinks: [
      { label: "Tissot Official Boutique", url: "https://www.tissotwatches.com/en-en/t1374071104100.html" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Tissot+PRX+Powermatic+80" }
    ],
    physicalStores: [
      "Konyalı Saat & Saat&Saat — İstinyePark, Zorlu Center & Nişantaşı, Istanbul",
      "Tissot Flagship Boutique — Champs-Élysées, Paris"
    ],
    visualTheme: {
      dialColor: "#13294B",
      caseColor: "#CBD5E1",
      accentColor: "#94A3B8",
      caseShape: "tonneau"
    }
  },
  {
    id: "seiko-presage-cocktail-blue-moon",
    image: "img/watches/23.jpg",
    brand: "Seiko",
    model: "Presage Cocktail Time 'Blue Moon'",
    reference: "SRPB41J1",
    year: 2017,
    archetype: "dress",
    tags: ["formal", "office", "classic-tailoring", "conversation-starter"],
    movement: "automatic",
    budgetTier: "entry",
    priceDisplay: "$450",
    caseSize: "balanced",
    specs: {
      caseDiameter: "40.5mm",
      lugToLug: "47.5mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Box-Shaped Hardlex Crystal",
      caliber: "Seiko 4R35 Automatic (41-Hr Reserve)",
      strap: "20mm Polished 5-Row Stainless Steel Bracelet"
    },
    history: "Developed in collaboration with Hisashi Kishi, Head Bartender of Star Bar in Tokyo's Ginza district and winner of the International Bar Association World Championship, the Presage Cocktail Time celebrates Japanese cocktail culture. Its deep blue sunray guilloché dial is finished with seven coats of gloss lacquer to shimmer like glassware under dim bar lighting.",
    matchReason: "Matched for evening conversationalists and sartorial enthusiasts who appreciate dramatic dial texture and Tokyo cocktail lounge sophistication.",
    onlineLinks: [
      { label: "Seiko Presage Official", url: "https://www.seikowatches.com/global-en/products/presage/srpb41j1" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Seiko+Presage+SRPB41" }
    ],
    physicalStores: [
      "Aydın Saat Seiko Salon — Zorlu Center & Akasya, Istanbul",
      "Konyalı Saat — Nişantaşı, Istanbul"
    ],
    visualTheme: {
      dialColor: "#0D2B52",
      caseColor: "#E2E8F0",
      accentColor: "#93C5FD",
      caseShape: "round"
    }
  },
  {
    id: "baltic-mr01-salmon",
    image: "img/watches/24.jpg",
    brand: "Baltic",
    model: "MR01 Salmon",
    reference: "BLT-MR01-SAL",
    year: 2021,
    archetype: "dress",
    tags: ["formal", "heritage-craft", "classic-tailoring", "conversation-starter"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$630",
    caseSize: "compact",
    specs: {
      caseDiameter: "36mm",
      lugToLug: "44mm",
      waterResistance: "30m (3 ATM)",
      crystal: "High-Domed Hesalite Glass",
      caliber: "Hangzhou 5000A Micro-Rotor Automatic (42-Hr Reserve)",
      strap: "20mm Dark Blue Italian Saffiano Calfskin"
    },
    history: "Founded in Paris by Etienne Malec after discovering his late father's horological photo journals, Baltic stunned the collecting world with the MR01. Combining a grained salmon dial, applied Breguet numerals, an off-center sub-seconds register at 7 o'clock, and a visible gold-plated micro-rotor movement, it channels 1940s Patek Philippe Calatrava elegance.",
    matchReason: "Tailored for neo-vintage romantics who adore 36mm mid-century proportions, Breguet numerals, and the rare mechanical spectacle of a planetary micro-rotor.",
    onlineLinks: [
      { label: "Baltic Watches Paris", url: "https://baltic-watches.com/en/products/mr01-salmon" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Baltic+MR01+Salmon" }
    ],
    physicalStores: [
      "Baltic Paris Showroom — Rue de Turenne, Le Marais, Paris",
      "Baltic London Showroom — Marylebone, London"
    ],
    visualTheme: {
      dialColor: "#D98A6C",
      caseColor: "#E5E7EB",
      accentColor: "#0B192C",
      caseShape: "round"
    }
  },
  {
    id: "cartier-tank-must-large",
    image: "img/watches/25.jpg",
    brand: "Cartier",
    model: "Tank Must Large",
    reference: "WSTA0041",
    year: 2021,
    archetype: "dress",
    tags: ["formal", "minimalist", "heritage-icon", "classic-tailoring"],
    movement: "quartz",
    budgetTier: "luxury",
    priceDisplay: "$3,300",
    caseSize: "compact",
    specs: {
      caseDiameter: "33.7mm x 25.5mm (6.6mm Thin)",
      lugToLug: "33.7mm",
      waterResistance: "30m (3 ATM)",
      crystal: "Sapphire Crystal",
      caliber: "Cartier High-Autonomy Swiss Quartz (8-Year Battery)",
      strap: "Interchangeable Black Grained Calfskin Strap"
    },
    history: "Sketched by Louis Cartier in 1917 after viewing the top-down silhouette of Renault FT-17 tanks on the Western Front, the Cartier Tank integrated the lugs seamlessly into vertical brancards. Worn by Andy Warhol, Yves Saint Laurent, and Muhammad Ali, the Tank Must remains the undisputed benchmark of Art Deco rectangular dress horology.",
    matchReason: "Matched for cultural tastemakers and black-tie purists who understand that timeless geometric proportion trumps oversized mechanical complications.",
    onlineLinks: [
      { label: "Cartier Official Maison", url: "https://www.cartier.com/en-us/watches/collections/tank/tank-must-watch-CRWSTA0041.html" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Cartier+Tank+Must+WSTA0041" }
    ],
    physicalStores: [
      "Cartier Istanbul Boutique — İstinyePark & Nişantaşı Abdi İpekçi, Istanbul",
      "Cartier Historic Flagship — 13 Rue de la Paix, Paris"
    ],
    visualTheme: {
      dialColor: "#F9FAFB",
      caseColor: "#E2E8F0",
      accentColor: "#1D4ED8",
      caseShape: "square"
    }
  },
  {
    id: "frederique-constant-carree-auto",
    image: "img/watches/26.jpg",
    brand: "Frederique Constant",
    model: "Classics Carrée Automatic",
    reference: "FC-303N4C6",
    year: 2022,
    archetype: "dress",
    tags: ["formal", "office", "classic-tailoring", "heritage-craft"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$1,195",
    caseSize: "compact",
    specs: {
      caseDiameter: "30.4mm x 33.3mm",
      lugToLug: "42mm",
      waterResistance: "30m (3 ATM)",
      crystal: "Convex Anti-Reflective Sapphire Crystal",
      caliber: "FC-303 Swiss Automatic (38-Hr Power Reserve)",
      strap: "22mm Navy Blue Crococalf Embossed Leather"
    },
    history: "Produced in Plan-les-Ouates, Geneva, the Frederique Constant Classics Carrée channels the Roaring Twenties Art Deco aesthetic with a stepped rectangular case. Its rich navy dial combines a central herringbone guilloché pattern with a sector minute track and applied silver baton markers.",
    matchReason: "Ideal for executives and classic tailoring devotees who want an authentic Geneva-made rectangular mechanical dress watch at an accessible mid-tier valuation.",
    onlineLinks: [
      { label: "Frederique Constant Geneva", url: "https://frederiqueconstant.com/watches/collection/men/men_classics/men_classics_carree-automatic/fc-303n4c6/" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Frederique+Constant+Carree+Automatic" }
    ],
    physicalStores: [
      "Konyalı Saat & Edip Saat — İstinyePark & Bağdat Caddesi, Istanbul",
      "Frederique Constant Manufacture — Plan-les-Ouates, Geneva"
    ],
    visualTheme: {
      dialColor: "#0B192C",
      caseColor: "#E2E8F0",
      accentColor: "#C5A059",
      caseShape: "square"
    }
  },
  {
    id: "longines-heritage-classic-sector",
    image: "img/watches/27.jpg",
    brand: "Longines",
    model: "Heritage Classic Sector",
    reference: "L2.828.4.73.0",
    year: 2019,
    archetype: "dress",
    tags: ["formal", "heritage-icon", "office", "minimalist"],
    movement: "automatic",
    budgetTier: "luxury",
    priceDisplay: "$2,400",
    caseSize: "balanced",
    specs: {
      caseDiameter: "38.5mm",
      lugToLug: "47mm",
      waterResistance: "30m (3 ATM)",
      crystal: "Box Sapphire Crystal with Multi-Layer AR Coating",
      caliber: "Longines Exclusive Calibre L893.5 (Silicon Balance, 72-Hr Reserve)",
      strap: "19mm Blue-Grey Matte Calfskin Leather"
    },
    history: "Faithfully re-created from a 1934 archival specimen stored in the Longines Museum in Saint-Imier, Switzerland, the Heritage Classic features a two-tone silvered sector dial. An opaline central disc intersects a circular-brushed chapter ring divided by sharp crosshairs, housing Longines' antimagnetic silicon-hairspring L893 caliber.",
    matchReason: "Matched for historians and quiet-luxury collectors who appreciate 1930s Scientific Sector dial precision paired with a modern 72-hour silicon balance spring.",
    onlineLinks: [
      { label: "Longines Saint-Imier Official", url: "https://www.longines.com/en-us/p/watch-longines-heritage-classic-l2-828-4-73-0" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Longines+Heritage+Classic+Sector+L2.828.4.73.0" }
    ],
    physicalStores: [
      "Longines Boutique & Rotap Saat — İstinyePark & Zorlu Center, Istanbul",
      "Konyalı Saat — Nişantaşı, Istanbul",
      "Longines Museum & Flagship — Saint-Imier, Switzerland"
    ],
    visualTheme: {
      dialColor: "#E5E7EB",
      caseColor: "#CBD5E1",
      accentColor: "#1E3A8A",
      caseShape: "round"
    }
  },

  /* ==========================================================================
     ARCHETYPE 4: HERITAGE DIVERS & SPACE CHRONOGRAPHS ("tool") — 9 WATCHES
     ========================================================================== */
  {
    id: "baltic-aquascaphe-classic",
    image: "img/watches/28.jpg",
    brand: "Baltic",
    model: "Aquascaphe Classic Blue Gilt",
    reference: "BLT-AQUA-BG",
    year: 2018,
    archetype: "tool",
    tags: ["waterproof", "rugged", "heritage-icon", "office"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$690",
    caseSize: "balanced",
    specs: {
      caseDiameter: "39mm",
      lugToLug: "47mm",
      waterResistance: "200m (20 ATM)",
      crystal: "Double-Domed Sapphire Crystal",
      caliber: "Miyota 9039 No-Date Automatic (42-Hr Reserve)",
      strap: "20mm Stainless Steel Beads-of-Rice Bracelet"
    },
    history: "Inspired by 1950s skin-diver watches worn by early pioneers of recreational SCUBA diving, the Baltic Aquascaphe eschews bulky crown guards for a sleek 39mm profile with drilled lugs. Its scratch-resistant sapphire bezel insert mimics the warm depth of vintage Bakelite bezels while delivering full 200-meter saturation capability.",
    matchReason: "Tailored for enthusiasts who want genuine 200m dive capability inside a refined 39mm neo-vintage silhouette that slips effortlessly under a shirt cuff.",
    onlineLinks: [
      { label: "Baltic Watches Paris", url: "https://baltic-watches.com/en/products/aquascaphe-blue-gilt" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Baltic+Aquascaphe+Blue+Gilt" }
    ],
    physicalStores: [
      "Baltic Paris Showroom — Le Marais, Paris",
      "Baltic London Showroom — Marylebone, London"
    ],
    visualTheme: {
      dialColor: "#0B192C",
      caseColor: "#CBD5E1",
      accentColor: "#C5A059",
      caseShape: "round"
    }
  },
  {
    id: "bulova-lunar-pilot-43",
    image: "img/watches/29.jpg",
    brand: "Bulova",
    model: "Archive Series Lunar Pilot 43.5mm",
    reference: "96K111",
    year: 2023,
    archetype: "tool",
    tags: ["heritage-icon", "conversation-starter", "rugged", "precision-chrono"],
    movement: "quartz",
    budgetTier: "mid",
    priceDisplay: "$895",
    caseSize: "bold",
    specs: {
      caseDiameter: "43.5mm",
      lugToLug: "51mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Flat Sapphire Crystal with Anti-Reflective Coating",
      caliber: "Bulova NP20 High-Precision 262 kHz Quartz Chronograph",
      strap: "20mm 3-Link Brushed Steel Bracelet + Leather NATO"
    },
    history: "On August 2, 1971, during the Apollo 15 mission, Commander Dave Scott's standard-issue chronograph crystal popped off on the Moon, prompting him to strap his backup Bulova prototype over his spacesuit for the final lunar EVA. The modern 43.5mm Lunar Pilot houses Bulova's proprietary 262 kHz high-frequency oscillator—vibrating eight times faster than standard quartz for a smooth sweeping chronograph hand.",
    matchReason: "Matched for aerospace history buffs and precision engineers who want documented lunar surface pedigree with accuracy within seconds per year.",
    onlineLinks: [
      { label: "Bulova Archive Official", url: "https://www.bulova.com/us/en/product/96K111.html" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Bulova+Lunar+Pilot+96K111" }
    ],
    physicalStores: [
      "Ersa Saat & Konyalı Saat — İstinyePark & Akasya, Istanbul",
      "Bulova Empire State Showroom — New York City"
    ],
    visualTheme: {
      dialColor: "#0A0E17",
      caseColor: "#E2E8F0",
      accentColor: "#F8FAFC",
      caseShape: "tonneau"
    }
  },
  {
    id: "vostok-amphibia-420059",
    image: "img/watches/30.jpg",
    brand: "Vostok",
    model: "Amphibia 420059 'Scuba Dude'",
    reference: "420059",
    year: 1967,
    archetype: "tool",
    tags: ["waterproof", "rugged", "conversation-starter", "daily-beater"],
    movement: "automatic",
    budgetTier: "entry",
    priceDisplay: "$120",
    caseSize: "balanced",
    specs: {
      caseDiameter: "39mm",
      lugToLug: "46mm",
      waterResistance: "200m (20 ATM)",
      crystal: "3mm Thick Compression-Sealing Acrylic Dome",
      caliber: "Vostok In-House 2416B 31-Jewel Automatic",
      strap: "18mm Stainless Steel Bracelet (Mod-Friendly)"
    },
    history: "Commissioned in 1967 for Soviet Navy combat divers by designers Mikhail Novikov and Vera Belova at the Chistopol Watch Factory, the Vostok Amphibia solved deep-sea pressure using physics rather than brute force. Its two-piece bayonet caseback and 3mm acrylic crystal actively compress and seal tighter as external water pressure increases.",
    matchReason: "Rewards mechanical purists and cult-history collectors who appreciate ingenious compression-seal physics and an indestructible in-house automatic caliber.",
    onlineLinks: [
      { label: "Meranom Vostok Catalog", url: "https://meranom.com/en/amphibian-classic/420/vostok-watch-amphibian-classic-420059.html" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Vostok+Amphibia+420059" }
    ],
    physicalStores: [
      "Sirkeci Şah-As Han Vintage & Mechanical Watch Arcade — Fatih, Istanbul",
      "Kadıköy Antika Çarşısı Horology Dealer — Istanbul"
    ],
    visualTheme: {
      dialColor: "#0E7490",
      caseColor: "#D1D5DB",
      accentColor: "#EF4444",
      caseShape: "round"
    }
  },
  {
    id: "lorier-neptune-series-iv",
    image: "img/watches/31.jpg",
    brand: "Lorier",
    model: "Neptune Series IV",
    reference: "LR-NEP-S4",
    year: 2022,
    archetype: "tool",
    tags: ["waterproof", "rugged", "heritage-icon", "office"],
    movement: "automatic",
    budgetTier: "entry",
    priceDisplay: "$499",
    caseSize: "balanced",
    specs: {
      caseDiameter: "39mm",
      lugToLug: "46mm",
      waterResistance: "200m (20 ATM)",
      crystal: "Dome Hesalite Crystal (Includes Polywatch Tube)",
      caliber: "Miyota 90S5 No-Date Automatic (28,800 vph)",
      strap: "20mm Flat-Link 316L Stainless Steel Bracelet"
    },
    history: "Founded in New York by former middle-school teachers Lorenzo and Lauren Ortega, Lorier captures the golden age of late-1950s underwater exploration. The Neptune Series IV features broad-arrow hands, a grippy 120-click roulette bezel, and an authentic warm Hesalite dome crystal that distorts light just like mid-century Bond divers.",
    matchReason: "Matched for golden-era cinema and diving nostalgists who love the warm optical glow of a domed crystal paired with modern 200m reliability.",
    onlineLinks: [
      { label: "Lorier New York Official", url: "https://www.lorierwatches.com/products/neptune-siv" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Lorier+Neptune" }
    ],
    physicalStores: [
      "Lorier Design Studio — New York City, NY",
      "Grand Central Watch — 45th St, New York"
    ],
    visualTheme: {
      dialColor: "#0B1320",
      caseColor: "#CBD5E1",
      accentColor: "#E5C158",
      caseShape: "round"
    }
  },
  {
    id: "seiko-speedtimer-ssc813",
    image: "img/watches/32.jpg",
    brand: "Seiko",
    model: "Prospex Speedtimer Solar 'Seitona'",
    reference: "SSC813P1",
    year: 2021,
    archetype: "tool",
    tags: ["precision-chrono", "office", "daily-beater", "grab-and-go"],
    movement: "quartz",
    budgetTier: "mid",
    priceDisplay: "$675",
    caseSize: "balanced",
    specs: {
      caseDiameter: "39mm",
      lugToLug: "45.5mm",
      waterResistance: "100m (10 ATM)",
      crystal: "Curved Sapphire Crystal with Anti-Reflective Coating",
      caliber: "Seiko V192 Solar Chronograph (6-Month Power Reserve)",
      strap: "20mm Brushed Three-Link Stainless Steel Bracelet"
    },
    history: "Honoring Seiko's 1969 Speedtimer—one of the world's very first automatic column-wheel chronographs—the SSC813 earned the affectionate nickname 'Seitona' for its high-contrast white-and-black panda dial and tachymeter bezel. Its three dark sub-registers conceal solar cells that charge the V192 chronograph caliber with any natural or indoor light.",
    matchReason: "Perfected for motorsport enthusiasts and daily commuters who want compact 39mm panda-chronograph proportions with solar grab-and-go precision.",
    onlineLinks: [
      { label: "Seiko Prospex Official", url: "https://www.seikowatches.com/global-en/products/prospex/ssc813" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Seiko+Speedtimer+SSC813" }
    ],
    physicalStores: [
      "Aydın Saat Seiko Boutique — Zorlu Center & Akasya, Istanbul",
      "Konyalı Saat — İstinyePark & Bağdat Caddesi, Istanbul"
    ],
    visualTheme: {
      dialColor: "#F8FAFC",
      caseColor: "#1E293B",
      accentColor: "#0B192C",
      caseShape: "round"
    }
  },
  {
    id: "doxa-sub-200-professional",
    image: "img/watches/33.jpg",
    brand: "DOXA",
    model: "SUB 200 Professional",
    reference: "799.10.351.10",
    year: 2019,
    archetype: "tool",
    tags: ["waterproof", "rugged", "conversation-starter", "heritage-icon"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$1,090",
    caseSize: "bold",
    specs: {
      caseDiameter: "42mm",
      lugToLug: "46mm",
      waterResistance: "200m (20 ATM)",
      crystal: "Glass-Box Domed Sapphire Crystal",
      caliber: "Sellita SW200-1 Swiss Automatic (28,800 vph)",
      strap: "19mm Iconic DOXA Stainless Steel Beads-of-Rice Bracelet"
    },
    history: "In 1967, Swiss watchmaker DOXA tested dials in Lake Neuchâtel and discovered that bright orange remained the most legible color at 30 meters underwater, earning the endorsement of Jacques-Yves Cousteau's U.S. Divers company. The SUB 200 pairs that legendary 'Professional' orange dial and signature beads-of-rice bracelet with a versatile 42mm case and short 46mm lug-to-lug.",
    matchReason: "Built for marine adventurers and bold color enthusiasts who want authentic Jacques Cousteau diving heritage on one of horology's most comfortable bracelets.",
    onlineLinks: [
      { label: "DOXA Watches Switzerland", url: "https://doxawatches.com/products/sub-200-professional" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Doxa+Sub+200+Professional" }
    ],
    physicalStores: [
      "DOXA Authorized Boutique — Biel/Bienne & Geneva, Switzerland",
      "Nişantaşı Luxury Dive & Sports Watch Gallery — Istanbul"
    ],
    visualTheme: {
      dialColor: "#EA580C",
      caseColor: "#CBD5E1",
      accentColor: "#0B192C",
      caseShape: "round"
    }
  },
  {
    id: "omega-speedmaster-moonwatch",
    image: "img/watches/34.jpg",
    brand: "Omega",
    model: "Speedmaster Professional Moonwatch",
    reference: "310.30.42.50.01.001",
    year: 2021,
    archetype: "tool",
    tags: ["heritage-icon", "precision-chrono", "tactile-ritual", "formal"],
    movement: "mechanical",
    budgetTier: "luxury",
    priceDisplay: "$7,000",
    caseSize: "bold",
    specs: {
      caseDiameter: "42mm",
      lugToLug: "47.5mm",
      waterResistance: "50m (5 ATM)",
      crystal: "Domed Hesalite Crystal with Engraved Omega Logo",
      caliber: "Omega Co-Axial Master Chronometer Calibre 3861 (Manual)",
      strap: "20mm Five-Arched-Links-Per-Row Brushed Steel Bracelet"
    },
    history: "Originally introduced in 1957 for auto racing before surviving NASA's brutal 1965 thermal, vacuum, and shock torture tests, the Omega Speedmaster Professional became the first watch worn on the Moon during Apollo 11 in July 1969. The current reference pairs the flight-qualified shatterproof Hesalite crystal and step dial with the 15,000-gauss antimagnetic Co-Axial Master Chronometer Calibre 3861.",
    matchReason: "The ultimate grail chronograph for collectors who revere human spaceflight history, Master Chronometer engineering, and daily hand-wound ritual.",
    onlineLinks: [
      { label: "Omega Official Boutique", url: "https://www.omegawatches.com/watch-omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425001001" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Omega+Speedmaster+310.30.42.50.01.001" }
    ],
    physicalStores: [
      "Omega Flagship Boutique — İstinyePark & Nişantaşı Abdi İpekçi, Istanbul",
      "Rotap Saat Authorized Omega Salon — Zorlu Center, Istanbul",
      "Omega Museum & Flagship — Biel/Bienne, Switzerland"
    ],
    visualTheme: {
      dialColor: "#0B0F17",
      caseColor: "#E2E8F0",
      accentColor: "#F8FAFC",
      caseShape: "round"
    }
  },
  {
    id: "orient-kamasu-green",
    image: "img/watches/35.jpg",
    brand: "Orient",
    model: "Kamasu Diver (Teal Green)",
    reference: "RA-AA0004E19B",
    year: 2019,
    archetype: "tool",
    tags: ["waterproof", "rugged", "daily-beater", "office"],
    movement: "automatic",
    budgetTier: "entry",
    priceDisplay: "$295",
    caseSize: "bold",
    specs: {
      caseDiameter: "41.8mm",
      lugToLug: "46.8mm",
      waterResistance: "200m (20 ATM)",
      crystal: "Scratch-Resistant Sapphire Crystal",
      caliber: "Orient In-House Calibre F6922 Automatic (Day-Date)",
      strap: "22mm Brushed Stainless Steel Oyster Bracelet"
    },
    history: "Named after the Japanese word for the barracuda ('Kamasu') due to its sharp triangular 12 o'clock marker and fierce arrow-shaped hands, this Orient diver stands out for offering both a sapphire crystal and an in-house Japanese automatic movement under $300. Its deep abyssal teal-green sunray dial shifts from nearly black indoors to vibrant emerald in sunlight.",
    matchReason: "Matched for pragmatic mechanical enthusiasts who want an uncompromising 200m sapphire-equipped automatic desk-and-ocean diver without overpaying.",
    onlineLinks: [
      { label: "Orient Watch Official", url: "https://www.orientwatchusa.com/collections/sport/products/ra-aa0004e19a" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Orient+Kamasu+RA-AA0004E" }
    ],
    physicalStores: [
      "Aslan Saat Orient Showroom — Sirkeci & Nişantaşı, Istanbul",
      "Edip Saat — Bağdat Caddesi, Kadıköy, Istanbul"
    ],
    visualTheme: {
      dialColor: "#0F3D3E",
      caseColor: "#CBD5E1",
      accentColor: "#C5A059",
      caseShape: "round"
    }
  },
  {
    id: "certina-ds-ph200m",
    image: "img/watches/36.jpg",
    brand: "Certina",
    model: "DS PH200M Powermatic 80",
    reference: "C036.407.16.050.00",
    year: 2018,
    archetype: "tool",
    tags: ["waterproof", "rugged", "heritage-icon", "travel"],
    movement: "automatic",
    budgetTier: "mid",
    priceDisplay: "$960",
    caseSize: "bold",
    specs: {
      caseDiameter: "42.8mm",
      lugToLug: "51.8mm",
      waterResistance: "200m (20 ATM) + DS Double Security Shock System",
      crystal: "Domed Hesalite with NEX Scratchguard Coating",
      caliber: "ETA Powermatic 80.111 (80-Hr Power Reserve)",
      strap: "20mm Brown Calfskin + Blue/Black NATO Strap Included"
    },
    history: "In 1969, four aquanauts lived for 60 days inside the underwater habitat Tektite I on the ocean floor off the U.S. Virgin Islands wearing the original Certina DS-2 Super PH500M and PH200M. The modern reissue retains Certina's legendary 1959 'DS' (Double Security) internal floating rubber O-ring shock mount and solid embossed sea-turtle caseback.",
    matchReason: "Rewards marine historians and rugged tool-watch collectors who value double-gasket shock absorption, red crosshair dials, and 80-hour Swiss autonomy.",
    onlineLinks: [
      { label: "Certina Swiss Timepieces", url: "https://www.certina.com/en/watch/ds-ph200m/c0364071605000" },
      { label: "Chrono24 Market Listings", url: "https://www.chrono24.com/search/index.htm?query=Certina+DS+PH200M" }
    ],
    physicalStores: [
      "Saat & Saat & Konyalı Saat — İstinyePark & Zorlu Center, Istanbul",
      "Certina Heritage Salon — Le Locle & Zurich, Switzerland"
    ],
    visualTheme: {
      dialColor: "#111827",
      caseColor: "#D1D5DB",
      accentColor: "#DC2626",
      caseShape: "round"
    }
  }
];
