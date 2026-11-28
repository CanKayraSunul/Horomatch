/**
 * HoroMatch — Interactive Horological Engine & UI Controller
 *
 * Key Modules:
 *   0. CREATOR_SOCIAL_LINKS     - Single source of truth for Can Kayra Sunul's personal links
 *   1. initMobileNavigation()   - Responsive mobile hamburger menu toggle
 *   2. initLiveHeroClock()      - Real-time synchronized SVG watch hands & digital readout
 *   3. initSearch()             - Live navbar search dropdown (Watches + Site Topics)
 *   4. initWatchMatcher()       - 3-Layer (7-Question) adaptive quiz controller
 *   5. calculateMatches()       - Weighted scoring algorithm evaluating all 36 watches
 *   6. renderWatchSchematic()   - Bespoke SVG watch illustration generator using visualTheme
 *   7. renderResults()          - Renders #1 Best Match dossier + 2 interactive Runners-Up
 *   8. initContactForm()        - Contact form validation & inline dispatch feedback
 *   9. initHorologyAccordion()  - Interactive Horology 101 technical glossary
 *  10. renderComplicationExamples() - Live complications guide linked to WATCH_DATABASE
 */

/**
 * Creator's official personal social profile & project contact links (Can Kayra Sunul).
 */
const CREATOR_SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/can-kayra-sunul-b92645324",
  instagram: "https://www.instagram.com/can_kayras/",
  email: "mailto:contacthoromatch@gmail.com"
};

document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initLiveHeroClock();
  initSearch();

  // Initialize the 3-Layer Adaptive Matcher if we are on finder.html
  if (document.getElementById('quiz-container')) {
    initWatchMatcher();
  }

  // Initialize Contact Form validation if we are on contact.html
  if (document.getElementById('horomatch-contact-form')) {
    initContactForm();
  }

  // Initialize Horology 101 Accordion & Complications Guide if we are on horology.html
  if (document.getElementById('horology-accordion')) {
    initHorologyAccordion();
  }
  if (document.getElementById('complications-ledger-grid')) {
    renderComplicationExamples();
  }
  if (document.getElementById('horobox-video-container')) {
    initHorologyVideoFallback();
  }
});

/* ==========================================================================
   1. RESPONSIVE MOBILE NAVIGATION TOGGLE
   ========================================================================== */
/**
 * Initializes the responsive mobile hamburger menu toggle.
 */
function initMobileNavigation() {
  const navbar = document.getElementById('main-navbar');
  const toggleBtn = document.getElementById('mobile-menu-toggle');

  if (!navbar || !toggleBtn) return;

  const toggleIcon = toggleBtn.querySelector('i');

  toggleBtn.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));

    if (toggleIcon) {
      toggleIcon.classList.toggle('fa-bars', !isOpen);
      toggleIcon.classList.toggle('fa-xmark', isOpen);
    }
  });

  const navLinks = navbar.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbar.classList.contains('is-open')) {
        navbar.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        if (toggleIcon) {
          toggleIcon.classList.add('fa-bars');
          toggleIcon.classList.remove('fa-xmark');
        }
      }
    });
  });
}

/* ==========================================================================
   1B. LIVE REAL-TIME SYNCHRONIZED HERO WATCH (index.html)
   ========================================================================== */
/**
 * Synchronizes the 3 central SVG watch hands (#hero-hour-hand, #hero-minute-hand,
 * #hero-second-hand), the skeletonized automatic winding rotor (#hero-auto-rotor),
 * and the Space Mono digital clock readout (#hero-live-clock-text) in index.html
 * with the user's real-time local system clock via new Date().
 *
 * Uses native SVG `transform="rotate(angle 180 180)"` around the exact viewBox
 * center (180, 180) and updates smoothly via requestAnimationFrame.
 */
function initLiveHeroClock() {
  const hourEl = document.getElementById('hero-hour-hand');
  const minuteEl = document.getElementById('hero-minute-hand');
  const secondEl = document.getElementById('hero-second-hand');
  const rotorEl = document.getElementById('hero-auto-rotor');
  const digitalReadout = document.getElementById('hero-live-clock-text');
  const watchSvg = document.querySelector('.schematic-svg');

  // Guard: only execute when the hero watch elements exist on the current page
  if (!hourEl || !minuteEl || !secondEl) return;

  // Kinetic automatic winding rotor state (calm cruising speed + hover wrist-motion boost)
  let rotorAngle = 0;
  let rotorSpeed = 0.25;       // Current angular velocity in degrees per frame
  let targetRotorSpeed = 0.25; // Cruising speed (~15°/sec at 60fps)

  if (watchSvg && rotorEl) {
    watchSvg.addEventListener('mouseenter', () => {
      targetRotorSpeed = 1.15; // Subtle kinetic acceleration on hover
    });
    watchSvg.addEventListener('mouseleave', () => {
      targetRotorSpeed = 0.25; // Smoothly ease back to calm cruising speed
    });
  }

  function tickHeroWatch() {
    const now = new Date();
    const ms = now.getMilliseconds();
    const seconds = now.getSeconds() + ms / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    // Apply native SVG rotate(angle, 180, 180) directly to each hand
    hourEl.setAttribute('transform', `rotate(${hours * 30} 180 180)`);
    minuteEl.setAttribute('transform', `rotate(${minutes * 6} 180 180)`);
    secondEl.setAttribute('transform', `rotate(${seconds * 6} 180 180)`);

    // Smoothly rotate the skeletonized automatic winding rotor around (180, 180)
    if (rotorEl) {
      rotorSpeed += (targetRotorSpeed - rotorSpeed) * 0.04;
      rotorAngle = (rotorAngle + rotorSpeed) % 360;
      rotorEl.setAttribute('transform', `rotate(${rotorAngle} 180 180)`);
    }

    // Update live Space Mono digital readout from the exact same `now` object
    if (digitalReadout) {
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      digitalReadout.textContent = `LOCAL TIME // ${hh}:${mm}:${ss}`;
    }

    requestAnimationFrame(tickHeroWatch);
  }

  requestAnimationFrame(tickHeroWatch);
}

/* ==========================================================================
   2. WORKING NAVBAR SEARCH BAR (WATCH_DATABASE + SITE_SEARCH_INDEX)
   ========================================================================== */

/**
 * Searchable index of site pages, Horology 101 glossary topics, and complications
 * so the navbar search bar acts as a unified command/search bar across HoroMatch.
 */
const SITE_SEARCH_INDEX = [
  // Main Pages & Core Sections
  {
    title: "Interactive Watch Matcher (7-Step Quiz)",
    category: "Page",
    keywords: ["quiz", "matcher", "finder", "test", "recommend", "match", "calibrate", "questions"],
    url: "finder.html"
  },
  {
    title: "Horology Guide & Complications",
    category: "Page",
    keywords: ["horology", "guide", "education", "learn", "watchmaking", "history", "glossary"],
    url: "horology.html"
  },
  {
    title: "3-Layer Adaptive Matching Methodology",
    category: "Page",
    keywords: ["methodology", "how it works", "layers", "algorithm", "scoring", "protocol"],
    url: "index.html#how-it-works"
  },
  {
    title: "Curated Horological Archetypes Catalog",
    category: "Page",
    keywords: ["catalog", "archetypes", "categories", "art", "field", "dress", "tool", "featured"],
    url: "index.html#featured-picks"
  },
  {
    title: "About HoroMatch & Creator (Can Kayra Sunul)",
    category: "Page",
    keywords: ["about", "creator", "founder", "can kayra sunul", "story", "philosophy", "project", "corporate"],
    url: "corporate.html"
  },
  {
    title: "Contact, Watch Suggestions & Feedback",
    category: "Page",
    keywords: ["contact", "feedback", "suggest", "email", "message", "form", "istanbul", "map"],
    url: "contact.html"
  },
  {
    title: "A Brief History of Horology (Timeline)",
    category: "Horology Guide",
    keywords: ["timeline", "history", "pocket watch", "quartz crisis", "1969", "bauhaus", "era", "chronology"],
    url: "horology.html#timeline"
  },

  // Horology 101 Technical Glossary Topics
  {
    title: "Movements: Mechanical vs. Automatic vs. Quartz & Solar",
    category: "Horology 101",
    keywords: ["movement", "mechanical", "manual", "hand-wound", "automatic", "rotor", "quartz", "solar", "meca-quartz", "caliber", "escapement"],
    url: "horology.html#glossary"
  },
  {
    title: "Case Ergonomics: Diameter vs. Lug-to-Lug Fit",
    category: "Horology 101",
    keywords: ["lug-to-lug", "lug", "diameter", "case size", "ergonomics", "wrist fit", "compact", "balanced", "bold", "36mm", "38mm", "40mm"],
    url: "horology.html#glossary"
  },
  {
    title: "Watch Crystals: Sapphire vs. Mineral vs. Hesalite / Acrylic",
    category: "Horology 101",
    keywords: ["crystal", "sapphire", "mineral", "hardlex", "hesalite", "acrylic", "glass", "scratch", "domed", "anti-reflective"],
    url: "horology.html#glossary"
  },
  {
    title: "Water Resistance Ratings: 30m, 50m, 100m & 200m (ATM)",
    category: "Horology 101",
    keywords: ["water resistance", "waterproof", "atm", "bar", "30m", "50m", "100m", "200m", "swimming", "diving", "screw-down crown"],
    url: "horology.html#glossary"
  },

  // Complications Guide
  {
    title: "GMT / Dual-Time Zone Complication",
    category: "Complication",
    keywords: ["gmt", "dual time", "travel", "24-hour", "time zone", "farer lander"],
    url: "horology.html#complications"
  },
  {
    title: "Chronograph Stopwatch & Tachymeter Scale",
    category: "Complication",
    keywords: ["chronograph", "stopwatch", "tachymeter", "pushers", "subdial", "column wheel", "speedmaster", "lunar pilot"],
    url: "horology.html#complications"
  },
  {
    title: "120-Click Unidirectional Rotating Dive Bezel",
    category: "Complication",
    keywords: ["dive bezel", "unidirectional", "bezel", "scuba", "diver", "elapsed time", "aquascaphe"],
    url: "horology.html#complications"
  },
  {
    title: "Single-Hand & Concept Timekeeping Display",
    category: "Complication",
    keywords: ["single-hand", "concept", "jump hour", "kinetic", "meistersinger", "mr jones", "wandering"],
    url: "horology.html#complications"
  },
  {
    title: "Internal Rotating Solar Compass Bezel",
    category: "Complication",
    keywords: ["compass", "internal bezel", "navigation", "alpinist", "mountaineering", "field"],
    url: "horology.html#complications"
  },
  {
    title: "Featured Conversation: Fatih Altaylı & Serdar Oal (Horobox)",
    category: "Horology Guide",
    keywords: ["fatih altayli", "serdar oal", "horobox", "youtube", "video", "interview", "iyi saat nedir", "turkish horology"],
    url: "horology.html#featured-conversation"
  }
];

