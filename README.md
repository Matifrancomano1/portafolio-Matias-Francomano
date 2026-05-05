# Matias Francomano — Portfolio

Next.js 14 · Tailwind CSS · TypeScript · Framer Motion · Vercel

## Setup local

```bash
npm install
npm run dev
# http://localhost:3000
```

## Deploy en Vercel

```bash
# 1. Instalá Vercel CLI (una sola vez)
npm i -g vercel

# 2. Desde la carpeta del proyecto
vercel

# 3. Para deploys siguientes
vercel --prod
```

O conectá el repo a vercel.com → Import Project → deploy automático.

---

## Personalización — qué tocar

### Datos de contacto
`components/Contact.tsx` → bloque `CONTACT` al principio del archivo.

### Proyectos
`data/projects.ts` → array `projects`. Cada proyecto tiene:
- `name`, `domain`, `result`, `situation`, `task`, `action` en EN y ES
- `stack`: array de strings
- `badge`: `"production"` | `"dev"` | `"team"`
- `github` y `demo`: URLs opcionales
- `confidential: true` → muestra el aviso NDA

### Traducciones (textos del sitio)
`data/translations.ts` → objeto `t` con claves `en` y `es`.

### Stack pills del Hero
`components/Hero.tsx` → array `coreStack`. Cada item tiene `label` y `highlight` (boolean).

### Estadísticas del Hero
`components/Hero.tsx` → array dentro del componente con `value` y `label`.

### Servicios
`data/translations.ts` → `services.items` en ambos idiomas.

### Colores y fuentes
`app/globals.css` → variables CSS en `:root`.
`tailwind.config.ts` → extensión de tema.

---

## Estructura de archivos

```
portfolio/
├── app/
│   ├── globals.css        ← variables CSS, fuentes, animaciones
│   ├── layout.tsx         ← metadata SEO
│   └── page.tsx           ← composición de secciones
├── components/
│   ├── LangProvider.tsx   ← contexto EN/ES
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── ProjectCard.tsx    ← card con STAR expandible
│   ├── Services.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
└── data/
    ├── projects.ts        ← FUENTE ÚNICA de proyectos
    └── translations.ts    ← todos los textos EN/ES
```

---

## Agregar un proyecto nuevo

1. Abrí `data/projects.ts`
2. Copiá un objeto del array `projects`
3. Completá todos los campos (en y es)
4. Agregalo al array

```ts
{
  id: "mi-proyecto",
  categories: ["fullstack"],          // "fullstack" | "gov" | "saas" | "health"
  featured: false,
  name: "Nombre del Proyecto",
  domain: { en: "Domain", es: "Dominio" },
  result: { en: "...", es: "..." },
  situation: { en: "...", es: "..." },
  task: { en: "...", es: "..." },
  action: { en: "...", es: "..." },
  stack: ["Tech1", "Tech2"],
  status: { en: "In development", es: "En desarrollo" },
  role: { en: "Solo developer", es: "Developer único" },
  badge: "dev",                        // "production" | "dev" | "team"
  github: "https://github.com/...",   // opcional
  demo: "https://...",                // opcional
  confidential: false,
}
```

---

## Dominio personalizado (opcional)

En Vercel → Settings → Domains → Add → `matiasfranco.dev`
