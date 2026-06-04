const VALID_EMAIL = "jesusarambulotech@gmail.com";
const INITIAL_PASSWORD = "0506AramCal";
const SPLASH_DURATION = 4000;
const ACCOUNTS_STORAGE_KEY = "code_visual_accounts_v1";
const OFFICIAL_LOGOS = {
  blue: "./assets/visualcore-logo-blue.png",
  white: "./assets/visualcore-logo-white.png"
};

const icons = {
  home: "H",
  brands: "B",
  add: "+",
  resources: "R",
  profile: "P",
  back: "<",
  search: "?",
  filter: "=",
  copy: "C",
  download: "D",
  share: "S",
  check: "✓",
  alert: "!",
  image: "I",
  type: "T",
  palette: "P",
  file: "F",
  package: "K",
  upload: "U",
  star: "*",
  shield: "S",
  heart: "H",
  gem: "G",
  target: "T",
  eye: "E",
  grid: "G",
  moon: "M",
  sun: "S",
  trash: "X",
  archive: "A",
  phone: "P",
  layers: "L",
  wand: "W",
  mail: "@",
  drive: "D",
  whatsapp: "W",
  chevron: ">"
};

const tabs = [
  { id: "inicio", label: "Inicio", icon: "home" },
  { id: "marcas", label: "Marcas", icon: "brands" },
  { id: "agregar", label: "Agregar", icon: "add" },
  { id: "recursos", label: "Recursos", icon: "resources" },
  { id: "perfil", label: "Perfil", icon: "profile" }
];

const brandData = [
  {
    id: "nexo",
    name: "Estudio Nexo",
    category: "Diseño · Tecnología",
    client: "Nexo Group",
    status: "Cliente activo",
    type: "Clientes",
    favorite: true,
    font: "Poppins + Inter",
    updated: "Hoy",
    logo: "N",
    colors: ["#0F1115", "#3D5AFE", "#F2F2F2", "#FFFFFF"],
    mission: "Crear soluciones de diseño que conecten marcas con personas.",
    vision: "Ser un estudio de referencia por creatividad, estrategia y calidad visual.",
    dna: {
      purpose: "Conectar ideas con impacto visual.",
      personality: "Creativa, moderna, cercana y estratégica.",
      values: "Calidad, colaboración, honestidad y consistencia.",
      archetype: "El Creador"
    }
  },
  {
    id: "bruma",
    name: "Café Bruma",
    category: "Alimentos · Bebidas",
    client: "Bruma Coffee",
    status: "En desarrollo",
    type: "Clientes",
    favorite: false,
    font: "Playfair + Inter",
    updated: "Ayer",
    logo: "B",
    colors: ["#2B1A12", "#C8945D", "#F4E9D8", "#FFFFFF"],
    mission: "Crear experiencias cálidas alrededor del café de especialidad.",
    vision: "Convertir cada taza en un momento memorable y cercano.",
    dna: {
      purpose: "Acompañar pausas reales con sabor y calma.",
      personality: "Cálida, artesanal, honesta y sensorial.",
      values: "Origen, calidad, cercanía y tradición.",
      archetype: "El Cuidador"
    }
  },
  {
    id: "vertice",
    name: "Vértice Inmobiliaria",
    category: "Inmobiliaria",
    client: "Grupo Vértice",
    status: "Aprobado",
    type: "Clientes",
    favorite: true,
    font: "Montserrat + Roboto",
    updated: "Hace 3 días",
    logo: "V",
    colors: ["#0B253A", "#2D9CDB", "#EAF4FA", "#FFFFFF"],
    mission: "Conectar personas con espacios que impulsen nuevas etapas.",
    vision: "Ser una inmobiliaria reconocida por confianza, claridad y gestión eficiente.",
    dna: {
      purpose: "Simplificar decisiones importantes de vivienda e inversión.",
      personality: "Profesional, segura, clara y confiable.",
      values: "Transparencia, compromiso, asesoría y precisión.",
      archetype: "El Gobernante"
    }
  },
  {
    id: "lumen",
    name: "Lumen Studio",
    category: "Creativo · Fotografía",
    client: "Proyecto propio",
    status: "Personal",
    type: "Personales",
    favorite: false,
    font: "Sora + Inter",
    updated: "Hace 1 semana",
    logo: "L",
    colors: ["#111111", "#F7C948", "#F4F4F5", "#FFFFFF"],
    mission: "Capturar historias visuales con intención, luz y sensibilidad.",
    vision: "Ser un estudio creativo referente en narrativa visual contemporánea.",
    dna: {
      purpose: "Hacer visible la emoción detrás de cada proyecto.",
      personality: "Artística, sensible, moderna y editorial.",
      values: "Detalle, estética, emoción y autenticidad.",
      archetype: "El Creador"
    }
  }
];

const resourceTools = [
  ["recurso-paletas", "Generador de paletas", "Crea combinaciones cromáticas desde un color base.", "palette"],
  ["recurso-conversor", "Conversor de color", "Convierte HEX, RGB, CMYK y Pantone.", "wand"],
  ["recurso-contraste", "Validador de contraste", "Comprueba legibilidad entre texto y fondo.", "shield"],
  ["recurso-area", "Calculadora de área segura", "Define el espacio libre alrededor del logo.", "target"],
  ["recurso-plantillas", "Plantillas de marca", "Modelos rápidos para guías de identidad visual.", "file"],
  ["recurso-checklist", "Checklist de entrega", "Lista de elementos para enviar al cliente.", "check"],
  ["recurso-compresor", "Compresor de kit", "Agrupa archivos de marca en un ZIP.", "package"],
  ["recurso-inspiracion", "Inspiración visual", "Referencias para sistemas de marca.", "star"]
];

const primaryPalette = [
  { name: "Negro Tech", hex: "#02040A", rgb: "2, 4, 10", cmyk: "80, 60, 0, 96" },
  { name: "Azul eléctrico", hex: "#005BFF", rgb: "0, 91, 255", cmyk: "100, 64, 0, 0" },
  { name: "Blanco interfaz", hex: "#F8FBFF", rgb: "248, 251, 255", cmyk: "3, 2, 0, 0" }
];

const categories = ["Todas", "Clientes", "Personales", "Favoritas", "Archivadas"];

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function defaultAccount() {
  return {
    id: "default-user",
    name: "Jesús Arámbulo",
    email: VALID_EMAIL,
    role: "Diseñador gráfico / Creativo publicitario",
    password: INITIAL_PASSWORD
  };
}

function sanitizeAccount(account) {
  const email = String(account?.email || "").trim();
  const password = String(account?.password || "");
  if (!email || !password) return null;
  return {
    id: String(account?.id || `user-${Date.now()}`),
    name: String(account?.name || email.split("@")[0]).trim(),
    email,
    role: String(account?.role || "Creativo").trim(),
    password
  };
}

function loadAccounts() {
  let accounts = [];
  try {
    const stored = JSON.parse(localStorage.getItem(ACCOUNTS_STORAGE_KEY) || "[]");
    if (Array.isArray(stored)) {
      accounts = stored.map(sanitizeAccount).filter(Boolean);
    }
  } catch {
    accounts = [];
  }

  const demo = defaultAccount();
  if (!accounts.some((account) => normalizeEmail(account.email) === normalizeEmail(demo.email))) {
    accounts.unshift(demo);
  }
  return accounts;
}

function saveAccounts() {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(state.accounts));
  } catch {
    // Local storage can be blocked in private browsing; the session still works in memory.
  }
}

function findAccount(email) {
  const normalized = normalizeEmail(email);
  return state.accounts.find((account) => normalizeEmail(account.email) === normalized) || null;
}

function getCurrentUser() {
  return state.currentUser || findAccount(state.loginEmail) || state.accounts[0] || defaultAccount();
}