/**
 * Attaches live search filtering to the navbar search input across all pages.
 * Queries both WATCH_DATABASE (36 watches) and SITE_SEARCH_INDEX (pages,
 * Horology 101 glossary terms, and complications), grouping results under
 * crisp Space Mono headers: "WATCHES" and "PAGES & HOROLOGY GUIDE".
 */
function initSearch() {
  const searchForm = document.querySelector('.nav-search');
  if (!searchForm || typeof WATCH_DATABASE === 'undefined') return;

  const searchInput = searchForm.querySelector('input[type="search"]');
  if (!searchInput) return;

  // Create architectural dropdown container
  const dropdown = document.createElement('div');
  dropdown.className = 'search-dropdown';
  dropdown.setAttribute('role', 'listbox');
  searchForm.appendChild(dropdown);

  // Handle Enter / Form Submit
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;

    const watchMatches = findMatchingWatches(query);
    const siteMatches = findMatchingSiteTopics(query);

    if (watchMatches.length > 0) {
      dropdown.classList.remove('is-visible');
      openWatchDossierFromSearch(watchMatches[0].id);
    } else if (siteMatches.length > 0) {
      dropdown.classList.remove('is-visible');
      window.location.href = siteMatches[0].url;
    } else {
      window.location.href = `finder.html?q=${encodeURIComponent(query)}`;
    }
  });

  // Live filter both WATCH_DATABASE and SITE_SEARCH_INDEX as the user types
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    if (query.length < 1) {
      dropdown.classList.remove('is-visible');
      dropdown.innerHTML = '';
      return;
    }

    const watchMatches = findMatchingWatches(query).slice(0, 5);
    const siteMatches = findMatchingSiteTopics(query).slice(0, 4);

    if (watchMatches.length === 0 && siteMatches.length === 0) {
      dropdown.innerHTML = `<div class="search-empty-state">No matching watches or topics found.</div>`;
      dropdown.classList.add('is-visible');
      return;
    }

    let dropdownHtml = '';

    // Group 1: WATCHES
    if (watchMatches.length > 0) {
      dropdownHtml += `<div class="search-section-header">WATCHES</div>`;
      dropdownHtml += watchMatches
        .map(
          (watch) => `
          <div class="search-result-item" role="option" data-watch-id="${watch.id}">
            <div class="search-item-main">
              <strong>${escapeHtml(watch.brand)} &mdash; ${escapeHtml(watch.model)}</strong>
              <span>REF. ${escapeHtml(watch.reference)} &bull; ${escapeHtml(watch.archetype.toUpperCase())} &bull; ${escapeHtml(watch.specs.caseDiameter)}</span>
            </div>
            <span class="search-item-price">${escapeHtml(watch.priceDisplay)}</span>
          </div>
        `
        )
        .join('');
    }

    // Group 2: PAGES & HOROLOGY GUIDE
    if (siteMatches.length > 0) {
      dropdownHtml += `<div class="search-section-header">PAGES &amp; HOROLOGY GUIDE</div>`;
      dropdownHtml += siteMatches
        .map(
          (topic) => `
          <a href="${escapeHtml(topic.url)}" class="search-result-item search-topic-link" role="option">
            <div class="search-item-main">
              <strong>${escapeHtml(topic.title)}</strong>
              <span>${escapeHtml(topic.category.toUpperCase())}</span>
            </div>
            <span class="search-item-badge"><i class="fa-solid fa-arrow-right-long"></i></span>
          </a>
        `
        )
        .join('');
    }

    dropdown.innerHTML = dropdownHtml;
    dropdown.classList.add('is-visible');

    // Attach click handler to Watch items
    dropdown.querySelectorAll('.search-result-item[data-watch-id]').forEach((item) => {
      item.addEventListener('click', () => {
        const watchId = item.getAttribute('data-watch-id');
        dropdown.classList.remove('is-visible');
        searchInput.value = '';
        openWatchDossierFromSearch(watchId);
      });
    });

    // Attach click handler to Site/Topic anchor links (smoothly closes dropdown even on same-page hash jump)
    dropdown.querySelectorAll('.search-topic-link').forEach((link) => {
      link.addEventListener('click', () => {
        dropdown.classList.remove('is-visible');
        searchInput.value = '';
      });
    });
  });

  // Hide dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchForm.contains(e.target)) {
      dropdown.classList.remove('is-visible');
    }
  });
}

/**
 * Helper that searches WATCH_DATABASE by brand, model, reference, movement, crystal, or tags.
 */
function findMatchingWatches(query) {
  return WATCH_DATABASE.filter((w) => {
    const haystack = `${w.brand} ${w.model} ${w.reference} ${w.archetype} ${w.movement} ${w.specs.caliber} ${w.specs.crystal} ${w.tags.join(' ')}`.toLowerCase();
    return haystack.includes(query);
  });
}

/**
 * Helper that searches SITE_SEARCH_INDEX by title, category, or keywords.
 */
function findMatchingSiteTopics(query) {
  return SITE_SEARCH_INDEX.filter((item) => {
    const haystack = `${item.title} ${item.category} ${item.keywords.join(' ')}`.toLowerCase();
    return haystack.includes(query);
  });
}

/**
 * Opens a specific watch's full horological dossier.
 * If already on finder.html, renders it immediately; otherwise navigates to finder.html?watch=<id>.
 */
function openWatchDossierFromSearch(watchId) {
  const isFinderPage = Boolean(document.getElementById('quiz-container'));
  if (isFinderPage) {
    displayDirectWatchDossier(watchId);
  } else {
    window.location.href = `finder.html?watch=${encodeURIComponent(watchId)}`;
  }
}

/* ==========================================================================
   3. 3-LAYER ADAPTIVE QUESTION BANK (7 QUESTIONS TOTAL)
   ========================================================================== */

/**
 * Layer 1 (Questions 1-2): Determines the user's primary horological archetype
 * ("art", "field", "dress", or "tool") and initial character tags.
 */
const LAYER_1_QUESTIONS = [
  {
    id: "q1",
    layer: 1,
    layerTitle: "LAYER 01 // CHARACTER & AESTHETIC",
    code: "INQUIRY 01 // HOROLOGICAL DOCTRINE",
    title: "When you inspect a timepiece, what primary philosophy should it express?",
    helper: "Your answer establishes your core horological archetype and determines how Layer 02 adapts.",
    options: [
      {
        id: "q1_art",
        label: "01 // AVANT-GARDE & CONCEPT",
        title: "Wearable Kinetic Art & Unconventional Dials",
        description: "I gravitate toward poetic jump-hours, vitreous enamel gradients, and expressive dial concepts that challenge three-hand convention.",
        hint: "VECTOR: INDEPENDENT ART & CONCEPT DIALS",
        archetype: "art",
        tags: ["artistic", "conversation-starter"]
      },
      {
        id: "q1_field",
        label: "02 // EXPEDITION & ALPINIST",
        title: "Field Readiness & All-Terrain Utility",
        description: "I value high-contrast numerals, compass or antimagnetic protection, and rugged versatility built for mountain trails and active travel.",
        hint: "VECTOR: FIELD, MOUNTAINEERING & EXPLORER",
        archetype: "field",
        tags: ["rugged", "travel"]
      },
      {
        id: "q1_dress",
        label: "03 // BAUHAUS & SARTORIAL",
        title: "Architectural Minimalism & Tailored Proportion",
        description: "I appreciate disciplined Bauhaus typography, sector dials, ultra-thin cases, and timeless mid-century elegance under a formal cuff.",
        hint: "VECTOR: VINTAGE DRESS & BAUHAUS MINIMALISM",
        archetype: "dress",
        tags: ["minimalist", "formal"]
      },
      {
        id: "q1_tool",
        label: "04 // MISSION INSTRUMENT",
        title: "Deep-Sea Divers & Aerospace Chronographs",
        description: "I want purpose-built mechanical tools with rotating dive bezels, high-frequency chronograph registers, and documented mission history.",
        hint: "VECTOR: HERITAGE DIVERS & SPACE CHRONOGRAPHS",
        archetype: "tool",
        tags: ["waterproof", "precision-chrono"]
      }
    ]
  },
  {
    id: "q2",
    layer: 1,
    layerTitle: "LAYER 01 // CHARACTER & AESTHETIC",
    code: "INQUIRY 02 // DIAL ARCHITECTURE & PRESENCE",
    title: "Which visual signature resonates strongest with your personal style?",
    helper: "Refines your aesthetic direction before locking in your adaptive Layer 02 lifestyle track.",
    options: [
      {
        id: "q2_art",
        label: "A // SCULPTURAL & EXPRESSIVE",
        title: "Bold Color Theory or Asymmetric Geometry",
        description: "From Musou Black voids and watermelon chronographs to mid-century triangular shields and single-hand instruments.",
        hint: "REINFORCES: ARTISTIC / STUDIO COLLECTOR",
        archetypeBonus: "art",
        tags: ["artistic", "creative-studio"]
      },
      {
        id: "q2_field",
        label: "B // TACTICAL & INSTRUMENTAL",
        title: "Matte Non-Reflective Surfaces & High Lume",
        description: "Bead-blasted steel, featherweight titanium, or emerald compass dials engineered for split-second legibility.",
        hint: "REINFORCES: EXPEDITION / DAILY BEATER",
        archetypeBonus: "field",
        tags: ["rugged", "daily-beater"]
      },
      {
        id: "q2_dress",
        label: "C // REFINED & PROPORTIONATE",
        title: "Domed Crystals, Guilloché & Clean Indices",
        description: "Silvered sector crosshairs, salmon micro-rotor elegance, or rectangular Art Deco cases with blued steel hands.",
        hint: "REINFORCES: SARTORIAL / HERITAGE CRAFT",
        archetypeBonus: "dress",
        tags: ["classic-tailoring", "office"]
      },
      {
        id: "q2_tool",
        label: "D // MECHANICAL PURPOSE",
        title: "Graduated Bezels & Multi-Register Chronographs",
        description: "Tachymeter scales, 200m compression cases, and high-visibility orange or gilt skin-diver markers.",
        hint: "REINFORCES: DIVER / AEROSPACE CHRONO",
        archetypeBonus: "tool",
        tags: ["heritage-icon", "waterproof"]
      }
    ]
  }
];

/**
 * Layer 2 (Questions 3-5): Dynamically adapts based on the user's Layer 1 archetype!
 * Each archetype has its own tailored 3-question scenario & habit sequence.
 */
