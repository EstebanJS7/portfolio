// All the site's copy and data lives here, so it can be edited without touching the layout.

export const contact = {
  email: "estebandjs7@gmail.com",
  cv: "/cv-esteban-jimenez.pdf",
  linkedin: "https://www.linkedin.com/in/esteban-jimenez-servin",
  github: "https://github.com/EstebanJS7",
};

/** Sections of the page, in order: the header and the footer link to them. */
export const sections = [
  { id: "proyectos", label: "Proyectos" },
  { id: "experiencia", label: "Experiencia" },
  { id: "stack", label: "Stack" },
  { id: "contacto", label: "Contacto" },
];

export const clientWork = [
  {
    when: "2026 – hoy",
    title: "Billeteras digitales de Credencial Payments",
    tech: "Android nativo",
    detail:
      "Desarrollo las apps Android de las billeteras de la fintech argentina, entre ellas Montemar, Triunfo y FarmaCloudApp, tercerizado por Direct Technologies.",
  },
  {
    when: "2025 – hoy",
    title: "Nueva app de Zeta Banco",
    tech: "React Native (Expo), Next.js, Laravel, Django REST Framework, PostgreSQL",
    detail:
      "Parte del equipo de Software Factory de Direct Technologies, en productos digitales para clientes corporativos, con frontend y backend.",
  },
  {
    when: "2024 – 2025",
    title: "Apps del Banco de la Nación Argentina",
    tech: "React Native",
    detail:
      "Desarrollo mobile de 4 aplicaciones para las filiales del banco, dentro del equipo de Roshka.",
  },
  {
    when: "2023 – 2024",
    title: "Homebanking de Banco Atlas",
    tech: "React, TypeScript, Tailwind CSS",
    detail:
      "Frontend del rediseño del homebanking, hoy en producción, dentro del equipo de Roshka.",
  },
];

export const statement = [
  {
    period: "2026 – hoy",
    entry: "Desarrollador Android nativo",
    place: "Credencial Payments (Argentina), tercerizado por Direct Technologies",
    detail: "Billeteras digitales Montemar, Triunfo, FarmaCloudApp y otras.",
    current: true,
  },
  {
    period: "Mar 2025 – hoy",
    entry: "Desarrollador Full Stack",
    place: "Direct Technologies, Software Factory",
    detail:
      "App de Zeta Banco y proyectos corporativos con React Native, Next.js, Laravel y Django REST Framework.",
    current: true,
  },
  {
    period: "Oct 2024 – Mar 2025",
    entry: "Desarrollador Mobile",
    place: "Roshka",
    detail: "4 apps en React Native para las filiales del Banco de la Nación Argentina.",
    current: false,
  },
  {
    period: "Sep 2023 – Sep 2024",
    entry: "Desarrollador Web",
    place: "Roshka",
    detail: "Rediseño del homebanking de Banco Atlas con React, TypeScript y Tailwind CSS.",
    current: false,
  },
  {
    period: "May – Ago 2023",
    entry: "Bootcamp de React.js y capacitación mobile",
    place: "Formación",
    detail: "Redux y enrutamiento en React; Android e iOS con Android Studio y Xcode.",
    current: false,
  },
  {
    period: "2019 – hoy",
    entry: "Ingeniería en Informática",
    place: "Universidad del Cono Sur de las Américas",
    detail: "En proceso de tesis. Becado por Itaipú Binacional.",
    current: false,
  },
];

export const stack: { area: string; items: { name: string; note?: string; icons?: string[] }[] }[] = [
  {
    area: "Mobile",
    items: [
      { name: "Android nativo", icons: ["android","kotlin"], note: "Kotlin, Java" },
      { name: "React Native", icons: ["react","expo"], note: "Expo" },
    ],
  },
  {
    area: "Frontend",
    items: [
      { name: "React y Next.js", icons: ["react","nextdotjs"] },
      { name: "TypeScript y JavaScript", icons: ["typescript","javascript"] },
      { name: "Tailwind CSS y Bootstrap", icons: ["tailwindcss","bootstrap"] },
      { name: "Redux", icons: ["redux"] },
      { name: "Angular", icons: ["angular"], note: "conocimientos" },
    ],
  },
  {
    area: "Backend",
    items: [
      { name: "PHP con Laravel", icons: ["php","laravel"] },
      { name: "Python con Django REST Framework", icons: ["python","django"] },
      { name: "Node.js con NestJS", icons: ["nodedotjs","nestjs"], note: "en Apyte" },
      { name: "API REST" },
    ],
  },
  {
    area: "Datos y herramientas",
    items: [
      { name: "PostgreSQL y SQL Server", icons: ["postgresql"] },
      { name: "Prisma, Redis y BullMQ", icons: ["prisma","redis"], note: "en Apyte" },
      { name: "Git", icons: ["git"] },
      { name: "Playwright y Vitest", icons: ["vitest"], note: "en Apyte" },
    ],
  },
];

/**
 * Apyte: the ecosystem (own project). `color` and `accent` are each product's identity
 * colours as shown in this portfolio. MymbApp's come from its real brand preset.
 */
export const ecosystem = {
  name: "Apyte",
  url: "https://apyte.vercel.app",
  meaning: "«centro» en guaraní",
  intro:
    "Una plataforma SaaS para negocios de Paraguay. Todos los productos comparten un mismo núcleo de negocio y cada rubro tiene el suyo, con su nombre, su marca y sus pantallas.",
  points: [
    "Cada negocio ve solo sus datos: el aislamiento se resuelve en el servidor.",
    "Stock y caja se mueven con asientos inmutables y reversas auditadas.",
    "La facturación electrónica corre en segundo plano, fuera de la venta.",
    "Pruebas automáticas de unidad, de API y de navegador.",
  ],
  tech: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Playwright"],
  products: [
    {
      id: "mymbapp",
      name: "MymbApp",
      sector: "Veterinarias",
      meaning: "mymba, «animal»",
      text: "Agenda, historia clínica, ventas, stock y caja para clínicas veterinarias.",
      color: "#1d4fd7",
      accent: "#f59e0b",
    },
    {
      id: "nemuapp",
      name: "ÑemuApp",
      sector: "Comercios",
      meaning: "ñemu, «comercio»",
      text: "Ventas, compras, stock, listas de precios, presupuestos y pedidos.",
      color: "#0b7a63",
      accent: "#b7e36a",
    },
    {
      id: "jojapp",
      name: "JojApp",
      sector: "Contabilidad",
      meaning: "joja, «igual, parejo»",
      text: "Asientos, comprobantes, impuestos, sueldos y cierres para estudios contables.",
      color: "#5a3ea8",
      accent: "#c9b8ff",
    },
    {
      id: "tatakuapp",
      name: "TatakuApp",
      sector: "Gastronomía",
      meaning: "tatakua, «horno de barro»",
      text: "Carta y opciones por plato para lomiterías, pizzerías, cafés y restaurantes.",
      color: "#c2410c",
      accent: "#ffd08a",
    },
  ],
};