const svgIcons = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M10 20v-6h4v6"/></svg>',
  brands: '<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z"/><path d="M9 9h6v6H9z"/></svg>',
  add: '<svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  resources: '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4z"/><path d="M13 4h7v7h-7z"/><path d="M4 13h7v7H4z"/><path d="M13 13h7v7h-7z"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 18h4"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
  search: '<svg viewBox="0 0 24 24"><path d="M10.8 18a7.2 7.2 0 1 0 0-14.4 7.2 7.2 0 0 0 0 14.4Z"/><path d="m16.2 16.2 4.2 4.2"/></svg>',
  filter: '<svg viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M7 12h10"/><path d="M10 17h4"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><path d="M8 8h11v11H8z"/><path d="M5 16H4V5h11v1"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M18 8a3 3 0 1 0-2.8-4"/><path d="M6 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/><path d="M18 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/><path d="m8.8 15.5 6.4-3.2"/><path d="m8.8 18.5 6.4 3.2"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 7"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><path d="M12 8v5"/><path d="M12 17h.01"/><path d="M10.3 4.6 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.6a2 2 0 0 0-3.4 0Z"/></svg>',
  image: '<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="m4 16 5-5 4 4 2-2 5 5"/><path d="M16 9h.01"/></svg>',
  type: '<svg viewBox="0 0 24 24"><path d="M5 5h14"/><path d="M12 5v14"/><path d="M8 19h8"/></svg>',
  palette: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18h1.2a2.3 2.3 0 0 0 1.4-4.1 1.5 1.5 0 0 1 .9-2.7H17a4 4 0 0 0 4-4C21 6.2 17 3 12 3Z"/><path d="M7.5 11h.01"/><path d="M9.5 7.5h.01"/><path d="M14.5 7.5h.01"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h6"/></svg>',
  package: '<svg viewBox="0 0 24 24"><path d="m4 7 8-4 8 4-8 4Z"/><path d="M4 7v10l8 4 8-4V7"/><path d="M12 11v10"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M12 20V9"/><path d="m7 14 5-5 5 5"/><path d="M5 4h14"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.4 2.8 8.3 7 10 4.2-1.7 7-5.6 7-10V6Z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M20.8 5.7a5 5 0 0 0-7.1 0L12 7.4l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.2a5 5 0 0 0 0-7.1Z"/></svg>',
  gem: '<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9Z"/><path d="M2 9h20"/><path d="m8 9 4 12 4-12"/></svg>',
  target: '<svg viewBox="0 0 24 24"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"/><path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/><path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M4 12h16"/><path d="M12 4v16"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.9 19.1 1.4-1.4"/><path d="m17.7 6.3 1.4-1.4"/></svg>',
  drive: '<svg viewBox="0 0 24 24"><path d="m8 3-6 10 4 8h12l4-8-6-10Z"/><path d="M8 3h8l6 10h-8Z"/><path d="M2 13h12l4 8"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24"><path d="M4 20.5 5.3 16A8 8 0 1 1 8 18.7Z"/><path d="M9.5 8.7c.2 2.8 2 4.7 4.8 5l1.2-1.2 2 1.2c-.2 1.1-1.1 2-2.2 2-4.6-.2-7-2.7-7.2-7.2 0-1.1.9-2 2-2.2l1.2 2Z"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  wand: '<svg viewBox="0 0 24 24"><path d="m15 4 5 5L8 21l-5-5Z"/><path d="m14 5 5 5"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/></svg>'
};

const state = {
  splash: true,
  screen: "login",
  selectedBrand: "nexo",
  dark: false,
  loginEmail: "",
  loginPassword: "",
  loginError: "",
  accounts: loadAccounts(),
  currentUser: null,
  password: INITIAL_PASSWORD,
  remember: false,
  registerName: "",
  registerEmail: "",
  registerRole: "",
  registerPassword: "",
  registerError: "",
  resetEmail: "",
  resetCode: "",
  resetPassword: "",
  resetSent: false,
  resetError: "",
  search: "",
  category: "Todas",
  safeX: 28,
  valid: true,
  guide: true,
  paletteBase: "#005BFF",
  converterHex: "#005BFF",
  contrastFg: "#F8FBFF",
  contrastBg: "#02040A",
  exportDone: false,
  addError: "",
  draftSavedAt: "",
  uploadedPdf: "",
  driveSynced: false,
  loading: false,
  generatedFiles: [],
  newBrand: {
    name: "",
    category: "",
    client: "",
    status: "En desarrollo",
    description: "",
    mission: "",
    vision: "",
    purpose: "",
    personality: "",
    values: "",
    archetype: "",
    logo: "",
    colors: "#02040A, #005BFF, #F8FBFF",
    typography: "",
    files: ""
  },
  toast: "",
  actionBack: "inicio",
  actionDetail: {
    title: "Detalle",
    subtitle: "Acción de VisualCore",
    message: "Flujo preparado dentro del prototipo.",
    icon: "wand",
    primaryAction: "completeAction",
    primaryLabel: "Marcar como listo",
    meta: []
  }
};

const app = document.querySelector("#app");
let toastTimer = 0;
let dragScrollState = null;
let suppressDragClick = false;
let suppressTapClickUntil = 0;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function icon(name) {
  return `<span class="vc-icon" aria-hidden="true">${svgIcons[name] || escapeHtml(icons[name] || "·")}</span>`;
}

function officialLogo(variant = "white", className = "") {
  const logoVariant = OFFICIAL_LOGOS[variant] ? variant : "white";
  return `<img class="vc-official-logo is-${logoVariant} ${className}" src="${OFFICIAL_LOGOS[logoVariant]}" alt="VisualCore" />`;
}

function normalizeHex(value, fallback = "#005BFF") {
  const raw = String(value || "").trim().replace("#", "");
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return `#${raw.split("").map((char) => char + char).join("").toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw.toUpperCase()}`;
  return fallback;
}

function hexToRgb(hex) {
  const value = normalizeHex(hex).slice(1);
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
}

function hexToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rp = r / 255;
  const gp = g / 255;
  const bp = b / 255;
  const max = Math.max(rp, gp, bp);
  const min = Math.min(rp, gp, bp);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const delta = max - min;
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    if (max === rp) h = (gp - bp) / delta + (gp < bp ? 6 : 0);
    if (max === gp) h = (bp - rp) / delta + 2;
    if (max === bp) h = (rp - gp) / delta + 4;
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToHex(h, s, l) {
  const hue = (((h % 360) + 360) % 360) / 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const light = Math.max(0, Math.min(100, l)) / 100;
  const hueToRgb = (p, q, t) => {
    let next = t;
    if (next < 0) next += 1;
    if (next > 1) next -= 1;
    if (next < 1 / 6) return p + (q - p) * 6 * next;
    if (next < 1 / 2) return q;
    if (next < 2 / 3) return p + (q - p) * (2 / 3 - next) * 6;
    return p;
  };
  let r = light;
  let g = light;
  let b = light;
  if (sat !== 0) {
    const q = light < 0.5 ? light * (1 + sat) : light + sat - light * sat;
    const p = 2 * light - q;
    r = hueToRgb(p, q, hue + 1 / 3);
    g = hueToRgb(p, q, hue);
    b = hueToRgb(p, q, hue - 1 / 3);
  }
  return `#${[r, g, b].map((n) => Math.round(n * 255).toString(16).padStart(2, "0").toUpperCase()).join("")}`;
}

function generatedPalette(baseHex) {
  const base = normalizeHex(baseHex);
  const hsl = hexToHsl(base);
  return [
    ["Base", base],
    ["Profundo", hslToHex(hsl.h, hsl.s, Math.max(12, hsl.l - 26))],
    ["Análogo", hslToHex(hsl.h + 28, Math.max(42, hsl.s - 4), hsl.l)],
    ["Contraste", hslToHex(hsl.h + 180, Math.max(46, hsl.s - 10), Math.min(78, hsl.l + 6))],
    ["Suave", hslToHex(hsl.h, Math.max(24, hsl.s - 34), Math.min(92, hsl.l + 34))]
  ];
}

function rgbToCmyk({ r, g, b }) {
  const rp = r / 255;
  const gp = g / 255;
  const bp = b / 255;
  const k = 1 - Math.max(rp, gp, bp);
  if (k === 1) return "0, 0, 0, 100";
  const c = Math.round(((1 - rp - k) / (1 - k)) * 100);
  const m = Math.round(((1 - gp - k) / (1 - k)) * 100);
  const y = Math.round(((1 - bp - k) / (1 - k)) * 100);
  return `${c}, ${m}, ${y}, ${Math.round(k * 100)}`;
}