const LAYER_2_ADAPTIVE_BANK = {
  art: [
    {
      id: "q3_art",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (AVANT-GARDE TRACK)",
      code: "INQUIRY 03 // CREATIVE ENVIRONMENT",
      title: "Where will this concept timepiece spend most of its waking hours?",
      helper: "Adapted for your Avant-Garde & Concept Dial profile.",
      options: [
        {
          id: "art_env_studio",
          label: "01 // DESIGN STUDIO & GALLERY",
          title: "Architecture Practices, Studios & Cultural Openings",
          description: "I want a watch that sparks immediate curiosity among fellow designers, artists, and collectors.",
          hint: "TAGS: CREATIVE-STUDIO + CONVERSATION-STARTER",
          tags: ["creative-studio", "conversation-starter"]
        },
        {
          id: "art_env_formal",
          label: "02 // EVENING & SARTORIAL CONTRAST",
          title: "Formal Tailoring with an Unexpected Twist",
          description: "I dress sharply and want an enigmatic dial—like ultrablack or grand feu enamel—peeking from my cuff.",
          hint: "TAGS: FORMAL + HERITAGE-CRAFT",
          tags: ["formal", "heritage-craft"]
        },
        {
          id: "art_env_travel",
          label: "03 // INTERNATIONAL TRANSIT",
          title: "Boutique Hotels, Design Fairs & Cross-Border Travel",
          description: "I need artistic color and personality paired with practical 100m water resistance or dual-time capability.",
          hint: "TAGS: TRAVEL + OFFICE",
          tags: ["travel", "office"]
        },
        {
          id: "art_env_weekend",
          label: "04 // UNHURRIED LEISURE",
          title: "Slow Weekends, Espresso Rituals & Café Reading",
          description: "I wear a watch to enjoy the poetry or ritual of time rather than tracking every hectic second.",
          hint: "TAGS: WEEKEND-LEISURE + MINIMALIST",
          tags: ["weekend-leisure", "minimalist"]
        }
      ]
    },
    {
      id: "q4_art",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (AVANT-GARDE TRACK)",
      code: "INQUIRY 04 // TIME-TELLING MECHANISM",
      title: "How radical should the time-display interaction be on your wrist?",
      helper: "Calibrates the level of horological eccentricity versus daily legibility.",
      options: [
        {
          id: "art_mech_kinetic",
          label: "A // NON-TRADITIONAL DISPLAY",
          title: "Single-Hand, Halo Arcs, or Illustrated Figures",
          description: "Replace standard hands altogether with orbiting discs, halo rings, or relaxed philosophical single-hand reading.",
          hint: "TAGS: ARTISTIC + MINIMALIST",
          tags: ["artistic", "minimalist"]
        },
        {
          id: "art_mech_curiosity",
          label: "B // EXPOSED MECHANICAL THEATRE",
          title: "Open-Heart Balance Wheels or Column-Wheel Chronographs",
          description: "I want to witness gears, swan-neck regulators, or espresso-shot chronograph counters in action.",
          hint: "TAGS: MECHANICAL-CURIOSITY + CONVERSATION-STARTER",
          tags: ["mechanical-curiosity", "conversation-starter"]
        },
        {
          id: "art_mech_material",
          label: "C // ARTISANAL DIAL CRAFT",
          title: "Hand-Fired Vitreous Enamel or Light-Absorbing Pigments",
          description: "Keep classic two- or three-hand layout, but make the dial surface itself a masterpiece of artisanal physics.",
          hint: "TAGS: HERITAGE-CRAFT + FORMAL",
          tags: ["heritage-craft", "formal"]
        },
        {
          id: "art_mech_icon",
          label: "D // MID-CENTURY ASYMMETRIC ICON",
          title: "1950s–1970s Industrial Case Architecture",
          description: "Give me an iconic triangular shield or retro TV-screen tonneau silhouette with timeless heritage.",
          hint: "TAGS: HERITAGE-ICON + OFFICE",
          tags: ["heritage-icon", "office"]
        }
      ]
    },
    {
      id: "q5_art",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (AVANT-GARDE TRACK)",
      code: "INQUIRY 05 // STRAP & CASE ERGONOMICS",
      title: "Which tactile material finish best suits your daily wardrobe?",
      helper: "Final lifestyle calibration before moving to Layer 03 technical specs.",
      options: [
        {
          id: "art_strap_leather",
          label: "01 // ARTISANAL LEATHER",
          title: "Hand-Stitched Cordovan, Bridle, or Epsom Calfskin",
          description: "Supple boutique leather straps that mold to the wrist and accentuate vibrant dial colors.",
          hint: "TAGS: HERITAGE-CRAFT + FORMAL",
          tags: ["heritage-craft", "formal"]
        },
        {
          id: "art_strap_steel",
          label: "02 // INTEGRATED STEEL OR MILANESE MESH",
          title: "Brushed 1970s Links or Fine Stainless Mesh",
          description: "Architectural metal bracelets that turn the watch into a cohesive piece of industrial design.",
          hint: "TAGS: CREATIVE-STUDIO + OFFICE",
          tags: ["creative-studio", "office"]
        }
      ]
    }
  ],

  field: [
    {
      id: "q3_field",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (EXPEDITION TRACK)",
      code: "INQUIRY 03 // OPERATIONAL TERRAIN",
      title: "What real-world environments must your field watch endure regularly?",
      helper: "Adapted for your Field, Mountaineering & Explorer profile.",
      options: [
        {
          id: "field_env_alpine",
          label: "01 // HIGH-ALTITUDE & BACKCOUNTRY",
          title: "Trail Trekking, Mountaineering & Sudden Storms",
          description: "I need 100m–200m screw-down water protection, sapphire crystal durability, and compass or explorer legibility.",
          hint: "TAGS: RUGGED + WATERPROOF",
          tags: ["rugged", "waterproof"]
        },
        {
          id: "field_env_hybrid",
          label: "02 // ALPINE-TO-ARCHITECTURAL HYBRID",
          title: "Field Toughness That Pairs with Smart City Tailoring",
          description: "My watch must handle weekend expeditions yet look sophisticated in a Monday morning client briefing.",
          hint: "TAGS: OFFICE + TRAVEL",
          tags: ["office", "travel"]
        },
        {
          id: "field_env_tactical",
          label: "03 // EXTREME IMPACT & DAILY BEATER",
          title: "Heavy Physical Work, Gym, Surf & Zero-Worry Abuse",
          description: "Give me carbon-core shock armor or hardened titanium that shrugs off severe knocks and salt water.",
          hint: "TAGS: DAILY-BEATER + GRAB-AND-GO",
          tags: ["daily-beater", "grab-and-go"]
        },
        {
          id: "field_env_military",
          label: "04 // HISTORICAL MILITARY PURISM",
          title: "Authentic Mid-Century Expedition & Issue Lineage",
          description: "I value watches tied to real 1950s–1960s military specs or Everest and Greenland polar expeditions.",
          hint: "TAGS: HERITAGE-ICON + TACTILE-RITUAL",
          tags: ["heritage-icon", "tactile-ritual"]
        }
      ]
    },
    {
      id: "q4_field",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (EXPEDITION TRACK)",
      code: "INQUIRY 04 // CASE METALLURGY & WEIGHT",
      title: "How should your field instrument feel on the wrist during long days?",
      helper: "Balances structural weight against featherlight ergonomics.",
      options: [
        {
          id: "field_metal_steel",
          label: "A // SATIN-BRUSHED 316L STEEL",
          title: "Reassuring Mechanical Heft & Classic Proportions",
          description: "Traditional brushed or bead-blasted stainless steel that feels solid, balanced, and heirloom-grade.",
          hint: "TAGS: HERITAGE-ICON + OFFICE",
          tags: ["heritage-icon", "office"]
        },
        {
          id: "field_metal_titanium",
          label: "B // FEATHERWEIGHT TITANIUM OR CARBON",
          title: "Ultra-Light Titanium or Carbon Core Guard",
          description: "40% lighter than steel with superior scratch and corrosion resistance for active athletics and climbing.",
          hint: "TAGS: LIGHTWEIGHT-TITANIUM + DAILY-BEATER",
          tags: ["lightweight-titanium", "daily-beater"]
        }
      ]
    },
    {
      id: "q5_field",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (EXPEDITION TRACK)",
      code: "INQUIRY 05 // FIELD AUTONOMY & RITUAL",
      title: "What is your preferred daily relationship with winding and power?",
      helper: "Final lifestyle calibration before Layer 03 technical specs.",
      options: [
        {
          id: "field_power_mech",
          label: "01 // MECHANICAL SOUL & LONG RESERVE",
          title: "70–80 Hour Automatic or Morning Hand-Winding Ritual",
          description: "I want a pure mechanical escapement—either self-winding on my wrist or hand-wound every morning.",
          hint: "TAGS: TACTILE-RITUAL + HERITAGE-ICON",
          tags: ["tactile-ritual", "heritage-icon"]
        },
        {
          id: "field_power_solar",
          label: "02 // PERPETUAL SOLAR / GRAB-AND-GO",
          title: "Solar-Charged or High-Endurance Quartz Readiness",
          description: "I want my field instrument charged by sunlight and ready to grab at 5:00 AM with zero time-setting.",
          hint: "TAGS: GRAB-AND-GO + WATERPROOF",
          tags: ["grab-and-go", "waterproof"]
        }
      ]
    }
  ],

  dress: [
    {
      id: "q3_dress",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (SARTORIAL TRACK)",
      code: "INQUIRY 03 // SARTORIAL SETTING",
      title: "In which setting will this dress or Bauhaus timepiece primarily represent you?",
      helper: "Adapted for your Vintage Dress & Bauhaus Minimalism profile.",
      options: [
        {
          id: "dress_env_architect",
          label: "01 // ARCHITECTURAL & ACADEMIC",
          title: "Modernist Offices, Lectures & Minimalist Wardrobes",
          description: "I wear clean monochrome or architectural knitwear and want pure Dessau/Glashütte Bauhaus restraint.",
          hint: "TAGS: MINIMALIST + OFFICE",
          tags: ["minimalist", "office"]
        },
        {
          id: "dress_env_tailored",
          label: "02 // BESPOKE SUITING & BLACK TIE",
          title: "Formal Boardrooms, Galas & Classic Menswear",
          description: "I need an ultra-thin profile that glides effortlessly beneath a buttoned double cuff.",
          hint: "TAGS: FORMAL + CLASSIC-TAILORING",
          tags: ["formal", "classic-tailoring"]
        },
        {
          id: "dress_env_cocktail",
          label: "03 // EVENING LOUNGE & SOCIAL CURATION",
          title: "Cocktail Bars, Dinners & Collector Gatherings",
          description: "I want rich sunray guilloché, salmon grain, or sector dial artistry that catches warm evening light.",
          hint: "TAGS: CONVERSATION-STARTER + HERITAGE-CRAFT",
          tags: ["conversation-starter", "heritage-craft"]
        },
        {
          id: "dress_env_versatile",
          label: "04 // SMART-CASUAL INTEGRATED STEEL",
          title: "All-Week Versatility from Blazer to Weekend Polo",
          description: "Give me an integrated brushed steel bracelet with 100m water resistance and dress-watch refinement.",
          hint: "TAGS: OFFICE + WATERPROOF",
          tags: ["office", "waterproof"]
        }
      ]
    },
    {
      id: "q4_dress",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (SARTORIAL TRACK)",
      code: "INQUIRY 04 // CASE SILHOUETTE & DIAL ERA",
      title: "Which historical dress watch geometry speaks to your aesthetic?",
      helper: "Distinguishes between Bauhaus circles, 1930s sectors, and Art Deco rectangles.",
      options: [
        {
          id: "dress_era_bauhaus",
          label: "A // GERMAN BAUHAUS PURISM",
          title: "Ultra-Thin Bezels & Crisp Typographic Numerals",
          description: "Inspired by Max Bill and Glashütte functionalism—maximum dial opening with zero superfluous ornament.",
          hint: "TAGS: MINIMALIST + HERITAGE-ICON",
          tags: ["minimalist", "heritage-icon"]
        },
        {
          id: "dress_era_deco",
          label: "B // ART DECO RECTANGULAR / TONNEAU",
          title: "1920s Rectangular Brancards or 1970s Integrated Barrel",
          description: "Distinctive non-round geometry like the iconic Tank silhouette or stepped Carrée guilloché.",
          hint: "TAGS: FORMAL + CLASSIC-TAILORING",
          tags: ["formal", "classic-tailoring"]
        },
        {
          id: "dress_era_sector",
          label: "C // 1930s–1950s OBSERVATORY & SECTOR",
          title: "Salmon Micro-Rotors, Breguet Numerals & Sector Crosshairs",
          description: "Warm domed crystals, heat-blued hands, and mid-century Geneva chronometer charm.",
          hint: "TAGS: HERITAGE-CRAFT + CONVERSATION-STARTER",
          tags: ["heritage-craft", "conversation-starter"]
        }
      ]
    },
    {
      id: "q5_dress",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (SARTORIAL TRACK)",
      code: "INQUIRY 05 // EXHIBITION & FINISHING",
      title: "What level of horological finishing do you prioritize most?",
      helper: "Final lifestyle calibration before Layer 03 technical specs.",
      options: [
        {
          id: "dress_fin_movement",
          label: "01 // VISIBLE CALIBER ARCHITECTURE",
          title: "Exhibition Casebacks, Micro-Rotors & Tempered Blue Screws",
          description: "I love turning the watch over to admire Glashütte ribbing, gold micro-rotors, or manual bridges.",
          hint: "TAGS: HERITAGE-CRAFT + TACTILE-RITUAL",
          tags: ["heritage-craft", "tactile-ritual"]
        },
        {
          id: "dress_fin_dial",
          label: "02 // DIAL PROPORTION & EFFORTLESS WEAR",
          title: "Iconic Dial Presence & Slenderness Over Caseback Display",
          description: "Prioritize razor-sharp dial execution, slim wrist comfort, and unmistakable heritage stature.",
          hint: "TAGS: HERITAGE-ICON + FORMAL",
          tags: ["heritage-icon", "formal"]
        }
      ]
    }
  ],

  tool: [
    {
      id: "q3_tool",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (MISSION INSTRUMENT TRACK)",
      code: "INQUIRY 03 // MISSION SPECIALIZATION",
      title: "Which operational lineage excites you most in a purpose-built tool watch?",
      helper: "Adapted for your Heritage Divers & Space Chronographs profile.",
      options: [
        {
          id: "tool_spec_diver",
          label: "01 // DEEP-SEA & SKIN-DIVER PEDIGREE",
          title: "200m+ Rotating Dive Bezels & Marine Exploration",
          description: "From 1950s French skin divers and Cousteau orange dials to Soviet compression-sealing dive helmets.",
          hint: "TAGS: WATERPROOF + RUGGED",
          tags: ["waterproof", "rugged"]
        },
        {
          id: "tool_spec_space",
          label: "02 // AEROSPACE & MOTORSPORT CHRONOGRAPH",
          title: "Apollo Lunar EVA Chronographs & Racing Tachymeters",
          description: "Multi-register stopwatches built to time lunar module burns, lap times, and precision intervals.",
          hint: "TAGS: PRECISION-CHRONO + HERITAGE-ICON",
          tags: ["precision-chrono", "heritage-icon"]
        },
        {
          id: "tool_spec_desk",
          label: "03 // DESK-TO-OCEAN VERSATILITY",
          title: "Refined 39mm Proportions That Slip Under a Shirt Cuff",
          description: "I want real 100m–200m capability without bulky 16mm slabs—equally at home in the office or the Aegean Sea.",
          hint: "TAGS: OFFICE + WATERPROOF",
          tags: ["office", "waterproof"]
        }
      ]
    },
    {
      id: "q4_tool",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (MISSION INSTRUMENT TRACK)",
      code: "INQUIRY 04 // CRYSTAL & VINTAGE CHARM",
      title: "How do you balance modern scratch resistance against vintage optical warmth?",
      helper: "Evaluates your preference between sapphire armor and flight-qualified Hesalite domes.",
      options: [
        {
          id: "tool_crys_sapphire",
          label: "A // MODERN SAPPHIRE ARMOR",
          title: "Double-Domed or Flat Anti-Reflective Sapphire Crystal",
          description: "Near-diamond scratch resistance for worry-free daily wear against doorframes, rocks, and desk edges.",
          hint: "TAGS: DAILY-BEATER + RUGGED",
          tags: ["daily-beater", "rugged"]
        },
        {
          id: "tool_crys_hesalite",
          label: "B // AUTHENTIC HESALITE / ACRYLIC DOME",
          title: "Warm Vintage Distortion & Shatterproof Mission Spec",
          description: "Like NASA flight-qualified Moonwatches and 1960s skin divers—warm glow that polishes clean in seconds.",
          hint: "TAGS: HERITAGE-ICON + CONVERSATION-STARTER",
          tags: ["heritage-icon", "conversation-starter"]
        }
      ]
    },
    {
      id: "q5_tool",
      layer: 2,
      layerTitle: "LAYER 02 // DYNAMIC HABITS (MISSION INSTRUMENT TRACK)",
      code: "INQUIRY 05 // BRACELET & STRAP ARCHITECTURE",
      title: "What bracelet or strap configuration anchors your ideal tool watch?",
      helper: "Final lifestyle calibration before Layer 03 technical specs.",
      options: [
        {
          id: "tool_strap_vintage",
          label: "01 // BEADS-OF-RICE OR FLAT-LINK STEEL",
          title: "Supple Vintage Steel Bracelets with Micro-Adjustment",
          description: "Articulated beads-of-rice or tapered flat links that drape like silk while surviving salt water.",
          hint: "TAGS: WATERPROOF + OFFICE",
          tags: ["waterproof", "office"]
        },
        {
          id: "tool_strap_mission",
          label: "02 // MULTI-STRAP MISSION KIT",
          title: "Quick-Change NATO, Leather & Brushed Oyster Links",
          description: "Ready to swap between steel bracelets and rugged textile straps for travel or chronograph duty.",
          hint: "TAGS: TRAVEL + PRECISION-CHRONO",
          tags: ["travel", "precision-chrono"]
        }
      ]
    }
  ]
};

