# Portafolio Gustavo Ismael Virgen Soto

## Stack
- **Astro 4** — framework principal
- **Tailwind CSS** — estilos utility-first
- **Netlify / Vercel** — deploy recomendado

## Estructura del proyecto
```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Experience.astro
│   │   ├── Skills.astro
│   │   ├── Certifications.astro
│   │   ├── Contact.astro
│   │   └── AdminPanel.astro
│   ├── data/
│   │   └── portfolio.json        ← toda la data editable
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro           ← portafolio público
│   │   └── admin/
│   │       ├── index.astro       ← login admin
│   │       └── dashboard.astro   ← panel de edición
│   └── middleware.ts             ← protección de rutas admin
└── package.json
```

## Instalación
```bash
npm create astro@latest portfolio -- --template minimal
cd portfolio
npm install @astrojs/tailwind tailwindcss
npx astro add tailwind
npm run dev
```

## Credenciales admin por defecto
- Usuario: `gustavo`
- Password: `admin2024` (cambiar en producción via variable de entorno)