function contrastRatio(fgHex, bgHex) {
  const luminance = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    const channels = [r, g, b].map((value) => {
      const next = value / 255;
      return next <= 0.03928 ? next / 12.92 : ((next + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const light = Math.max(luminance(fgHex), luminance(bgHex));
  const dark = Math.min(luminance(fgHex), luminance(bgHex));
  return (light + 0.05) / (dark + 0.05);
}

function getBrand() {
  return brandData.find((item) => item.id === state.selectedBrand) || brandData[0];
}

function filteredBrands() {
  const query = state.search.trim().toLowerCase();
  return brandData.filter((item) => {
    const categoryMatch =
      state.category === "Todas" ||
      item.type === state.category ||
      (state.category === "Favoritas" && item.favorite) ||
      (state.category === "Archivadas" && item.status === "Archivada");
    const searchable = [item.name, item.category, item.client, item.status, item.font, ...item.colors].join(" ").toLowerCase();
    return categoryMatch && (!query || searchable.includes(query));
  });
}

function slugify(value) {
  const base = String(value || "marca")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  let id = base || "marca";
  let suffix = 2;
  while (brandData.some((item) => item.id === id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }
  return id;
}

function parseColorList(value) {
  const colors = String(value || "")
    .split(/[,\s]+/)
    .map((item) => normalizeHex(item, ""))
    .filter((item) => /^#[0-9A-F]{6}$/.test(item));
  return [...colors, "#02040A", "#005BFF", "#F8FBFF", "#FFFFFF"].slice(0, 4);
}

function brandSummary(brand = getBrand()) {
  return [
    `VisualCore · ${brand.name}`,
    `Categoría: ${brand.category}`,
    `Cliente: ${brand.client}`,
    `Estado: ${brand.status}`,
    `Colores: ${brand.colors.join(", ")}`,
    `Tipografías: ${brand.font}`,
    `Misión: ${brand.mission}`
  ].join("\n");
}

function trackGeneratedFile(name, type = "Archivo") {
  state.generatedFiles = [
    { name, type, created: "Ahora" },
    ...state.generatedFiles
  ].slice(0, 8);
}

function downloadTextFile(filename, content, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 500);
  trackGeneratedFile(filename, "Descarga");
  showToast(`${filename} generado.`);
}

function buildLogoSvg(brand = getBrand()) {
  const [bg, accent] = brand.colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${bg}"/>
      <stop offset="1" stop-color="${accent}"/>
    </linearGradient>
  </defs>
  <rect width="900" height="600" rx="42" fill="#02040A"/>
  <rect x="120" y="90" width="660" height="420" rx="34" fill="url(#g)"/>
  <text x="450" y="345" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="190" font-weight="900" fill="#F8FBFF">${escapeHtml(brand.logo)}</text>
  <text x="450" y="430" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="700" fill="#F8FBFF">${escapeHtml(brand.name)}</text>
</svg>`;
}

function downloadLogo() {
  const brand = getBrand();
  downloadTextFile(`${brand.id}-logo.svg`, buildLogoSvg(brand), "image/svg+xml;charset=utf-8");
}

function downloadBrandFile(title = "Archivo") {
  const brand = getBrand();
  const safeTitle = slugify(title).replace(/-\d+$/, "");
  const content = `${title}\n\n${brandSummary(brand)}\n\nGenerado desde VisualCore.`;
  downloadTextFile(`${brand.id}-${safeTitle}.txt`, content);
}

function downloadBrandPackage() {
  const brand = getBrand();
  const manifest = {
    app: "VisualCore",
    generatedAt: new Date().toISOString(),
    brand: {
      name: brand.name,
      category: brand.category,
      client: brand.client,
      status: brand.status,
      colors: brand.colors,
      typography: brand.font,
      mission: brand.mission,
      vision: brand.vision,
      dna: brand.dna
    },
    files: ["logo.svg", "manual.pdf", "paleta.css", "tipografias.txt", "mockups.txt"]
  };
  state.exportDone = true;
  downloadTextFile(`${brand.id}-brand-kit.json`, JSON.stringify(manifest, null, 2), "application/json;charset=utf-8");
}

async function shareBrand() {
  const brand = getBrand();
  const text = brandSummary(brand);
  if (navigator.share) {
    try {
      await navigator.share({ title: brand.name, text });
      showToast("Marca compartida.");
      return;
    } catch {
      // User may cancel the native share sheet.
    }
  }
  await copyText(text);
  showToast("Resumen copiado para compartir.");
}

function isAuthScreen() {
  return ["login", "registro", "recuperar"].includes(state.screen);
}

function showNav() {
  return !isAuthScreen();
}

function activeNavTab() {
  if (tabs.some((tab) => tab.id === state.screen)) return state.screen;
  if (["detalle", "logo", "colores", "tipografia", "validador", "aplicaciones", "correctos", "incorrectos", "archivos", "exportar"].includes(state.screen)) return "marcas";
  if (state.screen.startsWith("recurso-")) return "recursos";
  if (state.screen === "accion") {
    if (["perfil", "recursos", "agregar", "inicio", "marcas"].includes(state.actionBack)) return state.actionBack;
    if (state.actionBack?.startsWith("recurso-")) return "recursos";
    return "marcas";
  }
  return "inicio";
}

function screen(body, nav = showNav()) {
  const withNav = isAuthScreen() ? false : nav || showNav();
  return `<div class="vc-screen ${withNav ? "with-nav" : ""}">${body}</div>`;
}

function header(title, subtitle = "", backTo = "") {
  return `
    <header class="vc-header ${backTo ? "is-sticky" : ""}">
      ${backTo ? `<button class="vc-icon-btn" data-screen="${backTo}" aria-label="Volver">${icon("back")}</button>` : ""}
      ${title ? `<h1>${escapeHtml(title)}</h1>` : ""}
      ${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}
    </header>
  `;
}

function logo(item = getBrand(), size = "md") {
  const colors = item.colors;
  return `
    <span class="vc-logo ${size}" style="background: linear-gradient(135deg, ${colors[0]}, ${colors[1]});">
      ${escapeHtml(item.logo)}
    </span>
  `;
}

function sectionTitle(title, action = "") {
  return `<div class="vc-section-title"><h2>${escapeHtml(title)}</h2>${action}</div>`;
}

function carousel(id, items, options = {}) {
  const className = options.className || "";
  return `
    <div class="vc-carousel ${className}">
      <div class="vc-carousel-track" data-drag-scroll data-carousel="${escapeHtml(id)}">
        ${items.join("")}
      </div>
    </div>
  `;
}

function button(label, options = {}) {
  const variant = options.variant || "secondary";
  const attrs = Object.entries(options.attrs || {}).map(([key, value]) => `${key}="${escapeHtml(value)}"`).join(" ");
  const iconHtml = options.icon ? icon(options.icon) : "";
  return `<button type="button" class="vc-btn ${variant}" ${attrs}>${iconHtml}${escapeHtml(label)}</button>`;
}

function getActivatableTarget(target) {
  const element = target?.nodeType === 3 ? target.parentElement : target;
  return element?.closest?.("[data-copy], [data-brand], [data-category], [data-action], [data-screen]") || null;
}

function metric(label, value) {
  return `<article class="vc-metric"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></article>`;
}

function infoCard(iconName, title, text) {
  return `
    <article class="vc-card vc-info-card">
      ${icon(iconName)}
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(text)}</p>
      <button class="vc-inline-action" data-copy="${escapeHtml(`${title}: ${text}`)}">${icon("copy")}Copiar</button>
    </article>
  `;
}

function colorCard(color) {
  return `
    <button class="vc-color-card" data-copy="${escapeHtml(color.hex)}" aria-label="Copiar ${escapeHtml(color.name)}">
      <span style="background: ${escapeHtml(color.hex)};"></span>
      <strong>${escapeHtml(color.name)}</strong>
      <small>${escapeHtml(color.hex)}</small>
      ${color.rgb ? `<small>RGB ${escapeHtml(color.rgb)}</small>` : ""}
      ${color.cmyk ? `<small>CMYK ${escapeHtml(color.cmyk)}</small>` : ""}
    </button>
  `;
}

function brandColorCards(brand = getBrand()) {
  return brand.colors.map((hex, index) => {
    const rgb = hexToRgb(hex);
    return colorCard({
      name: `Color ${index + 1}`,
      hex,
      rgb: `${rgb.r}, ${rgb.g}, ${rgb.b}`,
      cmyk: rgbToCmyk(rgb)
    });
  }).join("");
}

function brandCard(item, compact = false) {
  return `
    <button class="vc-card vc-brand-card" data-brand="${escapeHtml(item.id)}">
      ${logo(item, compact ? "sm" : "md")}
      <span class="vc-flex-1">
        <strong>${escapeHtml(item.name)}</strong>
        <small>${escapeHtml(item.category)}</small>
        <small>${compact ? `Estado: ${item.status}` : `${item.font} · ${item.updated}`}</small>
      </span>
      ${icon("chevron")}
    </button>
  `;
}

function fontCard(name, use, sample, weight) {
  return `
    <article class="vc-card vc-font-card">
      <strong style="font-weight: ${weight};">Aa</strong>
      <span>
        <h3>${escapeHtml(name)}</h3>
        <p>${escapeHtml(use)}</p>
        <small>${escapeHtml(sample)}<br />0123456789</small>
      </span>
    </article>
  `;
}

function navHtml() {
  const active = activeNavTab();
  return `
    <nav class="vc-nav" aria-label="Navegación principal">
      ${tabs.map((tab) => `
        <button class="${active === tab.id ? "active" : ""}" data-screen="${tab.id}">
          ${icon(tab.icon)}
          <span>${escapeHtml(tab.label)}</span>
        </button>
      `).join("")}
    </nav>
  `;
}

function contextPanel() {
  return `
    <aside class="vc-context">
      <span class="vc-context-badge">${icon("shield")} VISUALCORE</span>
      <h1>Biblioteca viva para sistemas de marca.</h1>
      <p>Gestiona identidad, paletas, tipografías, validadores, archivos y entregables desde una experiencia compacta.</p>
      <div class="vc-context-board">
        <div class="vc-context-tile">
          <strong>${brandData.length} marcas</strong>
          <small>Clientes, personales y favoritos.</small>
          <div class="vc-context-strip">
            <span style="background:#02040A"></span>
            <span style="background:#005BFF"></span>
            <span style="background:#F8FBFF"></span>
          </div>
        </div>
        <div class="vc-context-tile">
          <strong>${12 + state.generatedFiles.length} kits</strong>
          <small>Logos, manuales y recursos listos.</small>
          <div class="vc-context-strip">
            <span style="background:#02040A"></span>
            <span style="background:#005BFF"></span>
            <span style="background:#F8FBFF"></span>
          </div>
        </div>
      </div>
    </aside>
  `;
}

function shell(content) {
  if (state.splash) {
    return `
      <main class="vc-root vc-root-splash">
        <section class="vc-phone vc-phone-splash">
          <div class="vc-splash" role="status" aria-live="polite" aria-label="Cargando VisualCore">
            ${officialLogo("white", "is-splash")}
          </div>
        </section>
      </main>
    `;
  }

  const withNav = showNav();
  const withFab = withNav && ["inicio", "marcas", "recursos", "perfil"].includes(state.screen);
  return `
    <main class="vc-root ${state.dark ? "dark" : ""}">
      <section class="vc-phone">
        <div class="vc-status"><span>9:41</span><span>● ● ▰</span></div>
        <div class="vc-notch"></div>
        <div class="vc-viewport">${content}</div>
        ${withNav ? navHtml() : ""}
        ${withFab ? `<button class="vc-fab" data-screen="agregar" aria-label="Agregar marca">${icon("add")}</button>` : ""}
        ${state.loading ? `
          <div class="vc-loading" role="status" aria-live="polite">
            <div class="vc-loading-card">
              <div class="vc-loading-logo">${officialLogo("white", "is-loading")}</div>
              <strong>VisualCore</strong>
              <small>Preparando tu espacio visual</small>
              <div class="vc-loading-bar"><span></span></div>
            </div>
          </div>
        ` : ""}
      </section>
      ${state.toast ? `<div class="vc-toast">${escapeHtml(state.toast)}</div>` : ""}
    </main>
  `;
}

function renderLogin() {
  return screen(`
    <section class="vc-auth">
      <div class="vc-auth-brand is-login">
        <div class="vc-auth-logo">${officialLogo()}</div>
        <div>
          <h1>Code Visual</h1>
          <p>Accede a tus marcas, kits y recursos visuales desde un solo lugar.</p>
        </div>
      </div>
      <article class="vc-card vc-stack">
        <label class="vc-field">
          <span>Correo</span>
          <input data-state="loginEmail" value="${escapeHtml(state.loginEmail)}" placeholder="usuario@email.com" type="email" autocomplete="email" />
        </label>
        <label class="vc-field">
          <span>Contraseña</span>
          <input data-state="loginPassword" value="${escapeHtml(state.loginPassword)}" placeholder="••••••••" type="password" autocomplete="current-password" />
        </label>
        ${state.loginError ? `<div class="vc-alert">${escapeHtml(state.loginError)}</div>` : ""}
        <div class="vc-row">
          <button class="vc-text-btn" data-action="remember">${state.remember ? "✓ " : ""}Recordarme</button>
          <button class="vc-text-btn" data-screen="recuperar">Olvidé mi contraseña</button>
        </div>
        ${button("Iniciar sesión", { variant: "primary", icon: "shield", attrs: { "data-action": "login" } })}
        <div class="vc-divider">o</div>
        ${button("Crear cuenta nueva", { attrs: { "data-screen": "registro" } })}
      </article>
      <p class="vc-note">Biblioteca centralizada de identidad visual.</p>
    </section>
  `, false);
}

function renderRegister() {
  return screen(`
    <section class="vc-auth">
      <div class="vc-auth-brand">
        <div class="vc-auth-logo">${officialLogo()}</div>
        <div>
          <h1>Crea tu cuenta</h1>
          <p>Organiza marcas, archivos y guías visuales para trabajar más rápido.</p>
        </div>
      </div>
      <article class="vc-card vc-stack">
        <label class="vc-field">
          <span>Nombre completo</span>
          <input data-state="registerName" value="${escapeHtml(state.registerName)}" placeholder="Tu nombre" />
        </label>
        <label class="vc-field">
          <span>Correo</span>
          <input data-state="registerEmail" value="${escapeHtml(state.registerEmail)}" placeholder="usuario@email.com" type="email" />
        </label>
        <label class="vc-field">
          <span>Rol creativo</span>
          <input data-state="registerRole" value="${escapeHtml(state.registerRole)}" placeholder="Diseñador, creativo, brand manager..." />
        </label>
        <label class="vc-field">
          <span>Contraseña</span>
          <input data-state="registerPassword" value="${escapeHtml(state.registerPassword)}" placeholder="Mínimo 8 caracteres" type="password" />
        </label>
        ${state.registerError ? `<div class="vc-alert">${escapeHtml(state.registerError)}</div>` : ""}
        ${button("Crear cuenta", { variant: "primary", attrs: { "data-action": "createAccount" } })}
        ${button("Ya tengo cuenta", { attrs: { "data-screen": "login" } })}
      </article>
    </section>
  `, false);
}

function renderRecover() {
  return screen(`
    <section class="vc-auth">
      <div class="vc-auth-brand">
        <div class="vc-auth-logo">${officialLogo()}</div>
        <div>
          <h1>Recuperar acceso</h1>
          <p>Escribe tu Gmail para recibir un código y crear una contraseña nueva.</p>
        </div>
      </div>
      <article class="vc-card vc-stack">
        <label class="vc-field">
          <span>Gmail de recuperación</span>
          <input data-state="resetEmail" value="${escapeHtml(state.resetEmail)}" placeholder="jesusarambulotech@gmail.com" />
        </label>
        ${button("Enviar código", { variant: "primary", icon: "mail", attrs: { "data-action": "sendCode" } })}
        ${state.resetSent ? `
          <span class="vc-pill">Código enviado a ${escapeHtml(state.resetEmail)}</span>
          <label class="vc-field">
            <span>Código recibido</span>
            <input data-state="resetCode" value="${escapeHtml(state.resetCode)}" placeholder="0506" />
          </label>
          <label class="vc-field">
            <span>Nueva contraseña</span>
            <input data-state="resetPassword" value="${escapeHtml(state.resetPassword)}" placeholder="Nueva contraseña" type="password" />
          </label>
          ${button("Crear nueva contraseña", { variant: "primary", attrs: { "data-action": "resetPassword" } })}
        ` : ""}
        ${state.resetError ? `<div class="vc-alert">${escapeHtml(state.resetError)}</div>` : ""}
        ${button("Volver a iniciar sesión", { attrs: { "data-screen": "login" } })}
      </article>
      <p class="vc-note">Código de prueba: 0506</p>
    </section>
  `, false);
}

function renderHome() {
  const matches = filteredBrands();
  return screen(`
    <h1 class="vc-hero">¡Hola, Diseñador!</h1>
    <p class="vc-muted">Gestiona tus marcas en un solo lugar.</p>
    <label class="vc-search">
      ${icon("search")}
      <input data-state="search" data-render="true" value="${escapeHtml(state.search)}" placeholder="Buscar marcas..." />
      ${icon("filter")}
    </label>
    ${sectionTitle("Marcas recientes", `<button class="vc-text-btn" data-screen="marcas">Ver todas</button>`)}
    ${matches.length ? carousel("home-brands", matches.slice(0, 5).map((item) => `<div class="vc-carousel-item brand">${brandCard(item)}</div>`), { className: "brand-carousel" }) : `<div class="vc-empty">No hay marcas para mostrar.</div>`}
    <div class="vc-grid-4 vc-metrics-band">
      ${metric("Marcas", brandData.length)}
      ${metric("Kits", "12")}
      ${metric("Archivos", 86 + state.generatedFiles.length + (state.uploadedPdf ? 1 : 0))}
      ${metric("Favoritos", brandData.filter((item) => item.favorite).length)}
    </div>
  `);
}

function renderBrands() {
  const matches = filteredBrands();
  return screen(`
    ${header("Marcas", "Biblioteca de identidades visuales.")}
    <label class="vc-search">
      ${icon("search")}
      <input data-state="search" data-render="true" value="${escapeHtml(state.search)}" placeholder="Buscar por nombre, cliente o color..." />
      ${icon("filter")}
    </label>
    <div class="vc-scroll-row" data-drag-scroll>
      ${categories.map((category) => `
        <button class="vc-chip ${state.category === category ? "active" : ""}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>
      `).join("")}
    </div>
    <div class="vc-stack">
      ${matches.map((item) => brandCard(item)).join("") || `<div class="vc-empty">No hay resultados con estos filtros.</div>`}
    </div>
  `);
}

function renderDetail() {
  const brand = getBrand();
  const palette = brand.colors.map((color) => `<span class="vc-color-tile" style="background:${color};"></span>`).join("");
  const systemActions = [
    ["logo", "image", "Logo"],
    ["colores", "palette", "Colores"],
    ["tipografia", "type", "Tipografía"],
    ["validador", "target", "Área segura"],
    ["aplicaciones", "phone", "Aplicaciones"],
    ["correctos", "check", "Usos correctos"],
    ["incorrectos", "alert", "Usos incorrectos"],
    ["archivos", "file", "Archivos"],
    ["exportar", "download", "Exportar"]
  ].map(([target, iconName, label]) => `<div class="vc-carousel-item quick"><button class="vc-quick" data-action="navigate" data-target-screen="${target}">${icon(iconName)}${label}</button></div>`);
  const strategyCards = [
    infoCard("shield", "Misión", brand.mission),
    infoCard("eye", "Visión", brand.vision),
    infoCard("gem", "Arquetipo", brand.dna.archetype),
    infoCard("heart", "Personalidad", brand.dna.personality)
  ].map((item) => `<div class="vc-carousel-item info">${item}</div>`);
  return screen(`
    ${header("", "", "marcas")}
    <section class="vc-detail-head">
      ${logo(brand, "lg")}
      <div>
        <h1>${escapeHtml(brand.name)}</h1>
        <p>${escapeHtml(brand.category)}</p>
        <span class="vc-pill ${brand.status === "En desarrollo" ? "warn" : ""}">${escapeHtml(brand.status)}</span>
      </div>
    </section>
    <div class="vc-grid-5" style="margin-top: 18px;">${palette}</div>
    ${sectionTitle("Sistema de marca")}
    ${carousel("brand-system", systemActions, { className: "quick-carousel" })}
    ${sectionTitle("Estrategia")}
    ${carousel("brand-strategy", strategyCards, { className: "info-carousel" })}
  `, false);
}

function renderLogo() {
  const brand = getBrand();
  return screen(`
    ${header("Logo", "Versiones principales y área de protección.", "detalle")}
    <article class="vc-card vc-stack">
      <div class="vc-logo-preview">${logo(brand, "lg")}</div>
      <div class="vc-logo-preview dark">${logo(brand, "lg")}</div>
      <div class="vc-safe-area"><div>${escapeHtml(brand.logo)}</div></div>
    </article>
    <div class="vc-grid-3" style="margin-top: 10px;">
      ${button("Copiar", { icon: "copy", attrs: { "data-copy": `${brand.name} logo principal` } })}
      ${button("Descargar", { icon: "download", attrs: { "data-action": "downloadLogo" } })}
      ${button("Compartir", { icon: "share", attrs: { "data-action": "shareBrand" } })}
    </div>
    <div class="vc-grid-2" style="margin-top: 10px;">
      ${metric("Formatos", "SVG, PNG, PDF")}
      ${metric("Área segura", `${state.safeX}px`)}
    </div>
  `, false);
}

function renderColors() {
  const brand = getBrand();
  return screen(`
    ${header("Colores", `Paleta individual de ${brand.name}.`, "detalle")}
    ${sectionTitle("Paleta de marca")}
    <div class="vc-grid-2">${brandColorCards(brand)}</div>
    <div class="vc-grid-2" style="margin-top: 10px;">
      ${metric("Marca", brand.name)}
      ${metric("Total", `${brand.colors.length} colores`)}
    </div>
  `, false);
}

function renderTypography() {
  return screen(`
    ${header("Tipografía", "Jerarquía y usos recomendados.", "detalle")}
    <div class="vc-stack">
      ${fontCard("Poppins", "Titulares y llamadas principales.", "VisualCore Brand System", 800)}
      ${fontCard("Inter", "Textos, interfaz y documentación.", "Manual de identidad visual", 500)}
    </div>
    ${sectionTitle("Escala")}
    <article class="vc-card">
      ${[
        ["H1", "Título de pantalla", "25px", "800"],
        ["H2", "Sección", "16px", "800"],
        ["Body", "Texto regular", "13px", "500"],
        ["Meta", "Datos y etiquetas", "11px", "850"]
      ].map((row) => `
        <div class="vc-type-row">
          ${row.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
      `).join("")}
    </article>
  `, false);
}

function renderValidator() {
  const backTo = state.screen === "recurso-area" ? "recursos" : "detalle";
  const guideSize = 108 + Number(state.safeX) * 2;
  return screen(`
    ${header("Área segura", "Valida proporción, guía y espacio libre.", backTo)}
    <article class="vc-card vc-stack">
      <div class="vc-validator ${state.valid ? "" : "bad"}">
        ${state.guide ? `<div class="vc-guide" style="width:${guideSize}px;height:${86 + Number(state.safeX) * 2}px;"></div>` : ""}
        <div class="vc-validator-logo"><strong>${escapeHtml(getBrand().logo)}</strong><span>VISUALCORE</span></div>
      </div>
      <label class="vc-field">
        <span>Área segura: ${Number(state.safeX)}px</span>
        <input data-state="safeX" data-render="true" type="range" min="12" max="56" value="${Number(state.safeX)}" />
      </label>
      <div class="vc-grid-2">
        ${button(state.guide ? "Ocultar guía" : "Mostrar guía", { icon: "grid", attrs: { "data-action": "toggleGuide" } })}
        ${button(state.valid ? "Marcar error" : "Marcar válido", { icon: state.valid ? "alert" : "check", attrs: { "data-action": "toggleValid" } })}
      </div>
    </article>
    <article class="vc-card vc-state" style="margin-top: 10px;">
      <span class="vc-state-icon ${state.valid ? "" : "bad"}">${state.valid ? "✓" : "!"}</span>
      <div>
        <strong>${state.valid ? "Uso aprobado" : "Revisar aplicación"}</strong>
        <p>${state.valid ? "La marca conserva espacio, escala y contraste." : "El logo invade el área mínima o pierde legibilidad."}</p>
      </div>
    </article>
  `, false);
}

function renderApplications() {
  const items = [
    ["Tarjeta corporativa", "vc-mockup"],
    ["Post social", "vc-mockup alt"],
    ["Empaque", "vc-mockup warm"],
    ["Firma digital", "vc-mockup"]
  ];
  return screen(`
    ${header("Aplicaciones", "Mockups base para revisar el sistema visual.", "detalle")}
    <div class="vc-grid-2">
      ${items.map(([name, className]) => `
        <article class="vc-card">
          <div class="${className}"></div>
          <h3>${escapeHtml(name)}</h3>
          <p>${escapeHtml(getBrand().name)}</p>
          ${button("Abrir", { icon: "eye", attrs: { "data-action": "viewApplication", "data-title": name, "data-icon": "eye" } })}
        </article>
      `).join("")}
    </div>
  `, false);
}

function renderUsage(isBad) {
  const title = isBad ? "Usos incorrectos" : "Usos correctos";
  const items = isBad
    ? ["Fondo con poco contraste", "Logo deformado", "Color no autorizado", "Rotación excesiva"]
    : ["Versión principal", "Versión monocroma", "Área de protección", "Tamaño mínimo"];
  return screen(`
    ${header(title, "Referencias para aplicar la marca con consistencia.", "detalle")}
    <div class="vc-grid-2">
      ${items.map((item) => `
        <article class="vc-card">
          <div class="vc-usage-preview ${isBad ? "bad" : ""}"><span>${escapeHtml(getBrand().logo)}</span></div>
          <h3>${escapeHtml(item)}</h3>
          <p>${isBad ? "Evitar en entregables finales." : "Aprobado para uso de marca."}</p>
        </article>
      `).join("")}
    </div>
  `, false);
}

function renderFiles() {
  const files = [
    ["Logo principal", "SVG · PNG · PDF", "image"],
    ["Manual de marca", "PDF · 18 páginas", "file"],
    ["Paleta digital", "ASE · CSS · TXT", "palette"],
    ["Tipografías", "OTF · Licencias", "type"],
    ["Mockups", "PSD · PNG", "layers"],
    ...state.generatedFiles.map((item) => [item.name, `${item.type} · ${item.created}`, "download"]),
    ...(state.uploadedPdf ? [[state.uploadedPdf, "Archivo subido · PDF", "upload"]] : [])
  ];
  return screen(`
    ${header("Archivos", "Kit organizado para entrega y consulta.", "detalle")}
    <div class="vc-stack">
      ${files.map(([name, desc, iconName]) => `
        <article class="vc-file-row">
          <span class="vc-icon-shell">${icon(iconName)}</span>
          <span><strong>${escapeHtml(name)}</strong><small>${escapeHtml(desc)}</small></span>
          <button class="vc-icon-btn" data-action="downloadFile" data-title="${escapeHtml(name)}" data-icon="download" aria-label="Descargar ${escapeHtml(name)}">${icon("download")}</button>
        </article>
      `).join("")}
    </div>
    <input class="vc-hidden-file" id="vc-file-upload" data-file="brandFile" type="file" accept=".pdf,.svg,.png,.jpg,.jpeg,.zip,.txt" />
    <div class="vc-action-row" data-drag-scroll>
      ${button("Subir archivo", { icon: "upload", attrs: { "data-action": "triggerFile", "data-file-target": "vc-file-upload" } })}
      ${button("Exportar kit", { variant: "primary", icon: "package", attrs: { "data-screen": "exportar" } })}
    </div>
  `, false);
}

function renderExport() {
  const items = ["Logos oficiales", "Paleta completa", "Manual PDF", "Tipografías", "Mockups"];
  return screen(`
    ${header("Exportar kit", "Prepara un paquete final para cliente.", "detalle")}
    <article class="vc-card vc-stack">
      ${items.map((item) => `
        <div class="vc-row">
          <span>${escapeHtml(item)}</span>
          <span class="vc-check">${icon("check")}</span>
        </div>
      `).join("")}
      ${state.exportDone ? `<span class="vc-pill">Paquete generado: ${escapeHtml(getBrand().id)}-brand-kit.json</span>` : ""}
      ${button(state.exportDone ? "Generar otra vez" : "Generar paquete", { variant: "primary", icon: "package", attrs: { "data-action": "exportKit" } })}
    </article>
    <div class="vc-grid-2" style="margin-top: 10px;">
      ${button("Enviar por WhatsApp", { icon: "whatsapp", attrs: { "data-action": "openWhatsApp" } })}
      ${button(state.driveSynced ? "Drive sincronizado" : "Guardar en Drive", { icon: "drive", attrs: { "data-action": "syncDrive" } })}
    </div>
  `, false);
}

function renderAdd() {
  const fieldInput = ([key, label, placeholder]) => `
    <label class="vc-field">
      <span>${escapeHtml(label)}</span>
      <input data-add-field="${key}" value="${escapeHtml(state.newBrand[key])}" placeholder="${escapeHtml(placeholder)}" />
    </label>
  `;
  const baseFields = [
    ["name", "Nombre de la marca", "Ej. Nova Labs"],
    ["category", "Rubro", "Tecnología · Servicios"],
    ["client", "Cliente", "Nombre del cliente"],
    ["description", "Descripción corta", "Qué hace la marca"]
  ];
  const strategyFields = [
    ["mission", "Misión", "Misión principal"],
    ["vision", "Visión", "Visión a futuro"],
    ["purpose", "Propósito", "Por qué existe"],
    ["personality", "Personalidad", "Moderna, clara, atrevida..."],
    ["values", "Valores", "Innovación, confianza, velocidad..."],
    ["archetype", "Arquetipo", "El Creador, El Sabio..."]
  ];
  const identityFields = [
    ["logo", "Logo principal", "Inicial o símbolo"],
    ["colors", "Colores", "#02040A, #005BFF, #F8FBFF"],
    ["typography", "Tipografías", "Sora + Inter"],
    ["files", "Archivos", "Notas internas del kit"]
  ];
  return screen(`
    ${header("Agregar marca", "Carga un nuevo sistema visual.")}
    <article class="vc-card vc-form-section">
      <h3>Datos base</h3>
      <label class="vc-field">
        <span>Estado</span>
        <select data-add-field="status">
          ${["En desarrollo", "Cliente activo", "Aprobado", "Personal", "Archivada"].map((status) => `
            <option value="${escapeHtml(status)}" ${state.newBrand.status === status ? "selected" : ""}>${escapeHtml(status)}</option>
          `).join("")}
        </select>
      </label>
      ${baseFields.map(fieldInput).join("")}
    </article>
    <article class="vc-card vc-form-section">
      <h3>Estrategia</h3>
      ${strategyFields.map(fieldInput).join("")}
    </article>
    <article class="vc-card vc-form-section">
      <h3>Identidad</h3>
      ${identityFields.map(fieldInput).join("")}
      ${state.uploadedPdf ? `<span class="vc-pill">PDF cargado: ${escapeHtml(state.uploadedPdf)}</span>` : ""}
      ${state.draftSavedAt ? `<span class="vc-pill">Borrador guardado: ${escapeHtml(state.draftSavedAt)}</span>` : ""}
      ${state.addError ? `<div class="vc-alert">${escapeHtml(state.addError)}</div>` : ""}
    </article>
    <input class="vc-hidden-file" id="vc-brand-pdf" data-file="brandPdf" type="file" accept=".pdf" />
    <div class="vc-action-row" data-drag-scroll>
      ${button("Subir PDF", { icon: "upload", attrs: { "data-action": "triggerFile", "data-file-target": "vc-brand-pdf" } })}
      ${button("Guardar borrador", { attrs: { "data-action": "draft" } })}
      ${button("Crear marca", { variant: "primary", attrs: { "data-action": "createBrand" } })}
    </div>
  `);
}

function renderResources() {
  return screen(`
    ${header("Recursos", "Herramientas rápidas para tu flujo creativo.")}
    <div class="vc-grid-2">
      ${resourceTools.map(([id, title, desc, iconName]) => `
        <button class="vc-tool" data-screen="${escapeHtml(id)}">
          <span class="vc-icon-shell">${icon(iconName)}</span>
          <strong>${escapeHtml(title)}</strong>
          <small>${escapeHtml(desc)}</small>
        </button>
      `).join("")}
    </div>
  `);
}

function renderResourceTool() {
  if (state.screen === "recurso-paletas") {
    const palette = generatedPalette(state.paletteBase);
    return screen(`
      ${header("Generador de paletas", "Crea combinaciones cromáticas desde un color base.", "recursos")}
      <article class="vc-card">
        <label class="vc-field">
          <span>Color base</span>
          <input data-state="paletteBase" data-render="true" value="${escapeHtml(state.paletteBase)}" />
        </label>
      </article>
      <div class="vc-grid-2" style="margin-top: 10px;">
        ${palette.map(([name, hex]) => colorCard({ name, hex })).join("")}
      </div>
    `, false);
  }

  if (state.screen === "recurso-conversor") {
    const hex = normalizeHex(state.converterHex);
    const rgb = hexToRgb(hex);
    const hsl = hexToHsl(hex);
    return screen(`
      ${header("Conversor de color", "Convierte HEX, RGB, CMYK y HSL.", "recursos")}
      <article class="vc-card">
        <label class="vc-field">
          <span>HEX</span>
          <input data-state="converterHex" data-render="true" value="${escapeHtml(state.converterHex)}" />
        </label>
      </article>
      <div class="vc-grid-2" style="margin-top: 10px;">
        ${metric("HEX", hex)}
        ${metric("RGB", `${rgb.r}, ${rgb.g}, ${rgb.b}`)}
        ${metric("CMYK", rgbToCmyk(rgb))}
        ${metric("HSL", `${hsl.h}, ${hsl.s}%, ${hsl.l}%`)}
      </div>
    `, false);
  }

  if (state.screen === "recurso-contraste") {
    const fg = normalizeHex(state.contrastFg, "#F8FBFF");
    const bg = normalizeHex(state.contrastBg, "#02040A");
    const ratio = contrastRatio(fg, bg);
    return screen(`
      ${header("Validador de contraste", "Comprueba si el texto tiene buena legibilidad.", "recursos")}
      <article class="vc-card vc-stack">
        <div class="vc-grid-2">
          <label class="vc-field"><span>Texto</span><input data-state="contrastFg" data-render="true" type="color" value="${fg}" /></label>
          <label class="vc-field"><span>Fondo</span><input data-state="contrastBg" data-render="true" type="color" value="${bg}" /></label>
        </div>
        <div class="vc-tool-preview" style="background:${bg};color:${fg};">VisualCore</div>
      </article>
      <div class="vc-grid-2" style="margin-top: 10px;">
        ${metric("Ratio", `${ratio.toFixed(2)}:1`)}
        ${metric("Estado", ratio >= 4.5 ? "Aprobado" : "Revisar")}
      </div>
    `, false);
  }

  if (state.screen === "recurso-area") return renderValidator();
  if (state.screen === "recurso-plantillas") return renderSimpleGrid("Plantillas de marca", "Modelos rápidos para guías de identidad visual.", ["Guía esencial", "Manual completo", "Presentación cliente", "Checklist visual"], "recursos");
  if (state.screen === "recurso-checklist") return renderSimpleGrid("Checklist de entrega", "Lista de elementos para enviar al cliente.", ["Logos oficiales", "Paleta completa", "Tipografías", "Manual PDF", "Mockups", "ZIP final"], "recursos");
  if (state.screen === "recurso-compresor") return renderSimpleGrid("Compresor de kit", "Agrupa archivos de marca en un ZIP.", ["Logos oficiales", "Manual PDF", "Tipografías", "Mockups", "Paletas ASE"], "recursos");
  return renderSimpleGrid("Inspiración visual", "Galería de referencias para sistemas de marca.", ["Sistema urbano", "Editorial limpio", "Tech creativo", "Marca cálida", "Minimal premium", "Energía social"], "recursos");
}

function renderProfile() {
  const user = getCurrentUser();
  const initial = user.name.trim().charAt(0).toUpperCase() || "U";
  return screen(`
    ${header("Perfil", "Cuenta y ajustes esenciales.")}
    <article class="vc-card vc-profile">
      <div class="vc-avatar">${escapeHtml(initial)}</div>
      <h2>${escapeHtml(user.name)}</h2>
      <p>${escapeHtml(user.role)}</p>
      <p>${escapeHtml(user.email)}</p>
    </article>
    <div class="vc-grid-4" style="margin-top: 10px;">
      ${metric("Marcas", brandData.length)}
      ${metric("Kits", "12")}
      ${metric("Archivos", 86 + state.generatedFiles.length + (state.uploadedPdf ? 1 : 0))}
      ${metric("Favoritos", brandData.filter((item) => item.favorite).length)}
    </div>
    <div class="vc-stack" style="margin-top: 10px;">
      <button class="vc-option" data-action="openAction" data-title="Mi cuenta" data-icon="profile"><span>${icon("profile")} Mi cuenta</span>${icon("chevron")}</button>
      <button class="vc-option" data-action="toggleDark"><span>${icon(state.dark ? "sun" : "moon")} Modo ${state.dark ? "claro" : "oscuro"}</span>${icon("chevron")}</button>
      <button class="vc-option" data-action="syncDrive"><span>${icon("drive")} ${state.driveSynced ? "Drive sincronizado" : "Sincronizar Drive"}</span>${icon("chevron")}</button>
      <button class="vc-option" data-action="openAction" data-title="Notificaciones" data-icon="alert"><span>${icon("alert")} Notificaciones</span>${icon("chevron")}</button>
      <button class="vc-option" data-action="openAction" data-title="Ayuda" data-icon="shield"><span>${icon("shield")} Ayuda</span>${icon("chevron")}</button>
      <button class="vc-option" data-screen="login">Cerrar sesión${icon("chevron")}</button>
    </div>
  `);
}

function renderAction() {
  return screen(`
    ${header(state.actionDetail.title, state.actionDetail.subtitle, state.actionBack)}
    <article class="vc-card">
      <div class="vc-tool-preview">
        ${icon(state.actionDetail.icon)}
        <strong>${escapeHtml(state.actionDetail.title)}</strong>
        <span>${escapeHtml(state.actionDetail.message)}</span>
      </div>
    </article>
    ${state.actionDetail.meta?.length ? `
      <div class="vc-grid-2" style="margin-top: 10px;">
        ${state.actionDetail.meta.map((item) => metric(item[0], item[1])).join("")}
      </div>
    ` : ""}
    <div class="vc-action-row" data-drag-scroll>
      ${state.actionDetail.primaryAction ? button(state.actionDetail.primaryLabel || "Continuar", { variant: "primary", attrs: { "data-action": state.actionDetail.primaryAction, "data-title": state.actionDetail.title } }) : ""}
      ${button("Volver", { attrs: { "data-screen": state.actionBack } })}
    </div>
  `, false);
}

function renderSimpleGrid(title, subtitle, items, backTo = "detalle") {
  return screen(`
    ${header(title, subtitle, backTo)}
    <div class="vc-grid-2">
      ${items.map((item, index) => `
        <article class="vc-card">
          <div class="vc-mockup ${index % 3 === 1 ? "alt" : index % 3 === 2 ? "warm" : ""}"></div>
          <h3>${escapeHtml(item)}</h3>
          <p>Elemento disponible en VisualCore.</p>
          ${button("Abrir", { icon: "eye", attrs: { "data-action": "resourceItem", "data-title": item, "data-icon": "eye" } })}
        </article>
      `).join("")}
    </div>
  `, false);
}

const screens = {
  login: renderLogin,
  registro: renderRegister,
  recuperar: renderRecover,
  inicio: renderHome,
  marcas: renderBrands,
  detalle: renderDetail,
  logo: renderLogo,
  colores: renderColors,
  tipografia: renderTypography,
  validador: renderValidator,
  aplicaciones: renderApplications,
  correctos: () => renderUsage(false),
  incorrectos: () => renderUsage(true),
  archivos: renderFiles,
  exportar: renderExport,
  agregar: renderAdd,
  recursos: renderResources,
  "recurso-paletas": renderResourceTool,
  "recurso-conversor": renderResourceTool,
  "recurso-contraste": renderResourceTool,
  "recurso-area": renderResourceTool,
  "recurso-plantillas": renderResourceTool,
  "recurso-checklist": renderResourceTool,
  "recurso-compresor": renderResourceTool,
  "recurso-inspiracion": renderResourceTool,
  accion: renderAction,
  perfil: renderProfile
};

function render(focusState) {
  const restore = focusState || getActiveInputState();
  const renderer = screens[state.screen] || renderHome;
  app.innerHTML = shell(renderer());
  if (state.splash) return;
  restoreFocus(restore);
}

function getActiveInputState() {
  const active = document.activeElement;
  if (!active || !active.dataset || !active.dataset.state) return null;
  return {
    key: active.dataset.state,
    start: active.selectionStart,
    end: active.selectionEnd
  };
}

function restoreFocus(restore) {
  if (!restore) return;
  const next = app.querySelector(`[data-state="${CSS.escape(restore.key)}"]`);
  if (!next) return;
  next.focus();
  if (typeof next.setSelectionRange === "function" && typeof restore.start === "number") {
    next.setSelectionRange(restore.start, restore.end ?? restore.start);
  }
}

function go(target) {
  if (target === "login") {
    state.loading = false;
    state.currentUser = null;
    state.loginPassword = "";
    state.loginError = "";
    state.remember = false;
  }
  if (target === "exportar") state.exportDone = false;
  state.screen = target;
  render();
}

function openAction(title, iconName = "wand", message = "Acción lista para ejecutarse dentro de VisualCore.", options = {}) {
  state.actionBack = state.screen;
  state.actionDetail = {
    title,
    subtitle: options.subtitle || "Acción de VisualCore",
    message,
    icon: iconName,
    primaryAction: options.primaryAction || "completeAction",
    primaryLabel: options.primaryLabel || "Marcar como listo",
    meta: options.meta || []
  };
  state.screen = "accion";
  render();
}

async function copyText(text) {
  try {
    await navigator.clipboard?.writeText(text);
  } catch {
    // Clipboard can be unavailable on local file URLs.
  }
  showToast("Copiado al portapapeles.");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  state.toast = message;
  render();
  toastTimer = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 1500);
}

function login() {
  const account = findAccount(state.loginEmail);
  const passwordOk = account && state.loginPassword === account.password;
  if (passwordOk) {
    state.currentUser = account;
    state.loginError = "";
    state.loginPassword = "";
    state.loading = true;
    render();
    window.setTimeout(() => {
      state.loading = false;
      state.screen = "inicio";
      showToast(state.remember ? "Sesión recordada." : "Bienvenido a VisualCore.");
    }, 1250);
  } else {
    state.loginError = "Correo o contraseña incorrectos.";
    render();
  }
}

function sendCode() {
  if (findAccount(state.resetEmail)) {
    state.resetSent = true;
    state.resetError = "";
    showToast("Código enviado al Gmail registrado.");
  } else {
    state.resetError = "Este Gmail no está registrado en VisualCore.";
    render();
  }
}

function resetPassword() {
  const account = findAccount(state.resetEmail);
  if (state.resetCode !== "0506") {
    state.resetError = "Código incorrecto.";
  } else if (state.resetPassword.length < 8) {
    state.resetError = "La nueva contraseña debe tener al menos 8 caracteres.";
  } else if (!account) {
    state.resetError = "Este Gmail no está registrado en VisualCore.";
  } else {
    account.password = state.resetPassword;
    state.password = state.resetPassword;
    state.loginEmail = account.email;
    state.resetCode = "";
    state.resetPassword = "";
    state.resetSent = false;
    state.resetError = "";
    state.screen = "login";
    saveAccounts();
    showToast("Contraseña actualizada.");
    return;
  }
  render();
}

function createAccount() {
  const email = state.registerEmail.trim();
  const normalizedEmail = normalizeEmail(email);
  if (!state.registerName.trim()) {
    state.registerError = "Escribe tu nombre para crear la cuenta.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    state.registerError = "Ingresa un correo válido.";
  } else if (state.registerPassword.length < 8) {
    state.registerError = "La contraseña debe tener al menos 8 caracteres.";
  } else if (state.accounts.some((account) => normalizeEmail(account.email) === normalizedEmail)) {
    state.registerError = "Este correo ya tiene una cuenta. Inicia sesión con ese usuario.";
  } else {
    const account = {
      id: `user-${Date.now()}`,
      name: state.registerName.trim(),
      email,
      role: state.registerRole.trim() || "Creativo",
      password: state.registerPassword
    };
    state.accounts.push(account);
    state.currentUser = account;
    state.password = account.password;
    state.loginEmail = account.email;
    state.loginPassword = "";
    state.registerName = "";
    state.registerEmail = "";
    state.registerRole = "";
    state.registerPassword = "";
    state.registerError = "";
    saveAccounts();
    state.screen = "inicio";
    showToast(`Bienvenido, ${account.name.split(" ")[0]}.`);
    return;
  }
  render();
}

function resetNewBrandForm() {
  state.newBrand = {
    name: "",
    category: "",
    client: "",
    status: "En desarrollo",
    description: "",
    mission: "",
    vision: "",
    purpose: "",
    personality: "",
    values: "",
    archetype: "",
    logo: "",
    colors: "#02040A, #005BFF, #F8FBFF",
    typography: "",
    files: ""
  };
  state.addError = "";
  state.draftSavedAt = "";
}

function createBrand() {
  const form = state.newBrand;
  if (!form.name.trim()) {
    state.addError = "La marca necesita un nombre.";
    render();
    return;
  }
  const id = slugify(form.name);
  const colors = parseColorList(form.colors);
  const logoMark = (form.logo || form.name.trim()[0] || "V").trim().slice(0, 2).toUpperCase();
  const brand = {
    id,
    name: form.name.trim(),
    category: form.category.trim() || "Tecnología · Marca",
    client: form.client.trim() || "Cliente nuevo",
    status: form.status || "En desarrollo",
    type: form.status === "Personal" ? "Personales" : "Clientes",
    favorite: false,
    font: form.typography.trim() || "Sora + Inter",
    updated: "Ahora",
    logo: logoMark,
    colors,
    mission: form.mission.trim() || form.description.trim() || "Construir una identidad visual clara, moderna y escalable.",
    vision: form.vision.trim() || "Convertirse en una marca reconocible por consistencia, confianza e innovación.",
    dna: {
      purpose: form.purpose.trim() || "Convertir ideas en sistemas visuales útiles.",
      personality: form.personality.trim() || "Tecnológica, directa, confiable y dinámica.",
      values: form.values.trim() || "Innovación, claridad, velocidad y consistencia.",
      archetype: form.archetype.trim() || "El Creador"
    }
  };
  brandData.unshift(brand);
  state.selectedBrand = id;
  resetNewBrandForm();
  state.screen = "detalle";
  showToast("Marca creada y agregada a la biblioteca.");
}

function saveDraft() {
  state.addError = "";
  state.draftSavedAt = new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
  showToast("Borrador guardado.");
}

function syncDrive() {
  state.driveSynced = true;
  showToast("Drive sincronizado en el prototipo.");
}

function openWhatsApp() {
  const text = encodeURIComponent(brandSummary(getBrand()));
  window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  showToast("Mensaje preparado para WhatsApp.");
}

function viewApplication(title) {
  openAction(
    title,
    "eye",
    `Vista previa preparada para ${getBrand().name}. Puedes descargar una ficha de este mockup o volver al sistema de marca.`,
    {
      primaryAction: "downloadFile",
      primaryLabel: "Descargar ficha",
      meta: [["Marca", getBrand().name], ["Formato", "Mockup"]]
    }
  );
}

function openResourceItem(title, iconName = "eye") {
  openAction(
    title,
    iconName,
    "Recurso listo para usar como base dentro del sistema VisualCore.",
    {
      subtitle: "Recurso activo",
      primaryAction: "downloadTemplate",
      primaryLabel: "Generar archivo",
      meta: [["Tipo", "Recurso"], ["Estado", "Disponible"]]
    }
  );
}

function completeAction() {
  showToast(`${state.actionDetail.title} actualizado.`);
  go(state.actionBack);
}

function downloadTemplate(title = state.actionDetail.title) {
  const content = `# ${title}\n\nMarca: ${getBrand().name}\n\n- Objetivo\n- Elementos necesarios\n- Revisión visual\n- Entrega final\n\nGenerado desde VisualCore.`;
  downloadTextFile(`${slugify(title)}.md`, content, "text/markdown;charset=utf-8");
}

function activateTarget(target) {
  const copyTarget = target.closest("[data-copy]");
  if (copyTarget) {
    copyText(copyTarget.dataset.copy);
    return true;
  }

  const brandTarget = target.closest("[data-brand]");
  if (brandTarget) {
    state.selectedBrand = brandTarget.dataset.brand;
    go("detalle");
    return true;
  }

  const categoryTarget = target.closest("[data-category]");
  if (categoryTarget) {
    state.category = categoryTarget.dataset.category;
    render();
    return true;
  }

  const actionTarget = target.closest("[data-action]");
  if (actionTarget) {
    const action = actionTarget.dataset.action;
    const title = actionTarget.dataset.title || "Detalle";
    const iconName = actionTarget.dataset.icon || "wand";
    if (action === "navigate") {
      go(actionTarget.dataset.targetScreen);
      return true;
    }
    if (action === "login") login();
    if (action === "remember") {
      state.remember = !state.remember;
      render();
    }
    if (action === "createAccount") createAccount();
    if (action === "sendCode") sendCode();
    if (action === "resetPassword") resetPassword();
    if (action === "downloadLogo") downloadLogo();
    if (action === "shareBrand") shareBrand();
    if (action === "downloadFile") downloadBrandFile(title);
    if (action === "downloadTemplate") downloadTemplate(title);
    if (action === "triggerFile") {
      const fileInput = document.getElementById(actionTarget.dataset.fileTarget);
      fileInput?.click();
    }
    if (action === "syncDrive") syncDrive();
    if (action === "openWhatsApp") openWhatsApp();
    if (action === "viewApplication") viewApplication(title);
    if (action === "resourceItem") openResourceItem(title, iconName);
    if (action === "completeAction") completeAction();
    if (action === "toggleGuide") {
      state.guide = !state.guide;
      render();
    }
    if (action === "toggleValid") {
      state.valid = !state.valid;
      render();
    }
    if (action === "toggleDark") {
      state.dark = !state.dark;
      render();
    }
    if (action === "exportKit") downloadBrandPackage();
    if (action === "draft") saveDraft();
    if (action === "createBrand") createBrand();
    if (action === "openAction") openAction(title, iconName);
    return true;
  }

  const screenTarget = target.closest("[data-screen]");
  if (screenTarget) {
    go(screenTarget.dataset.screen);
    return true;
  }

  return false;
}

document.addEventListener("input", (event) => {
  const addInput = event.target.closest("[data-add-field]");
  if (addInput) {
    state.newBrand[addInput.dataset.addField] = addInput.value;
    state.addError = "";
    return;
  }

  const input = event.target.closest("[data-state]");
  if (!input) return;
  const key = input.dataset.state;
  const value = input.type === "range" ? Number(input.value) : input.value;
  state[key] = value;
  if (input.dataset.render === "true") {
    render({
      key,
      start: input.selectionStart,
      end: input.selectionEnd
    });
  }
});

document.addEventListener("change", (event) => {
  const fileInput = event.target.closest("[data-file]");
  if (!fileInput || !fileInput.files?.length) return;
  const file = fileInput.files[0];
  state.uploadedPdf = file.name;
  trackGeneratedFile(file.name, fileInput.dataset.file === "brandPdf" ? "Manual" : "Archivo");
  showToast(`${file.name} cargado.`);
});

function maxScrollLeft(track) {
  return Math.max(0, track.scrollWidth - track.clientWidth);
}

function clampScrollLeft(track, value) {
  return Math.max(0, Math.min(maxScrollLeft(track), value));
}

function scheduleDragScroll() {
  if (!dragScrollState || dragScrollState.frame) return;
  dragScrollState.frame = window.requestAnimationFrame(() => {
    if (!dragScrollState) return;
    dragScrollState.track.scrollLeft = dragScrollState.nextScrollLeft;
    dragScrollState.frame = 0;
  });
}

function finishDragState() {
  if (!dragScrollState) return;
  dragScrollState.track.scrollLeft = dragScrollState.nextScrollLeft;
  if (dragScrollState.frame) window.cancelAnimationFrame(dragScrollState.frame);
  dragScrollState.track.classList.remove("is-dragging");
  try {
    if (dragScrollState.track.hasPointerCapture?.(dragScrollState.pointerId)) {
      dragScrollState.track.releasePointerCapture(dragScrollState.pointerId);
    }
  } catch {
    // Capture can already be released by the browser when the pointer leaves.
  }
  dragScrollState = null;
}

document.addEventListener("pointerdown", (event) => {
  const track = event.target.closest("[data-drag-scroll]");
  if (!track) return;
  if (event.pointerType === "touch") return;
  if (event.button !== undefined && event.button !== 0) return;
  if (event.target.closest("input, textarea, select")) return;
  if (maxScrollLeft(track) <= 1) return;

  finishDragState();
  dragScrollState = {
    track,
    pointerId: event.pointerId,
    tapTarget: getActivatableTarget(event.target),
    startX: event.clientX,
    startY: event.clientY,
    lastX: event.clientX,
    nextScrollLeft: track.scrollLeft,
    dragDistance: 0,
    moved: false,
    frame: 0
  };
});

document.addEventListener("pointermove", (event) => {
  if (!dragScrollState || event.pointerId !== dragScrollState.pointerId) return;
  const totalX = event.clientX - dragScrollState.startX;
  const totalY = event.clientY - dragScrollState.startY;

  if (!dragScrollState.moved) {
    if (Math.abs(totalY) > Math.abs(totalX) && Math.abs(totalY) > 8) {
      finishDragState();
      return;
    }
    if (Math.abs(totalX) < 6) return;
    dragScrollState.moved = true;
    suppressDragClick = true;
    suppressTapClickUntil = Date.now() + 320;
    dragScrollState.track.classList.add("is-dragging");
    dragScrollState.track.setPointerCapture?.(dragScrollState.pointerId);
  }

  const deltaX = event.clientX - dragScrollState.lastX;
  dragScrollState.lastX = event.clientX;
  dragScrollState.dragDistance += Math.abs(deltaX);
  dragScrollState.nextScrollLeft = clampScrollLeft(dragScrollState.track, dragScrollState.nextScrollLeft - deltaX);
  scheduleDragScroll();
  event.preventDefault();
});

function endDragScroll(event) {
  if (!dragScrollState || event.pointerId !== dragScrollState.pointerId) return;
  const wasMoved = dragScrollState.moved;
  const tapTarget = dragScrollState.tapTarget;
  if (wasMoved) {
    event.preventDefault?.();
    window.setTimeout(() => {
      suppressDragClick = false;
    }, 220);
    finishDragState();
    return;
  } else if (tapTarget && activateTarget(tapTarget)) {
    suppressTapClickUntil = Date.now() + 350;
    event.preventDefault?.();
  }
  finishDragState();
}

document.addEventListener("pointerup", endDragScroll);
document.addEventListener("pointercancel", () => {
  finishDragState();
});

document.addEventListener("click", (event) => {
  const activatableTarget = getActivatableTarget(event.target);
  if (activatableTarget && Date.now() < suppressTapClickUntil) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (suppressDragClick) {
    event.preventDefault();
    event.stopPropagation();
    suppressDragClick = false;
    return;
  }

  if (activatableTarget && activateTarget(activatableTarget)) {
    event.preventDefault();
    return;
  }
});

function registerOfflineSupport() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Offline support is optional when the browser blocks service workers.
    });
  });
}

registerOfflineSupport();
render();
window.setTimeout(() => {
  state.splash = false;
  render();
}, SPLASH_DURATION);