/**
 * Layer 3 (Questions 6-7): Captures Technical Expectations
 * (Movement caliber preference, budget tier, and wrist/case size ergonomics).
 */
const LAYER_3_QUESTIONS = [
  {
    id: "q6",
    layer: 3,
    layerTitle: "LAYER 03 // TECHNICAL FIT & CALIBER",
    code: "INQUIRY 06 // ESCAPEMENT & CALIBER ENGINEERING",
    title: "Which internal movement architecture do you prefer beating inside the case?",
    helper: "Directly scores the mechanical or high-frequency caliber of all 36 watches.",
    options: [
      {
        id: "mov_auto",
        label: "01 // SELF-WINDING AUTOMATIC",
        title: "Mechanical Rotor Powered by Wrist Motion",
        description: "Sweeping seconds hand driven by an oscillating rotor—classic mechanical horology for daily wear.",
        hint: "FILTER: AUTOMATIC CALIBERS (28,800 / 21,600 VPH)",
        movement: "automatic"
      },
      {
        id: "mov_mech",
        label: "02 // HAND-WOUND MECHANICAL",
        title: "Manual-Wind Mainspring & Unobstructed Caseback",
        description: "No rotor blocking the view—designed for purists who cherish the tactile daily ritual of winding the crown.",
        hint: "FILTER: MANUAL-WIND MECHANICAL CALIBERS",
        movement: "mechanical"
      },
      {
        id: "mov_quartz",
        label: "03 // HIGH-FREQUENCY / SOLAR / MECA-QUARTZ",
        title: "262 kHz Lunar Precision, Solar Autonomy, or Meca-Quartz",
        description: "Grab-and-go accuracy within seconds per year, solar cells, or hybrid mechanical-reset chronographs.",
        hint: "FILTER: PRECISION QUARTZ & SOLAR CALIBERS",
        movement: "quartz"
      },
      {
        id: "mov_any",
        label: "04 // AGNOSTIC // MERIT FIRST",
        title: "Prioritize Design & Horological Pedigree Over Movement Type",
        description: "Evaluate automatic, manual-wind, and high-precision quartz equally based on character match.",
        hint: "FILTER: ALL CALIBERS ELIGIBLE",
        movement: "any"
      }
    ]
  },
  {
    id: "q7",
    layer: 3,
    layerTitle: "LAYER 03 // TECHNICAL FIT & CALIBER",
    code: "INQUIRY 07 // VALUATION TIER & WRIST PROPORTION",
    title: "Select your target acquisition budget and preferred case proportion:",
    helper: "Final calibration step—computes your #1 mathematical match and 2 runner-up alternatives.",
    options: [
      {
        id: "fit_entry_compact",
        label: "TIER 01 // UNDER $500",
        title: "Accessible Cult Classics & Microbrands (36mm – 40mm)",
        description: "High-value mechanical and solar icons from Orient, Mr Jones, Brew, Vaer, Lorier, and Vostok.",
        hint: "BUDGET: ENTRY (<$500) // FIT: COMPACT TO BALANCED",
        budgetTier: "entry",
        caseSize: "balanced",
        secondaryCaseSize: "compact"
      },
      {
        id: "fit_mid_compact",
        label: "TIER 02A // $500 – $1,500 (COMPACT / CLASSIC)",
        title: "Mid-Tier Swiss & Independent Icons (36mm – 39.5mm)",
        description: "Refined proportions under 40mm from Baltic, Hamilton, Farer, Studio Underd0g, Junghans, and Smiths.",
        hint: "BUDGET: MID ($500–$1,500) // FIT: COMPACT & BALANCED",
        budgetTier: "mid",
        caseSize: "compact",
        secondaryCaseSize: "balanced"
      },
      {
        id: "fit_mid_bold",
        label: "TIER 02B // $500 – $1,500 (BALANCED / SPORT)",
        title: "Mid-Tier Instrument & Sport Presence (39.5mm – 43.5mm)",
        description: "Commanding wrist presence from Seiko Alpinist, Tissot PRX, Bulova Lunar Pilot, DOXA, and Certina.",
        hint: "BUDGET: MID ($500–$1,500) // FIT: BALANCED & BOLD",
        budgetTier: "mid",
        caseSize: "bold",
        secondaryCaseSize: "balanced"
      },
      {
        id: "fit_luxury_all",
        label: "TIER 03 // $1,500+ (MANUFACTURE & GRAIL)",
        title: "Fine Manufacture & Chronometer Prestige (37mm – 42mm)",
        description: "In-house and heritage icons from NOMOS Glashütte, anOrdain, Sinn, Longines, Tudor, Cartier, and Omega.",
        hint: "BUDGET: LUXURY ($1,500+) // FIT: ALL PROPORTIONS",
        budgetTier: "luxury",
        caseSize: "balanced",
        secondaryCaseSize: "bold"
      }
    ]
  }
];

