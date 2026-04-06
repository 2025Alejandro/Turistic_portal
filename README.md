# México Explorer 2.0

Portal turístico interactivo con catálogo **México 100** (~100 destinos editoriales). Construido con **Next.js 15** (App Router), **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, mapas **Leaflet** con **clusters**, gráficos **Chart.js**, validación de datos con **Zod** y despliegue opcional con **Docker**.

Los textos, índices, presupuestos estimados y enlaces de hoteles son **editoriales** (demostración de UX y visualización de datos), no sustituyen información oficial ni reservas reales.

## Características principales

- **Inicio**: hero, accesos rápidos y destinos destacados por popularidad
- **Explorar**: filtros por categoría, región editorial, macro región y presupuesto; **paginación** (12 por página); vista rápida en modal
- **Categorías**: rutas `/categorias/[slug]` (playas, ciudades, arqueología, naturaleza, pueblos mágicos)
- **Ficha por destino** (`/destino/[slug]`): informe ampliado (identidad, economía, comparaciones turísticas, ambiente, clima, FAQ, hoteles, etc.), SEO y JSON-LD
- **Mapa**: marcadores geográficos con **agrupación (clusters)**; clic abre la ficha
- **Estadísticas**: barras (top popularidad), burbujas (días vs costo), doughnut (categorías), radar (promedios del catálogo)
- **Informe** (`/informe`): KPIs por macro región, distribución de costo y rankings; **zonas** (`/informe/zonas/[slug]`)
- **Buscar**: texto libre con búsqueda insensible a acentos (mínimo 2 caracteres)
- **Planificador**: recomendaciones por presupuesto diario, días, categorías, regiones, etiquetas y **exclusión por slugs**; estado en `localStorage`
- **Comparar**: hasta 3 destinos, veredicto automático, matriz comparativa; URL compartible `?a=&b=&c=`
- **Recorridos**: itinerarios temáticos con enlaces a fichas
- **Acerca**: metodología y avisos del proyecto
- **Diseño**: paleta México (terracota, talavera, dorado), Montserrat + Lato

Documentación ampliada: **[INFORME_FUNCIONALIDAD.md](./INFORME_FUNCIONALIDAD.md)** (flujos, arquitectura y checklist de funcionalidades).

## Requisitos

- **Node.js** 20+
- **npm** (recomendado; lockfile `package-lock.json` para `npm ci` en Docker)

## Instalación y desarrollo

```bash
cd Turistic_portal
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Regenerar el catálogo (JSON)

El archivo `lib/data/destinations.json` se puede volver a generar desde los scripts (20 destinos base + 80 semillas):

```bash
npm run generate:data
```

Luego conviene verificar `npm run build` y `npm run test`.

## Build de producción

```bash
npm run build
npm start
```

El build valida el JSON con **Zod** al importar `lib/destinations.ts`; si el esquema no cumple, la compilación falla.

## Scripts npm

| Script | Descripción |
|--------|-------------|
| `dev` | Servidor de desarrollo Next.js |
| `build` | Compilación de producción |
| `start` | Sirve la salida de producción |
| `lint` | ESLint |
| `test` | Vitest (`lib/*.test.ts`) |
| `generate:data` | Genera `lib/data/destinations.json` |
| `clean` | Elimina la carpeta `.next` |

## Docker

La imagen ejecuta en la fase de build: `npm ci` → **`npm run generate:data`** → `npm run build` (salida **standalone**).

Desde esta carpeta:

```bash
docker compose build
docker compose up -d
```

La app queda en [http://localhost:3000](http://localhost:3000).

Alternativa manual:

```bash
docker build -t mexico-explorer:2.0.0 .
docker run -p 3000:3000 mexico-explorer:2.0.0
```

## Estructura del proyecto (resumen)

```
Turistic_portal/
├── app/                      # App Router
│   ├── layout.tsx            # Fuentes, Navbar dinámico, Footer
│   ├── page.tsx              # Inicio
│   ├── explorar/
│   ├── categorias/[slug]/
│   ├── destino/[slug]/
│   ├── mapa/
│   ├── estadisticas/
│   ├── informe/              # Informe + zonas/[slug]
│   ├── buscar/
│   ├── planificador/
│   ├── comparar/
│   ├── recorridos/
│   └── acerca/
├── components/               # Navbar, Footer, MapClient, ChartsSection, etc.
├── lib/
│   ├── data/destinations.json
│   ├── destinations.ts       # Carga, validación y helpers
│   ├── validateDestinations.ts
│   ├── normalizeDestination.ts
│   ├── analytics.ts
│   ├── compareVerdict.ts
│   ├── recommendDestinations.ts
│   ├── macroRegionRoutes.ts
│   └── types/destination.ts
├── scripts/
│   ├── gen-destinations.mjs
│   └── seeds-80.mjs
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── INFORME_FUNCIONALIDAD.md
└── package.json
```

## Referencia editorial (México 100)

El criterio de contenido ampliado puede alinearse con el informe **Proyecto_actualizado_2.txt**. En el repositorio padre existe la guía **`referencias/LEEME_Proyecto_actualizado_2.txt`** (ruta relativa desde la carpeta `Evidencia final Turistico`).

## Tecnologías

- **Next.js 15** (App Router, `output: "standalone"`)
- **React 19** + **TypeScript**
- **Tailwind CSS** 3.x
- **Framer Motion**
- **Zod**
- **Chart.js** + **react-chartjs-2**
- **Leaflet** + **react-leaflet** + **leaflet.markercluster**
- **Lucide React**
- **Vitest**

## Licencia / uso

Proyecto educativo. Datos y métricas con fines ilustrativos.
