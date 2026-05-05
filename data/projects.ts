export type ProjectCategory = "fullstack" | "gov" | "saas" | "health";
export type ProjectStatus = "production" | "dev" | "team";

export interface Project {
  id: string;
  categories: ProjectCategory[];
  featured: boolean;
  name: string;
  domain: { en: string; es: string };
  result: { en: string; es: string };
  situation: { en: string; es: string };
  task: { en: string; es: string };
  action: { en: string; es: string };
  stack: string[];
  status: { en: string; es: string };
  role: { en: string; es: string };
  badge: ProjectStatus;
  github?: string;
  demo?: string;
  confidential?: boolean;
}

export const projects: Project[] = [
  {
    id: "rdam",
    categories: ["fullstack", "gov"],
    featured: true,
    name: "RDAM",
    domain: {
      en: "Gov · Alimentary Debt Management",
      es: "Gov · Gestión de Deudores Alimentarios",
    },
    result: {
      en: "Reduced delinquency rate and eliminated manual payment processing for hundreds of active records. Live in production.",
      es: "Redujo la tasa de morosidad y eliminó la gestión manual de pagos para cientos de registros activos. En producción.",
    },
    situation: {
      en: "No centralized control over alimony debtors — notifications were manual, payments had no integration, and tracking was done via spreadsheets.",
      es: "Sin control centralizado sobre deudores alimentarios — notificaciones manuales, pagos sin integración y seguimiento por planillas.",
    },
    task: {
      en: "Design and implement a full tracking, notification and payment system for hundreds of active records, as the sole developer.",
      es: "Diseñar e implementar un sistema completo de seguimiento, notificación y pago para cientos de registros activos, como único developer.",
    },
    action: {
      en: "Full-stack end-to-end: NestJS backend, React TSX frontend, NeonDB for persistence, PlusPagos integration for online payments. Automated notification pipeline for debtors.",
      es: "Fullstack end-to-end: backend NestJS, frontend React TSX, NeonDB para persistencia, integración PlusPagos para pagos online. Pipeline de notificaciones automáticas.",
    },
    stack: ["NestJS", "React TSX", "NeonDB", "PlusPagos", "TypeScript"],
    status: { en: "Production", es: "Producción" },
    role: { en: "Solo developer", es: "Developer único" },
    badge: "production",
    confidential: true,
  },
  {
    id: "saas-turnos",
    categories: ["fullstack", "saas"],
    featured: false,
    name: "SaaS Turnos",
    domain: {
      en: "SaaS · Technical Services",
      es: "SaaS · Servicios Técnicos",
    },
    result: {
      en: "Increased daily appointment volume, multi-channel automated notifications, eliminated WhatsApp-based management.",
      es: "Aumentó el volumen de turnos diarios, notificaciones multicanal automatizadas, eliminó la gestión por WhatsApp.",
    },
    situation: {
      en: "Technical service companies managed appointments via WhatsApp and spreadsheets — no lifecycle, no automated reminders, no billing.",
      es: "Empresas de servicios técnicos gestionaban turnos por WhatsApp y planillas — sin ciclo de vida, sin recordatorios automáticos ni facturación.",
    },
    task: {
      en: "Design a multi-tenant SaaS platform covering the full appointment lifecycle: request → quote → confirm → remind → close.",
      es: "Diseñar una plataforma SaaS multiempresa que cubra el ciclo completo: solicitud → cotización → confirmación → recordatorio → cierre.",
    },
    action: {
      en: "Modular monolith architecture ready for microservices. 9 decoupled modules, async messaging via RabbitMQ, Redis cache, multi-channel notifications (WhatsApp API + Gmail API + Google Calendar).",
      es: "Arquitectura monolito modular preparada para microservicios. 9 módulos desacoplados, mensajería asíncrona con RabbitMQ, caché Redis, notificaciones multicanal.",
    },
    stack: [
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "WhatsApp API",
      "Gmail API",
      "Google Calendar",
    ],
    status: { en: "In development", es: "En desarrollo" },
    role: { en: "Solo developer", es: "Developer único" },
    badge: "dev",
  },
  {
    id: "sigocp",
    categories: ["fullstack", "gov"],
    featured: false,
    name: "SIGOCP",
    domain: {
      en: "Gov · Construction & Cost Management",
      es: "Gov · Gestión de Obras y Costos",
    },
    result: {
      en: "Centralized cost control, workforce tracking and public citizen portal for municipal infrastructure projects. Full functional spec v1.0 complete.",
      es: "Control de costos centralizado, seguimiento de personal y portal ciudadano para proyectos de infraestructura municipal. Especificación funcional v1.0 completa.",
    },
    situation: {
      en: "Municipal governments and construction companies managed projects with scattered budgets, no real-time cost control, and no citizen-facing transparency.",
      es: "Municipios y constructoras gestionaban obras con presupuestos dispersos, sin control de costos en tiempo real ni transparencia hacia ciudadanos.",
    },
    task: {
      en: "Design a system centralizing works, costs, personnel, materials, invoices and a public citizen portal with real-time progress.",
      es: "Diseñar un sistema que centralice obras, costos, personal, materiales, facturas y un portal ciudadano público con avance en tiempo real.",
    },
    action: {
      en: "Full functional architecture: 7 modules (works, processes, attendance, costs, invoices, stock, public portal), 4 user roles with granular permissions, automated contract alerts.",
      es: "Arquitectura funcional completa: 7 módulos (obras, procesos, asistencia, costos, facturas, stock, portal público), 4 roles con permisos granulares, alertas automatizadas.",
    },
    stack: ["Spring Boot", "Angular", "PostgreSQL"],
    status: { en: "In development", es: "En desarrollo" },
    role: { en: "Solo developer", es: "Developer único" },
    badge: "dev",
  },
  {
    id: "deudas-pacientes",
    categories: ["fullstack", "health"],
    featured: false,
    name: "Patient Debt System",
    domain: { en: "Health · Sanatorium", es: "Salud · Sanatorio" },
    result: {
      en: "Full debt lifecycle with patient self-service portal, automated email/WhatsApp notifications and delinquency reporting.",
      es: "Ciclo completo de deudas con portal self-service para pacientes, notificaciones automáticas email/WhatsApp y reportes de morosos.",
    },
    situation: {
      en: "Sanatorium administrative staff managed patient debts without a centralized system — no payment traceability, no automated notifications.",
      es: "Personal administrativo de un sanatorio gestionaba deudas de pacientes sin sistema centralizado — sin trazabilidad de pagos ni notificaciones automáticas.",
    },
    task: {
      en: "Web platform with 3 roles (patient, admin, superadmin), 5-state debt lifecycle and multi-channel notifications.",
      es: "Plataforma web con 3 roles (paciente, administrativo, admin), ciclo de vida de 5 estados de deuda y notificaciones multicanal.",
    },
    action: {
      en: "Full cycle: debt creation → review → approval → payment (full/partial/installments) → receipt. Gmail + WhatsApp integration. Delinquency reports with advanced filters.",
      es: "Ciclo completo: carga de deuda → revisión → aprobación → pago (total/parcial/cuotas) → comprobante. Integración Gmail + WhatsApp. Reportes de morosos con filtros.",
    },
    stack: [
      "Spring Boot",
      "React TSX",
      "PostgreSQL",
      "Gmail API",
      "WhatsApp API",
    ],
    status: { en: "Production", es: "Producción" },
    role: {
      en: "Team · external DB integration",
      es: "Equipo · integración BD externa",
    },
    badge: "production",
  },
  {
    id: "mesa-ayuda",
    categories: ["fullstack", "gov"],
    featured: false,
    name: "HelpDesk — Poder Judicial",
    domain: {
      en: "Justice · IT Infrastructure",
      es: "Justicia · Infraestructura IT",
    },
    result: {
      en: "Replaced spreadsheets and emails across distributed court branches with centralized ticketing, HW/SW inventory and contract management.",
      es: "Reemplazó planillas y emails en sedes judiciales distribuidas con tickets centralizados, inventario HW/SW y gestión de contratos.",
    },
    situation: {
      en: "The Judicial Branch managed IT incidents, hardware/software inventory and vendor contracts via spreadsheets, emails and phone calls — no traceability.",
      es: "El Poder Judicial gestionaba incidentes IT, inventario HW/SW y contratos de proveedores con planillas, mails y llamadas — sin trazabilidad.",
    },
    task: {
      en: "System with 6 integrated modules: HelpDesk (tickets), HW inventory, SW inventory, contracts, territorial organization and role-based security.",
      es: "Sistema con 6 módulos integrados: Mesa de Ayuda (tickets), Inventario HW, Inventario SW, Contratos, Organización territorial y Seguridad por roles.",
    },
    action: {
      en: "Complete functional architecture with jurisdictional hierarchy (district → city → building → court), ticket lifecycle, contract expiry alerts, immutable audit trail and real-time dashboard.",
      es: "Arquitectura funcional completa con jerarquía jurisdiccional (circunscripción → ciudad → edificio → juzgado), ciclo de vida de tickets, alertas de contratos, auditoría inmutable y dashboard.",
    },
    stack: ["Node.js", "Angular", "PostgreSQL"],
    status: { en: "Production", es: "Producción" },
    role: {
      en: "Team · 3 developers",
      es: "Equipo · 3 developers",
    },
    badge: "production",
  },
];