/* ==========================================================================
   4. MATCHER STATE & CONTROLLER INITIALIZATION
   ========================================================================== */
const matcherState = {
  currentStepIndex: 0, // 0 through 6 (7 questions total)
  answers: {},         // Stores selected option object keyed by step index (0..6)
  primaryArchetype: "field" // Determined dynamically by Layer 1 answers
};

/**
 * Initializes the 3-Layer Watch Matcher on finder.html, attaches button events,
 * and checks URL query parameters for direct watch dossier or archetype pre-selection.
 */
function initWatchMatcher() {
  const prevBtn = document.getElementById('btn-prev-step');
  const nextBtn = document.getElementById('btn-next-step');
  const resetBtn = document.getElementById('btn-reset-quiz');
  const retakeBtn = document.getElementById('btn-retake-matcher');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (matcherState.currentStepIndex > 0) {
        matcherState.currentStepIndex--;
        renderQuestion();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const currentAnswer = matcherState.answers[matcherState.currentStepIndex];
      if (!currentAnswer) return;

      // Update active archetype after Layer 1 questions (step 0 or step 1)
      updateDetectedArchetype();

      if (matcherState.currentStepIndex < 6) {
        matcherState.currentStepIndex++;
        renderQuestion();
      } else {
        // Step 7 completed -> calculate and render results
        const rankedMatches = calculateMatches();
        renderResults(rankedMatches);
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetMatcherProtocol);
  }

  if (retakeBtn) {
    retakeBtn.addEventListener('click', resetMatcherProtocol);
  }

  // Check URL query parameters (?watch=id, ?q=query, or ?archetype=art|field|dress|tool)
  const params = new URLSearchParams(window.location.search);
  const directWatchId = params.get('watch');
  const searchQuery = params.get('q');
  const preselectedArchetype = params.get('archetype');

  if (directWatchId) {
    displayDirectWatchDossier(directWatchId);
    return;
  }

  if (searchQuery) {
    const matches = findMatchingWatches(searchQuery.toLowerCase());
    if (matches.length > 0) {
      displayDirectWatchDossier(matches[0].id);
      return;
    }
  }

  if (preselectedArchetype && ['art', 'field', 'dress', 'tool'].includes(preselectedArchetype)) {
    const q1Option = LAYER_1_QUESTIONS[0].options.find((opt) => opt.archetype === preselectedArchetype);
    if (q1Option) {
      matcherState.answers[0] = q1Option;
      matcherState.primaryArchetype = preselectedArchetype;
    }
  }

  renderQuestion();
}

/**
 * Resets the matcher state back to Question 1 and shows the quiz container.
 */
function resetMatcherProtocol() {
  matcherState.currentStepIndex = 0;
  matcherState.answers = {};
  matcherState.primaryArchetype = "field";

  const quizContainer = document.getElementById('quiz-container');
  const resultsContainer = document.getElementById('results-container');

  if (resultsContainer) resultsContainer.classList.remove('is-active');
  if (quizContainer) quizContainer.style.display = 'block';

  // Clean URL parameters without reloading
  if (window.history && window.history.replaceState) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  renderQuestion();
}

/**
 * Determines the user's primary horological archetype based on Layer 1 selections.
 * If Q1 and Q2 change the archetype, it automatically clears stale Layer 2 answers.
 */
function updateDetectedArchetype() {
  const ans0 = matcherState.answers[0];
  const ans1 = matcherState.answers[1];

  let nextArchetype = matcherState.primaryArchetype;
  if (ans0 && ans0.archetype) {
    nextArchetype = ans0.archetype;
  } else if (ans1 && ans1.archetypeBonus) {
    nextArchetype = ans1.archetypeBonus;
  }

  if (nextArchetype !== matcherState.primaryArchetype) {
    matcherState.primaryArchetype = nextArchetype;
    // Clear Layer 2 answers (steps 2, 3, 4) if the user switched their Layer 1 track
    delete matcherState.answers[2];
    delete matcherState.answers[3];
    delete matcherState.answers[4];
  }
}

/**
 * Returns the active 7-question array by combining Layer 1 (2 questions),
 * the dynamically selected Layer 2 track (3 questions), and Layer 3 (2 questions).
 */
function getActiveQuestions() {
  const adaptiveTrack = LAYER_2_ADAPTIVE_BANK[matcherState.primaryArchetype] || LAYER_2_ADAPTIVE_BANK.field;
  return [
    ...LAYER_1_QUESTIONS,
    ...adaptiveTrack,
    ...LAYER_3_QUESTIONS
  ];
}

/* ==========================================================================
   5. RENDER CURRENT QUESTION & OPTIONS
   ========================================================================== */
/**
 * Renders the current question step, progress bar, telemetry indicators,
 * and interactive option cards in finder.html.
 */
function renderQuestion() {
  const questions = getActiveQuestions();
  const stepIndex = matcherState.currentStepIndex;
  const currentQ = questions[stepIndex];
  if (!currentQ) return;

  const layerBadge = document.getElementById('quiz-layer-badge');
  const stepCounter = document.getElementById('quiz-step-counter');
  const trackIndicator = document.getElementById('quiz-track-indicator');
  const progressFill = document.getElementById('quiz-progress-fill');
  const questionCode = document.getElementById('question-code');
  const questionTitle = document.getElementById('question-title');
  const questionHelper = document.getElementById('question-helper');
  const optionsGrid = document.getElementById('options-grid');
  const prevBtn = document.getElementById('btn-prev-step');
  const nextBtn = document.getElementById('btn-next-step');
  const nextLabel = document.getElementById('btn-next-label');

  // Update Progress Telemetry Header
  const stepNumberStr = String(stepIndex + 1).padStart(2, '0');
  if (layerBadge) layerBadge.textContent = currentQ.layerTitle;
  if (stepCounter) stepCounter.textContent = `STEP ${stepNumberStr} OF 07`;

  const archetypeNames = {
    art: "AVANT-GARDE & CONCEPT DIALS",
    field: "ALPINIST & FIELD INSTRUMENTS",
    dress: "BAUHAUS & SARTORIAL DRESS",
    tool: "HERITAGE DIVERS & CHRONOGRAPHS"
  };

  if (trackIndicator) {
    if (matcherState.answers[0]) {
      trackIndicator.innerHTML = `ACTIVE VECTOR: <strong>${archetypeNames[matcherState.primaryArchetype]}</strong>`;
    } else {
      trackIndicator.innerHTML = `ACTIVE VECTOR: <strong>AWAITING LAYER 01 INPUT...</strong>`;
    }
  }

  // Update Sharp Brass Progress Bar
  const progressPercent = ((stepIndex + 1) / 7) * 100;
  if (progressFill) progressFill.style.width = `${progressPercent.toFixed(2)}%`;

  // Update Question Copy
  if (questionCode) questionCode.textContent = currentQ.code;
  if (questionTitle) questionTitle.textContent = currentQ.title;
  if (questionHelper) questionHelper.textContent = currentQ.helper;

  // Render Options Grid
  const selectedOption = matcherState.answers[stepIndex];
  if (optionsGrid) {
    optionsGrid.innerHTML = currentQ.options
      .map((opt) => {
        const isSelected = selectedOption && selectedOption.id === opt.id;
        return `
          <button
            type="button"
            class="option-card-btn ${isSelected ? 'is-selected' : ''}"
            data-option-id="${opt.id}"
            role="radio"
            aria-checked="${isSelected ? 'true' : 'false'}"
          >
            <div>
              <div class="option-top-line">
                <span class="option-index-mono">${opt.label}</span>
                <span class="option-check-indicator"><i class="fa-solid fa-check"></i></span>
              </div>
              <h3>${opt.title}</h3>
              <p>${opt.description}</p>
            </div>
            <div class="option-tag-hint">${opt.hint}</div>
          </button>
        `;
      })
      .join('');

    // Attach click listeners to option cards
    optionsGrid.querySelectorAll('.option-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const optId = btn.getAttribute('data-option-id');
        const chosen = currentQ.options.find((o) => o.id === optId);
        if (!chosen) return;

        matcherState.answers[stepIndex] = chosen;
        updateDetectedArchetype();
        renderQuestion();
      });
    });
  }

  // Update Footer Navigation Buttons
  if (prevBtn) {
    prevBtn.disabled = stepIndex === 0;
  }

  if (nextBtn) {
    nextBtn.disabled = !matcherState.answers[stepIndex];
  }

  if (nextLabel) {
    nextLabel.textContent = stepIndex === 6 ? 'Compute Match Dossier' : 'Next Question';
  }
}

/* ==========================================================================
   6. WEIGHTED HOROLOGICAL SCORING ENGINE (calculateMatches)
   ========================================================================== */
/**
 * Evaluates all 36 watches in WATCH_DATABASE against the user's 7 answers.
 * Returns a sorted array of watch objects augmented with `matchScore` (percentage).
 */
function calculateMatches() {
  const answersList = Object.values(matcherState.answers);

  // 1. Collect target archetype & secondary archetype bonus
  const primaryArch = matcherState.answers[0]?.archetype || matcherState.primaryArchetype;
  const secondaryArch = matcherState.answers[1]?.archetypeBonus || primaryArch;

  // 2. Collect all habit/scenario tags across Layer 1 and Layer 2
  const collectedTags = [];
  answersList.forEach((ans) => {
    if (Array.isArray(ans.tags)) {
      collectedTags.push(...ans.tags);
    }
  });

  // 3. Extract Layer 3 technical criteria
  const targetMovement = matcherState.answers[5]?.movement || 'any';
  const targetBudget = matcherState.answers[6]?.budgetTier || 'mid';
  const targetCaseSize = matcherState.answers[6]?.caseSize || 'balanced';
  const secondaryCaseSize = matcherState.answers[6]?.secondaryCaseSize || 'balanced';

  // 4. Score every watch in WATCH_DATABASE
  const scoredWatches = WATCH_DATABASE.map((watch) => {
    let rawPoints = 0;
    const maxPossiblePoints = 100;

    // A. Archetype Alignment (Up to 34 pts)
    if (watch.archetype === primaryArch) {
      rawPoints += 26;
    } else if (watch.archetype === secondaryArch) {
      rawPoints += 16;
    } else {
      rawPoints += 4;
    }

    if (watch.archetype === secondaryArch) {
      rawPoints += 8;
    }

    // B. Habit & Scenario Tag Overlap (Up to 26 pts)
    let matchedTagCount = 0;
    watch.tags.forEach((tag) => {
      const occurrences = collectedTags.filter((t) => t === tag).length;
      if (occurrences > 0) {
        matchedTagCount += occurrences;
      }
    });
    rawPoints += Math.min(26, matchedTagCount * 6.5);

    // C. Budget Tier Alignment (Up to 18 pts)
    if (watch.budgetTier === targetBudget) {
      rawPoints += 18;
    } else if (
      (targetBudget === 'mid' && (watch.budgetTier === 'entry' || watch.budgetTier === 'luxury')) ||
      (targetBudget === 'luxury' && watch.budgetTier === 'mid') ||
      (targetBudget === 'entry' && watch.budgetTier === 'mid')
    ) {
      rawPoints += 8;
    }

    // D. Movement Caliber Alignment (Up to 14 pts)
    if (targetMovement === 'any' || watch.movement === targetMovement) {
      rawPoints += 14;
    } else if (
      (targetMovement === 'automatic' && watch.movement === 'mechanical') ||
      (targetMovement === 'mechanical' && watch.movement === 'automatic')
    ) {
      rawPoints += 7;
    }

    // E. Case Size & Ergonomic Fit (Up to 8 pts)
    if (watch.caseSize === targetCaseSize) {
      rawPoints += 8;
    } else if (watch.caseSize === secondaryCaseSize) {
      rawPoints += 5;
    } else {
      rawPoints += 2;
    }

    // Normalize into a realistic high-precision editorial percentage (72% - 99%)
    const percentage = Math.min(99, Math.max(72, Math.round((rawPoints / maxPossiblePoints) * 96 + 4)));

    return {
      ...watch,
      rawPoints,
      matchScore: percentage
    };
  });

  // Sort descending by rawPoints
  scoredWatches.sort((a, b) => b.rawPoints - a.rawPoints);

  // Ensure top 3 have clean distinct percentage steps if tied
  if (scoredWatches.length >= 3) {
    if (scoredWatches[1].matchScore >= scoredWatches[0].matchScore) {
      scoredWatches[1].matchScore = scoredWatches[0].matchScore - 3;
    }
    if (scoredWatches[2].matchScore >= scoredWatches[1].matchScore) {
      scoredWatches[2].matchScore = scoredWatches[1].matchScore - 3;
    }
  }

  return scoredWatches;
}

/* ==========================================================================
   7. WATCH PHOTO & BESPOKE ARCHITECTURAL SVG SCHEMATIC RENDERER
   ========================================================================== */
/**
 * Renders the watch photograph `<img class="watch-photo">` from `watch.image`
 * (`img/watches/<id>.jpg`) with an automatic `onerror` fallback that swaps in
 * the bespoke architectural SVG schematic (`renderWatchSchematic(watch)`) if
 * the local `.jpg` file has not been placed in `img/watches/` yet.
 */
function renderWatchVisual(watch) {
  const imageSrc = watch.image || `img/watches/${watch.id}.jpg`;
  const altText = `${watch.brand} ${watch.model}`;

  return `
    <div class="watch-visual-slot" data-watch-id="${escapeHtml(watch.id)}">
      <img
        src="${escapeHtml(imageSrc)}"
        alt="${escapeHtml(altText)}"
        class="watch-photo"
        loading="lazy"
        onerror="handleWatchPhotoFallback(this, '${escapeHtml(watch.id)}')"
      >
    </div>
  `;
}

/**
 * Global onerror callback for `.watch-photo` elements.
 * Smoothly replaces a missing local `.jpg` image with the watch's custom
 * architectural SVG schematic so broken image icons never appear.
 */
function handleWatchPhotoFallback(imgEl, watchId) {
  if (!imgEl) return;
  const watch = (typeof WATCH_DATABASE !== 'undefined' && WATCH_DATABASE.find((w) => w.id === watchId)) || {
    brand: "HoroMatch",
    model: "Archive Caliber",
    movement: "automatic",
    visualTheme: { dialColor: "#0B192C", caseColor: "#CBD5E1", accentColor: "#C5A059", caseShape: "round" }
  };

  const container = imgEl.parentElement;
  if (container) {
    container.innerHTML = renderWatchSchematic(watch);
  }
}

/**
 * Generates an intricate, custom SVG watch schematic using the watch's `visualTheme`
 * (`dialColor`, `caseColor`, `accentColor`, `caseShape`: round | square | tonneau | triangular)
 * so every watch in the database renders with distinct geometry and zero broken images.
 */
function renderWatchSchematic(watch) {
  const theme = (watch && watch.visualTheme) || (watch && watch.dialColor ? watch : {
    dialColor: "#0B192C",
    caseColor: "#CBD5E1",
    accentColor: "#C5A059",
    caseShape: "round"
  });

  const { dialColor, caseColor, accentColor, caseShape } = theme;
  const isLightDial = isHexLight(dialColor);
  const handColor = isLightDial ? "#0B192C" : "#FFFFFF";
  const subRingColor = isLightDial ? "rgba(11,25,44,0.35)" : "rgba(255,255,255,0.35)";

  let caseGeometrySvg = '';

  if (caseShape === 'square') {
    // Rectangular / Art Deco Tank & Carrée Case
    caseGeometrySvg = `
      <rect x="64" y="42" width="112" height="156" fill="${caseColor}" stroke="#0B192C" stroke-width="2"/>
      <rect x="74" y="54" width="92" height="132" fill="${dialColor}" stroke="#0B192C" stroke-width="1.5"/>
      <rect x="84" y="66" width="72" height="108" fill="none" stroke="${accentColor}" stroke-width="1" stroke-dasharray="3 2"/>
      <rect x="176" y="110" width="9" height="20" fill="${accentColor}" stroke="#0B192C" stroke-width="1.2"/>
    `;
  } else if (caseShape === 'tonneau') {
    // 1970s Integrated Barrel / Tonneau Case (PRX, Brew Metric, Lunar Pilot, CasiOak)
    caseGeometrySvg = `
      <polygon points="74,34 166,34 188,78 188,162 166,206 74,206 52,162 52,78" fill="${caseColor}" stroke="#0B192C" stroke-width="2"/>
      <circle cx="120" cy="120" r="58" fill="${dialColor}" stroke="#0B192C" stroke-width="1.8"/>
      <circle cx="120" cy="120" r="50" fill="none" stroke="${accentColor}" stroke-width="1" stroke-dasharray="2 4"/>
      <rect x="188" y="86" width="9" height="16" fill="${accentColor}" stroke="#0B192C" stroke-width="1"/>
      <rect x="188" y="138" width="9" height="16" fill="${accentColor}" stroke="#0B192C" stroke-width="1"/>
    `;
  } else if (caseShape === 'triangular') {
    // Mid-Century Asymmetric Shield Case (Hamilton Ventura)
    caseGeometrySvg = `
      <polygon points="56,42 192,86 146,202 48,166" fill="${caseColor}" stroke="#0B192C" stroke-width="2.2"/>
      <polygon points="66,56 178,92 138,188 58,156" fill="${dialColor}" stroke="${accentColor}" stroke-width="1.5"/>
      <circle cx="116" cy="122" r="38" fill="none" stroke="${accentColor}" stroke-width="1" stroke-dasharray="3 3"/>
    `;
  } else {
    // Classic Round Horological Case with Stepped Bezel
    caseGeometrySvg = `
      <path d="M84,26 L94,54 L146,54 L156,26 Z" fill="${caseColor}" stroke="#0B192C" stroke-width="1.5"/>
      <path d="M84,214 L94,186 L146,186 L156,214 Z" fill="${caseColor}" stroke="#0B192C" stroke-width="1.5"/>
      <rect x="190" y="108" width="11" height="24" fill="${accentColor}" stroke="#0B192C" stroke-width="1.2"/>
      <circle cx="120" cy="120" r="72" fill="${caseColor}" stroke="#0B192C" stroke-width="2"/>
      <circle cx="120" cy="120" r="62" fill="${dialColor}" stroke="#0B192C" stroke-width="1.5"/>
      <circle cx="120" cy="120" r="54" fill="none" stroke="${subRingColor}" stroke-width="3" stroke-dasharray="1.2 4.4"/>
      <circle cx="120" cy="120" r="42" fill="none" stroke="${accentColor}" stroke-width="0.9" opacity="0.75"/>
    `;
  }

  return `
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(watch.brand)} ${escapeHtml(watch.model)} Horological Schematic">
      <!-- Blueprint Construction Crosshairs -->
      <line x1="120" y1="6" x2="120" y2="234" stroke="#0B192C" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.3"/>
      <line x1="6" y1="120" x2="234" y2="120" stroke="#0B192C" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.3"/>

      <!-- Strap Top & Bottom -->
      <rect x="92" y="6" width="56" height="32" fill="#1E293B" stroke="#0B192C" stroke-width="1.2"/>
      <rect x="92" y="202" width="56" height="32" fill="#1E293B" stroke="#0B192C" stroke-width="1.2"/>

      <!-- Dynamic Case & Dial Geometry -->
      ${caseGeometrySvg}

      <!-- Cardinal Hour Markers -->
      <rect x="118.5" y="66" width="3" height="11" fill="${accentColor}"/>
      <rect x="163" y="118.5" width="11" height="3" fill="${accentColor}"/>
      <rect x="118.5" y="163" width="3" height="11" fill="${accentColor}"/>
      <rect x="66" y="118.5" width="11" height="3" fill="${accentColor}"/>

      <!-- Brand & Reference Inscription on Dial -->
      <text x="120" y="98" text-anchor="middle" fill="${handColor}" font-family="Cormorant Garamond, Georgia, serif" font-size="9.5" font-weight="600" letter-spacing="2">${escapeHtml(watch.brand.toUpperCase().slice(0, 14))}</text>
      <text x="120" y="108" text-anchor="middle" fill="${accentColor}" font-family="Space Mono, monospace" font-size="5.5" letter-spacing="1.2">${escapeHtml(watch.movement.toUpperCase())}</text>

      <!-- Sub-Register / Complication Ring at 6 o'clock -->
      <circle cx="120" cy="146" r="12" fill="none" stroke="${accentColor}" stroke-width="0.9" opacity="0.85"/>
      <line x1="120" y1="146" x2="127" y2="140" stroke="${accentColor}" stroke-width="1.2"/>

      <!-- Architectural Hour, Minute & Sweep Second Hands -->
      <line x1="120" y1="120" x2="92" y2="96" stroke="${handColor}" stroke-width="3.4" stroke-linecap="square"/>
      <line x1="120" y1="120" x2="158" y2="86" stroke="${handColor}" stroke-width="2.2" stroke-linecap="square"/>
      <line x1="120" y1="134" x2="120" y2="70" stroke="${accentColor}" stroke-width="1.3"/>
      <circle cx="120" cy="120" r="4" fill="${accentColor}"/>
      <circle cx="120" cy="120" r="1.6" fill="#0B192C"/>
    </svg>
  `;
}

/**
 * Helper to detect if a hex color is light so dial hands remain high-contrast.
 */
function isHexLight(hex) {
  const clean = (hex || '#0B192C').replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

/* ==========================================================================
   8. RESULT DOSSIER RENDERER (#1 BEST MATCH + 2 INTERACTIVE RUNNERS-UP)
   ========================================================================== */
let currentTopMatches = [];

/**
 * Displays the #1 Best Match dossier and 2 Runner-Up alternative cards.
 * Clicking either runner-up swaps it into the primary dossier view for inspection.
 */
function renderResults(rankedMatches, isDirectLookup = false) {
  if (!rankedMatches || rankedMatches.length === 0) return;

  currentTopMatches = rankedMatches.slice(0, 3);

  const quizContainer = document.getElementById('quiz-container');
  const resultsContainer = document.getElementById('results-container');
  const statusSubtitle = document.getElementById('results-status-subtitle');
  const statusTitle = document.getElementById('results-status-title');

  if (quizContainer) quizContainer.style.display = 'none';
  if (resultsContainer) resultsContainer.classList.add('is-active');

  if (statusSubtitle && statusTitle) {
    if (isDirectLookup) {
      statusSubtitle.textContent = 'ARCHIVE SPECIMEN LOOKUP // DIRECT HOROLOGICAL DOSSIER';
      statusTitle.textContent = `${currentTopMatches[0].brand} — ${currentTopMatches[0].model}`;
    } else {
      statusSubtitle.textContent = 'CALIBRATION COMPLETE // 36 ARCHIVE CALIBERS EVALUATED';
      statusTitle.textContent = 'Your Personal Horological Dossier';
    }
  }

  renderPrimaryDossierCard(currentTopMatches[0], 0);
  renderRunnerUpCards(currentTopMatches);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Renders the primary full-detail horological dossier for the selected match.
 */
function renderPrimaryDossierCard(watch, rankIndex = 0) {
  const primaryCard = document.getElementById('primary-match-card');
  if (!primaryCard || !watch) return;

  const rankLabel = rankIndex === 0 ? 'RANK #01 // PRIMARY MATHEMATICAL MATCH' : `RANK #0${rankIndex + 1} // RUNNER-UP SPECIMEN INSPECTED`;

  const tagsHtml = watch.tags
    .map((tag) => `<span class="sharp-tag">${escapeHtml(tag)}</span>`)
    .join('');

  const onlineLinksHtml = watch.onlineLinks
    .map(
      (link, idx) => `
      <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="btn ${idx === 0 ? 'btn-primary' : 'btn-outline'}">
        <span>${escapeHtml(link.label)}</span>
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `
    )
    .join('');

  const storesHtml = watch.physicalStores
    .map(
      (store) => `
      <li>
        <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
        <span>${escapeHtml(store)}</span>
      </li>
    `
    )
    .join('');

  primaryCard.innerHTML = `
    <div class="dossier-main-split">
      <!-- Left Column: Bespoke SVG Watch Schematic -->
      <div class="dossier-schematic-stage">
        <div class="schematic-stage-top">
          <span>${rankLabel}</span>
          <span class="match-percentage-badge">${watch.matchScore || 98}% MATCH</span>
        </div>

        <div class="watch-schematic-canvas">
          <span class="crosshair crosshair-tl"></span>
          <span class="crosshair crosshair-tr"></span>
          <span class="crosshair crosshair-bl"></span>
          <span class="crosshair crosshair-br"></span>
          ${renderWatchVisual(watch)}
        </div>

        <div class="schematic-stage-bottom">
          <div>
            <span class="mono-label">ESTIMATED RETAIL</span>
            <div class="schematic-price-tag">${escapeHtml(watch.priceDisplay)}</div>
          </div>
          <div style="text-align: right;">
            <span class="mono-label">ORIGIN YEAR</span>
            <div><strong>${watch.year}</strong></div>
          </div>
        </div>
      </div>

      <!-- Right Column: Identity, Match Rationale & Technical Specifications Table -->
      <div class="dossier-details-col">
        <div>
          <div class="dossier-eyebrow-row">
            <span class="dossier-ref-mono">${escapeHtml(watch.brand.toUpperCase())} // REF. ${escapeHtml(watch.reference)}</span>
            <div class="dossier-tags-strip">${tagsHtml}</div>
          </div>

          <h3 class="dossier-watch-title">${escapeHtml(watch.brand)} ${escapeHtml(watch.model)}</h3>

          <div class="match-rationale-box">
            <h4><i class="fa-solid fa-compass-drafting"></i> &nbsp;WHY IT MATCHES YOUR PROFILE</h4>
            <p>${escapeHtml(watch.matchReason)}</p>
          </div>
        </div>

        <!-- Sharp 1px-Bordered Technical Specifications Table -->
        <table class="specs-ledger-table" aria-label="Technical Specifications">
          <tbody>
            <tr>
              <th>Case Diameter</th>
              <td>${escapeHtml(watch.specs.caseDiameter)} (${escapeHtml(watch.caseSize.toUpperCase())} FIT)</td>
            </tr>
            <tr>
              <th>Lug-to-Lug</th>
              <td>${escapeHtml(watch.specs.lugToLug)}</td>
            </tr>
            <tr>
              <th>Movement Caliber</th>
              <td>${escapeHtml(watch.specs.caliber)}</td>
            </tr>
            <tr>
              <th>Crystal Material</th>
              <td>${escapeHtml(watch.specs.crystal)}</td>
            </tr>
            <tr>
              <th>Water Resistance</th>
              <td>${escapeHtml(watch.specs.waterResistance)}</td>
            </tr>
            <tr>
              <th>Strap / Bracelet</th>
              <td>${escapeHtml(watch.specs.strap)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Lower Provenance History, Online Purchase Links & Physical Boutiques -->
    <div class="dossier-provenance-grid">
      <div class="provenance-history-cell">
        <h4>01 // HOROLOGICAL PROVENANCE &amp; ARCHIVE BRIEF</h4>
        <p>${escapeHtml(watch.history)}</p>
      </div>

      <div class="provenance-acquisition-cell">
        <div>
          <h4>02 // VERIFIED ONLINE ACQUISITION</h4>
          <div class="online-links-row">
            ${onlineLinksHtml}
          </div>
        </div>

        <div>
          <h4>03 // AUTHORIZED BOUTIQUES &amp; SALONS</h4>
          <ul class="physical-stores-list">
            ${storesHtml}
          </ul>
        </div>
      </div>
    </div>
  `;
}

/**
 * Renders the 2 Runner-Up alternative cards below the primary dossier.
 * Clicking a runner-up swaps it into the primary dossier view.
 */
function renderRunnerUpCards(topThreeWatches, activeIndex = 0) {
  const runnersGrid = document.getElementById('runners-up-grid');
  if (!runnersGrid) return;

  const alternatives = topThreeWatches
    .map((watch, idx) => ({ watch, idx }))
    .filter((entry) => entry.idx !== activeIndex);

  runnersGrid.innerHTML = alternatives
    .map(
      ({ watch, idx }) => `
      <article class="runner-up-card" data-runner-index="${idx}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(watch.brand)} ${escapeHtml(watch.model)} dossier">
        <div class="runner-up-schematic">
          ${renderWatchVisual(watch)}
        </div>
        <div class="runner-up-body">
          <div>
            <div class="runner-up-top">
              <span class="runner-rank-mono">RANK #0${idx + 1} // ${escapeHtml(watch.archetype.toUpperCase())}</span>
              <span class="runner-score-mono">${watch.matchScore}% MATCH</span>
            </div>
            <h4>${escapeHtml(watch.brand)} ${escapeHtml(watch.model)}</h4>
            <div class="runner-up-meta">REF. ${escapeHtml(watch.reference)} &bull; ${escapeHtml(watch.specs.caseDiameter)} &bull; ${escapeHtml(watch.priceDisplay)}</div>
          </div>
          <span class="runner-swap-cta">
            <span>LOAD INTO PRIMARY DOSSIER</span>
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </span>
        </div>
      </article>
    `
    )
    .join('');

  // Attach click & keyboard swap listeners
  runnersGrid.querySelectorAll('.runner-up-card').forEach((card) => {
    const activateSwap = () => {
      const targetIdx = parseInt(card.getAttribute('data-runner-index'), 10);
      if (isNaN(targetIdx) || !currentTopMatches[targetIdx]) return;

      renderPrimaryDossierCard(currentTopMatches[targetIdx], targetIdx);
      renderRunnerUpCards(currentTopMatches, targetIdx);

      const primaryCardEl = document.getElementById('primary-match-card');
      if (primaryCardEl) {
        primaryCardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    card.addEventListener('click', activateSwap);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateSwap();
      }
    });
  });
}

/**
 * Displays a specific watch dossier directly (when clicked from navbar search)
 * along with 2 closely related watches from the same archetype as runners-up.
 */
function displayDirectWatchDossier(watchId) {
  const targetWatch = WATCH_DATABASE.find((w) => w.id === watchId);
  if (!targetWatch) return;

  const sameArchetypeAlternatives = WATCH_DATABASE.filter(
    (w) => w.id !== targetWatch.id && w.archetype === targetWatch.archetype
  ).slice(0, 2);

  const dossierSet = [
    { ...targetWatch, matchScore: 98 },
    ...sameArchetypeAlternatives.map((w, i) => ({ ...w, matchScore: 93 - i * 3 }))
  ];

  renderResults(dossierSet, true);
}

/**
 * Escapes HTML special characters for safe DOM rendering.
 */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   9. CONTACT FORM VALIDATION & SUBMISSION FEEDBACK (contact.html)
   ========================================================================== */
/**
 * Validates the contact form fields (Full Name, Email, Subject, Message),
 * prevents page reload on submit, highlights any invalid inputs, and displays
 * an inline Swiss editorial dispatch confirmation.
 */
function initContactForm() {
  const form = document.getElementById('horomatch-contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectSelect = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  const fieldName = document.getElementById('field-name');
  const fieldEmail = document.getElementById('field-email');
  const fieldSubject = document.getElementById('field-subject');
  const fieldMessage = document.getElementById('field-message');

  const feedbackBanner = document.getElementById('contact-form-feedback');
  const feedbackText = document.getElementById('contact-feedback-text');

  // Clear error state as user types or changes selection
  [
    { input: nameInput, wrapper: fieldName },
    { input: emailInput, wrapper: fieldEmail },
    { input: subjectSelect, wrapper: fieldSubject },
    { input: messageInput, wrapper: fieldMessage }
  ].forEach(({ input, wrapper }) => {
    if (!input || !wrapper) return;
    input.addEventListener('input', () => wrapper.classList.remove('has-error'));
    input.addEventListener('change', () => wrapper.classList.remove('has-error'));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectSelect.value.trim();
    const messageVal = messageInput.value.trim();

    // 1. Validate Full Name (at least 2 characters)
    if (nameVal.length < 2) {
      fieldName.classList.add('has-error');
      isValid = false;
    } else {
      fieldName.classList.remove('has-error');
    }

    // 2. Validate Email Format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      fieldEmail.classList.add('has-error');
      isValid = false;
    } else {
      fieldEmail.classList.remove('has-error');
    }

    // 3. Validate Subject Selection
    if (!subjectVal) {
      fieldSubject.classList.add('has-error');
      isValid = false;
    } else {
      fieldSubject.classList.remove('has-error');
    }

    // 4. Validate Message Length (at least 10 characters)
    if (messageVal.length < 10) {
      fieldMessage.classList.add('has-error');
      isValid = false;
    } else {
      fieldMessage.classList.remove('has-error');
    }

    if (!isValid) {
      if (feedbackBanner) feedbackBanner.classList.remove('is-visible');
      return;
    }

    // Display inline Swiss editorial confirmation
    if (feedbackBanner && feedbackText) {
      feedbackText.textContent = `Thank you, ${nameVal}! Your "${subjectVal}" message has been logged. For direct inquiries or watch suggestions, you can also reach us anytime at contacthoromatch@gmail.com (we'll reply to ${emailVal}).`;
      feedbackBanner.classList.add('is-visible');
    }

    form.reset();
  });
}

/* ==========================================================================
   10. HOROLOGY 101 ACCORDION & COMPLICATIONS GUIDE (horology.html)
   ========================================================================== */
/**
 * Initializes the interactive expandable Horology 101 technical glossary
 * accordion on horology.html.
 */
function initHorologyAccordion() {
  const accordionContainer = document.getElementById('horology-accordion');
  if (!accordionContainer) return;

  const cards = accordionContainer.querySelectorAll('.accordion-card');

  cards.forEach((card) => {
    const trigger = card.querySelector('.accordion-trigger');
    const icon = card.querySelector('.accordion-icon-box i');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));

      if (icon) {
        icon.classList.toggle('fa-minus', isOpen);
        icon.classList.toggle('fa-plus', !isOpen);
      }
    });
  });
}

/**
 * Dynamically renders the 5 signature horological complications on horology.html,
 * pulling live matching watch specimens directly from WATCH_DATABASE and rendering
 * their custom SVG schematic + a direct link to open their full dossier in finder.html.
 */
function renderComplicationExamples() {
  const grid = document.getElementById('complications-ledger-grid');
  if (!grid || typeof WATCH_DATABASE === 'undefined') return;

  const complicationsData = [
    {
      code: "COMPLICATION 01 // DUAL TIME",
      category: "GMT / 24-HOUR TRAVELER",
      title: "GMT & Dual-Time Zone Tracking",
      description:
        "Originally developed in the 1950s for transcontinental commercial airline pilots, a GMT watch adds a geared fourth central hand that completes one full rotation every 24 hours against a 24-hour scale. This allows travelers to track home time and local time simultaneously at a glance.",
      useCase: "IDEAL FOR: CROSS-BORDER TRAVEL & GLOBAL COLLABORATION",
      specimenId: "farer-lander-iv-gmt"
    },
    {
      code: "COMPLICATION 02 // ELAPSED TIME",
      category: "CHRONOGRAPH & TACHYMETER",
      title: "Chronograph Stopwatch & Tachymeter Scale",
      description:
        "Controlled by start, stop, and reset pushers flanking the crown, a chronograph engages a secondary gear train to measure elapsed seconds, minutes, and hours independently of the main timekeeping hands. Paired with a bezel tachymeter scale, it can also compute speed over a fixed distance.",
      useCase: "IDEAL FOR: AEROSPACE, MOTORSPORT & ESPRESSO EXTRACTION TIMING",
      specimenId: "omega-speedmaster-moonwatch"
    },
    {
      code: "COMPLICATION 03 // SUBMERSIBLE SAFETY",
      category: "UNIDIRECTIONAL DIVE BEZEL",
      title: "120-Click Unidirectional Rotating Dive Bezel",
      description:
        "Before descending, a diver aligns the bezel's zero triangle with the minute hand to read elapsed bottom time along the 60-minute track. Because the ratcheted bezel rotates only counter-clockwise, any accidental bump underwater can only overstate elapsed time—never endangering oxygen reserves.",
      useCase: "IDEAL FOR: SCUBA DIVING, COOKING & EVERYDAY INTERVAL TIMING",
      specimenId: "baltic-aquascaphe-classic"
    },
    {
      code: "COMPLICATION 04 // CONCEPT DISPLAY",
      category: "SINGLE-HAND & KINETIC TIMEKEEPING",
      title: "Single-Hand & Non-Traditional Time Display",
      description:
        "Inspired by early sundials and 18th-century scientific tower clocks, single-hand and concept movements remove the frantic ticking second and minute hands. The dial is subdivided into 5-minute markers so a single needle-sharp pointer (or orbiting disc) indicates time in calm, deliberate chapters.",
      useCase: "IDEAL FOR: ARCHITECTURAL MINIMALISTS & MINDFUL SLOW LIVING",
      specimenId: "meistersinger-neo-single-hand"
    },
    {
      code: "COMPLICATION 05 // EXPEDITION NAVIGATION",
      category: "INTERNAL COMPASS RING",
      title: "Internal Rotating Solar Compass Bezel",
      description:
        "Operated by a dedicated secondary crown at 4 o'clock, an internal rotating compass ring lets mountaineers determine cardinal directions using the sun. In the Northern Hemisphere, pointing the hour hand at the sun places due South halfway between the hour hand and 12 o'clock.",
      useCase: "IDEAL FOR: ALPINE TREKKING, FIELD NAVIGATION & OVERLANDING",
      specimenId: "seiko-alpinist-spb121"
    }
  ];

  grid.innerHTML = complicationsData
    .map((comp) => {
      const watch = WATCH_DATABASE.find((w) => w.id === comp.specimenId) || WATCH_DATABASE[0];

      return `
        <article class="complication-row-card">
          <!-- Left Column: Complication Explanation -->
          <div class="complication-theory-col">
            <div>
              <div class="complication-top-tags">
                <span class="complication-code-badge">${escapeHtml(comp.code)}</span>
                <span class="mono-label">${escapeHtml(comp.category)}</span>
              </div>
              <h3>${escapeHtml(comp.title)}</h3>
              <p>${escapeHtml(comp.description)}</p>
            </div>
            <div class="complication-use-case">
              <span>APPLICATION //</span> ${escapeHtml(comp.useCase)}
            </div>
          </div>

          <!-- Right Column: Live Matching Watch Specimen from WATCH_DATABASE -->
          <div class="complication-specimen-col">
            <div class="complication-watch-schematic">
              ${renderWatchVisual(watch)}
            </div>

            <div class="complication-watch-info">
              <div>
                <span class="mono-brass">ARCHIVE SPECIMEN // REF. ${escapeHtml(watch.reference)}</span>
                <h4>${escapeHtml(watch.brand)} ${escapeHtml(watch.model)}</h4>
              </div>

              <div class="complication-watch-specs">
                <div><strong>CALIBER:</strong> ${escapeHtml(watch.specs.caliber)}</div>
                <div><strong>DIMENSIONS:</strong> ${escapeHtml(watch.specs.caseDiameter)} &bull; L2L ${escapeHtml(watch.specs.lugToLug)}</div>
                <div><strong>WATER RESISTANCE:</strong> ${escapeHtml(watch.specs.waterResistance)} &bull; <strong>${escapeHtml(watch.priceDisplay)}</strong></div>
              </div>

              <div>
                <a href="finder.html?watch=${encodeURIComponent(watch.id)}" class="btn btn-outline" style="padding: 0.7rem 1.2rem;">
                  <span>Inspect Full Dossier</span>
                  <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/**
 * Prevents YouTube "Error 153" when horology.html is opened locally via `file://`.
 * Keeps the standard YouTube <iframe> on http:// or https://, and replaces it on
 * `file://` with a Swiss Horology Editorial Video Poster Card that opens the
 * interview cleanly on YouTube in a new tab.
 */
function initHorologyVideoFallback() {
  const videoContainer = document.getElementById('horobox-video-container');
  if (!videoContainer) return;

  if (window.location.protocol === 'file:') {
    videoContainer.innerHTML = `
      <a
        href="https://www.youtube.com/watch?v=em1h5iaMMFY"
        target="_blank"
        rel="noopener noreferrer"
        class="video-poster-fallback-card"
        aria-label="Watch İyi saat nedir? / HOROBOX kurucusu Serdar Oal &amp; Fatih Altaylı on YouTube"
      >
        <span class="video-poster-play-box" aria-hidden="true">
          <i class="fa-solid fa-play"></i>
        </span>
        <span class="video-poster-label-mono">WATCH ON YOUTUBE // 01:09:36</span>
        <span class="video-poster-title">İyi saat nedir? &mdash; HOROBOX kurucusu Serdar Oal &amp; Fatih Altaylı</span>
      </a>
    `;
  }
}
