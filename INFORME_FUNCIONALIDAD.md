# Informe de funcionalidad — México Explorer (portal turístico)

Documento descriptivo del proyecto **`Turistic_portal`**: propósito, arquitectura, flujos, módulos y comprobación de características implementadas. Última revisión alineada con el catálogo **México 100** (100 destinos), Next.js 15 y despliegue Docker opcional.

---

## 1. Resumen ejecutivo

**México Explorer** es una aplicación web **educativa y demostrativa** construida con **Next.js (App Router)** que presenta un catálogo de destinos turísticos de México con:

- Fichas detalladas por destino (URL única, SEO, datos estructurados).
- Exploración filtrada y paginada, búsqueda de texto, categorías y mapa geográfico con agrupación de marcadores.
- Visualización de agregados con **Chart.js** (popularidad, costos, categorías, radar de promedios).
- Herramientas de **planificación por presupuesto**, **comparación hasta 3 destinos** con veredicto automático e **informe ejecutivo** por macro regiones.
- Datos **centralizados en JSON**, validados con **Zod** en tiempo de compilación/carga del módulo, sin APIs externas obligatorias para el contenido principal.

Los textos, índices de popularidad, rangos de presupuesto y hoteles de ejemplo son **editoriales**: orientan la UX y la visualización de datos, no sustituyen fuentes oficiales ni reservas reales.

---

## 2. Stack tecnológico y herramientas

| Área | Tecnología |
|------|------------|
| Framework | Next.js 15 (App Router, SSG donde aplica) |
| UI | React 19, Tailwind CSS 3 |
| Tipografía | `next/font`: Montserrat (display), Lato (cuerpo) |
| Animación | Framer Motion (tarjetas, menú móvil) |
| Validación de datos | Zod 4 |
| Gráficas | Chart.js + react-chartjs-2 |
| Mapa | Leaflet, react-leaflet (carga dinámica sin SSR), leaflet.markercluster |
| Iconos | lucide-react (Navbar); emojis en fichas |
| Pruebas | Vitest |
| Contenedor | Docker multi-stage (Node 20 Alpine), `output: "standalone"` |

Scripts npm relevantes (`package.json`):

- `npm run dev` — servidor de desarrollo.
- `npm run build` — compilación de producción (exige JSON válido).
- `npm run generate:data` — regenera `lib/data/destinations.json` desde `scripts/gen-destinations.mjs` y `scripts/seeds-80.mjs`.
- `npm run test` — suite Vitest.
- `npm run clean` — elimina `.next`.

---

## 3. Arquitectura general y flujo de datos

### 3.1. Principio de “fuente única”

Todo el catálogo proviene de **`lib/data/destinations.json`**. No hay base de datos en tiempo de ejecución para destinos: el archivo se importa en **`lib/destinations.ts`**, se valida y se normaliza una sola vez al cargar el módulo.

```mermaid
flowchart LR
  subgraph build [Build / CI / Docker]
    SEEDS[seeds-80.mjs]
    GEN[gen-destinations.mjs]
    JSON[(destinations.json)]
    SEEDS --> GEN --> JSON
  end
  subgraph runtime [Arranque Next.js]
    JSON --> PARSE[parseDestinationsJson Zod]
    PARSE --> NORM[normalizeDestination]
    NORM --> ARR[destinations array]
    ARR --> PAGES[Páginas y componentes]
  end
```

### 3.2. Pipeline detallado

1. **Generación (opcional en local, obligatoria en Docker según Dockerfile)**  
   - `npm run generate:data` ejecuta `scripts/gen-destinations.mjs`.  
   - Combina **20 destinos “emblemáticos”** (contenido enriquecido en el script, alineado al proyecto original `Proyecto.txt`) con **80 filas** de `scripts/seeds-80.mjs` (nombre, slug, estado, coordenadas, macro región, categoría, icono, nivel de masificación).  
   - Cada registro cumple el esquema Zod (hoteles ≥ 5, comparaciones turísticas ≥ 2, `economicAnalysis` ≥ 20 caracteres, etc.).

2. **Carga en aplicación**  
   - `lib/destinations.ts` importa el JSON.  
   - `parseDestinationsJson()` (`lib/validateDestinations.ts`) valida **cada campo**; un error de esquema **rompe el build** o el arranque del servidor — garantía de integridad.

3. **Normalización**  
   - `normalizeDestination()` (`lib/normalizeDestination.ts`) aplica orden estable en listas (p. ej. hoteles y características por nombre), copia defensiva de arrays/objetos anidados (`tourismComparisons`, FAQ, etc.).

4. **Consumo**  
   - Páginas servidor y componentes cliente importan `destinations` o helpers (`getDestinationBySlug`, `getRegions`, `getMacroRegions`, …).

### 3.3. Renderizado Next.js

- **Rutas estáticas** para cada destino: `generateStaticParams` en `app/destino/[slug]/page.tsx` genera una ruta por slug del catálogo (100 rutas cuando hay 100 destinos).
- **Rutas de categorías** e **informe por zona** también usan `generateStaticParams` con slugs conocidos.
- **`MapClient`** se carga con `next/dynamic` y `ssr: false` en `app/mapa/page.tsx` porque Leaflet requiere `window`.

### 3.4. Layout global

- `app/layout.tsx` define fuentes, `globals.css`, **Footer** (server) y **Navbar** cargada con **`next/dynamic`** para separar el chunk del cliente (menor riesgo de timeouts en dev) y placeholder de altura fija mientras carga.
- `next.config.ts`: `output: "standalone"` para Docker; `experimental.optimizePackageImports: ["lucide-react"]` para reducir tamaño de bundles.

---

## 4. Modelo de datos (`Destination`)

Resumen de **características validadas por Zod** y presentes en TypeScript (`lib/types/destination.ts`):

| Grupo | Campos (ejemplos) |
|-------|-------------------|
| Identidad | `id`, `slug`, `name`, `location`, `region`, `macroRegion`, `category`, `lat`, `lng`, `icon` |
| Editorial corto | `description`, `funFact`, `cost`, `costLevel`, `days`, `rating`, `popularity`, `touristInterestIndex`, `crowdingLevel` |
| Viaje | `bestTimeToVisit`, `climateSummary`, `howToGetThere`, `nearbyAttractions`, `highlights`, `signatureExperiences`, `seasonalityNotes`, `infrastructureAndAccess`, `accessibilityNotes`, `idealTravelerProfile` |
| Informe ampliado | `identityAndCharacter`, `touristDifferentiation`, `economicAnalysis`, `tourismComparisons[]`, `vibe`, `vibeNotes` |
| Listas | `tips`, `pros`, `cons`, `tags`, `faq[]`, `externalLinks[]`, `keyCharacteristics[]` (mín. 3), `recommendedHotels[]` (mín. 5, URLs https) |
| Presupuesto | `estimatedBudgetRange` (min/max MXN editorial), `typicalTripDaysSuggested` |
| Reseña | `review`, `reviewer` |

**Macro regiones** (`macroRegion`): `Norte`, `Centro`, `Sur`, `Pacífico`, `Caribe y Golfo`.

**Categorías** mapeadas a rutas (`CATEGORY_SLUGS` / `CATEGORY_LABELS`): Playa, Ciudad, Arqueología, Naturaleza, Pueblo Mágico.

---

## 5. Mapa de rutas y funcionalidades por página

| Ruta | Tipo | Funcionalidad principal |
|------|------|-------------------------|
| `/` | Página inicio | Hero, accesos rápidos (Explorar, Mapa, Estadísticas, Comparar), grid de **6 destacados** por popularidad |
| `/explorar` | Cliente | Filtros: categoría, región editorial, **macro región**, presupuesto; **paginación** (12 ítems); tarjetas con animación; **vista rápida** (modal); enlace al planificador |
| `/destino/[slug]` | SSG | Ficha completa: hero, enlaces a mapa y comparar con query `?a=slug`, anclas internas, `DestinationDetailSections`, relacionados misma categoría, **JSON-LD** `TouristDestination`, metadata dinámica |
| `/categorias/[slug]` | SSG | Listado de destinos por categoría (playas, ciudades, arqueologia, naturaleza, pueblos-magicos) |
| `/mapa` | Cliente + dinámico | Mapa Leaflet OSM; **clusters** de marcadores; clic → `/destino/[slug]`; tooltip con icono, nombre y categoría |
| `/estadisticas` | Cliente (gráficas) | `ChartsSection`: 4 visualizaciones derivadas de `destinations` |
| `/informe` | Servidor | KPIs: conteos por macro región, tabla costo por macro región, top por `touristInterestIndex` y por `popularity` |
| `/informe/zonas/[slug]` | SSG | Listado de destinos filtrado por macro región (`norte`, `centro`, `sur`, `pacifico`, `caribe-y-golfo`) |
| `/buscar` | Cliente | Búsqueda de texto (≥2 caracteres), normalización sin acentos; campos: nombre, ubicación, región, categoría, descripción, tags, highlights |
| `/planificador` | Cliente | Formulario: rango presupuesto diario MXN, días, categorías y regiones múltiples, etiquetas coma-separadas, **exclusión por slugs** (textarea); motor `recommendDestinations`; persistencia **`localStorage`** |
| `/comparar` | Cliente + Suspense | Hasta **3** destinos; lectura inicial de URL `?a=&b=&c=`; veredicto `compareVerdict`; tabla dimensiones + presupuesto + popularidad/índice + tips |
| `/recorridos` | Servidor | Tres rutas temáticas predefinidas (Maya, Colonial, Naturaleza) con enlaces a fichas por slug |
| `/acerca` | Servidor | Metadatos del proyecto, avisos editoriales, referencia México 100 y `Proyecto_actualizado_2.txt` |

**Navegación principal (`Navbar`)**: Inicio, Explorar, Mapa, **Informe**, Estadísticas, desplegable Categorías, Buscar, Planificador, Comparar, Acerca, Recorridos; menú móvil animado.

**Footer**: enlaces a Explorar, Mapa, Estadísticas, Buscar, Planificador, Comparar, Acerca, Recorridos y categorías (no duplica “Informe”; el informe está en la barra superior).

---

## 6. Descripción detallada de funcionalidades principales

### 6.1. Inicio (`/`)

- Presenta la propuesta de valor y accesos directos a módulos clave.
- Muestra **6 destinos** con mayor `popularity` del catálogo actual (dinámico respecto al JSON).

### 6.2. Explorar

- **Filtrado combinado** sobre el array en memoria: categoría, región (valor de `region` por destino), macro región (`macroRegion`), costo (`cost`).
- **Paginación**: tamaño de página 12; botones Anterior/Siguiente; contador “Mostrando X–Y de Z”; al cambiar filtros se reinicia a página 1.
- **Tarjeta (`DestinationCard`)**: enlace a ficha, icono, rating, categoría, costo en iconos 💰, descripción truncada, animación Framer Motion; botón opcional **Vista rápida** que no navega y abre modal.
- **`DestinationPreviewModal`**: resumen sin salir de la lista (según implementación del componente).

### 6.3. Ficha de destino

- **Breadcrumbs**: Explorar → categoría → nombre.
- **Secciones** (`DestinationDetailSections`): características, descripción, dato curioso, métricas días/costo/rating, identidad, **panorama económico**, **comparaciones turísticas**, **ambiente (vibe)**, clima, llegada/infraestructura, experiencias, pros/cons, FAQ, enlaces externos, hoteles (con disclaimer), reseña, tips, tags.
- **Relacionados**: hasta 3 del mismo `category`.
- **SEO**: `generateMetadata` con título y descripción; JSON-LD Schema.org `TouristDestination`.

### 6.4. Mapa

- Marcadores por `lat`/`lng`.
- **`markerClusterGroup`**: agrupa pins cercanos; zoom o clic para expandir.
- Clic en marcador → navegación a la ficha.

### 6.5. Estadísticas (Chart.js)

Datos **siempre** derivados de `destinations` en el cliente (`ChartsSection`):

1. **Barras**: top 10 por `popularity`.  
2. **Bubble**: eje X días recomendados, eje Y `costLevel`, tamaño ∝ `rating`.  
3. **Doughnut**: `countByCategory`.  
4. **Radar**: promedios globales de popularidad, rating×20, índice de interés (`radarProfileAverages`).

Colores alineados a la paleta del sitio (terracota, talavera, dorado).

### 6.6. Informe y zonas

- **`/informe`**: usa `countByMacroRegion`, `costDistributionByMacroRegion`, `topByScore`, `topByPopularity` de `lib/analytics.ts`.
- **Tarjetas por macro región** enlazan a `/informe/zonas/[slug]`.
- **Zona**: lista ordenada alfabéticamente por nombre con enlaces a fichas.

### 6.7. Buscar

- Normalización Unicode NFD y eliminación de diacríticos para coincidencias insensibles a acentos.
- Umbral mínimo 2 caracteres antes de filtrar.

### 6.8. Planificador

- **`recommendDestinations`**: función pura; puntuación por etiquetas, proximidad del gasto diario estimado al rango del usuario, ajuste por `typicalTripDaysSuggested`, `rating`, `popularity`; respeta filtros de categoría/región y **`excludeSlugs`**.
- Estado guardado en `localStorage` bajo clave definida en la página (presupuesto, días, selecciones, tags, exclusiones).

### 6.9. Comparar

- Selección de hasta 3 destinos desde lista completa (botones).
- **URL compartible**: `?a=slug&b=slug&c=slug` hidrata la selección al montar (`useSearchParams` dentro de `Suspense`).
- **Veredicto**: comparación de coste relativo, masificación, días sugeridos, mejor rating, **coherencia de macro regiones**.
- **Tabla**: dimensiones de `dimensionRows` (macro región, coste, clima, época, acceso, infraestructura, masificación, perfil, accesibilidad) más filas extra de presupuesto MXN/día, popularidad/índice, tips (hasta 3).

### 6.10. Recorridos

- Contenido **estático en código**: tres itinerarios con arreglos de slugs; enlaces generados con `getDestinationBySlug` para validar existencia en la lista mostrada.

### 6.11. Acerca

- Texto legal/editorial breve; mención del catálogo México 100 y referencia a documentación externa (`Proyecto_actualizado_2.txt` / carpeta `referencias/` en el repo padre si aplica).

---

## 7. Lógica de negocio en librerías

### 7.1. `lib/analytics.ts`

Funciones puras para agregación: conteos por categoría/región/macro región, promedios de popularidad por región, distribución de `costLevel`, `topByPopularity`, `topByScore` (por `touristInterestIndex`), `costDistributionByMacroRegion`, `radarProfileAverages`.

### 7.2. `lib/compareVerdict.ts`

- `compareVerdict`: genera frases en español sin inventar datos fuera del modelo.  
- `dimensionRows`: alimenta la tabla del comparador.

### 7.3. `lib/macroRegionRoutes.ts`

- Slugs URL para zonas del informe, mapas slug ↔ etiqueta de macro región, lista ordenada para UI.

### 7.4. `lib/chartRegister.ts`

- Registro central de componentes Chart.js usados por `ChartsSection`.

---

## 8. Pruebas automatizadas (Vitest)

| Archivo | Qué valida |
|---------|------------|
| `lib/validateDestinations.test.ts` | El JSON de producción parsea con Zod y cumple mínimos (p. ej. cantidad de destinos esperada del catálogo, hoteles ≥ 5) |
| `lib/analytics.test.ts` | `countByCategory` suma al total; `topByPopularity` orden descendente |
| `lib/compareVerdict.test.ts` | Comportamiento del veredicto con 0/1/2+ destinos |
| `lib/recommendDestinations.test.ts` | Motor de recomendación y filtros |

Ejecución: `npm run test`.

---

## 9. Docker y despliegue

- **`Dockerfile`** (multi-stage): `npm ci` → **`npm run generate:data`** → `npm run build`; imagen final solo con `standalone`, `static` y `public`.
- **`docker-compose.yml`**: servicio `mexico-explorer`, puerto 3000, variables de entorno, healthcheck con `fetch` interno.
- **`.dockerignore`**: excluye `node_modules`, `.next`, `.git`, IDE, cobertura, `.md` del contexto.

---

## 10. Checklist de características (validación)

Marcado como **Sí** si está implementado en el código descrito; **Parcial** si existe limitación conocida.

| # | Característica | Estado |
|---|----------------|--------|
| 1 | Catálogo único JSON versionado | Sí |
| 2 | Validación estricta con Zod al cargar datos | Sí |
| 3 | Normalización estable de listas | Sí |
| 4 | ~100 destinos (20 + 80 seeds) con regeneración por script | Sí |
| 5 | SSG de fichas por `generateStaticParams` | Sí |
| 6 | Macro regiones en datos, filtros e informe | Sí |
| 7 | Ficha tipo informe (economía, comparaciones, vibe) | Sí |
| 8 | Explorar con paginación y filtros múltiples | Sí |
| 9 | Búsqueda textual con normalización | Sí |
| 10 | Categorías con rutas dedicadas | Sí |
| 11 | Mapa con clusters | Sí |
| 12 | Estadísticas Chart.js (4 gráficos) | Sí |
| 13 | Informe KPI + páginas por zona | Sí |
| 14 | Planificador con scoring y localStorage | Sí |
| 15 | Exclusión de destinos por slug en planificador | Sí |
| 16 | Comparador hasta 3 + URL query | Sí |
| 17 | Veredicto y matriz multidimensional | Sí |
| 18 | Recorridos temáticos estáticos | Sí |
| 19 | Navbar responsive + Framer Motion | Sí |
| 20 | Footer con enlaces principales | Sí |
| 21 | Breadcrumbs en secciones clave | Sí |
| 22 | JSON-LD y metadata por destino | Sí |
| 23 | Tests Vitest en lógica núcleo | Sí |
| 24 | Docker build con `generate:data` | Sí |
| 25 | Importación automática desde `Proyecto_actualizado_2.txt` | Parcial — documentado en `referencias/`; la lista concreta sigue en `seeds-80.mjs` hasta pegar/importar el TXT |
| 26 | Footer con enlace a `/informe` | Parcial — informe accesible desde Navbar; Footer no lo lista |
| 27 | Datos en tiempo real / API turística externa | No — fu fuera de alcance (proyecto editorial offline) |

---

## 11. Flujo de usuario resumido (casos típicos)

```mermaid
flowchart TD
  A[Usuario entra a /] --> B{Objetivo}
  B -->|Explorar catálogo| C[/explorar]
  B -->|Ver mapa| D[/mapa]
  B -->|Métricas| E[/estadisticas]
  B -->|Informe agregado| F[/informe]
  C --> G[Filtra y pagina]
  G --> H[/destino/slug]
  D --> H
  G --> I[Vista rápida modal]
  H --> J[Comparar o Mapa]
  J --> K[/comparar?a=...]
  C --> L[/planificador]
  L --> H
```

---

## 12. Mantenimiento y extensión

- **Añadir o cambiar destinos**: editar `scripts/gen-destinations.mjs` y/o `scripts/seeds-80.mjs`, luego `npm run generate:data` y verificar `npm run build` y `npm run test`.
- **Cambiar reglas de validación**: actualizar `lib/validateDestinations.ts` y el tipo en `lib/types/destination.ts` de forma coherente.
- **Nueva macro región**: extender enum Zod, tipo TypeScript, `macroRegionRoutes`, filtros e informe.

---

*Fin del informe. Para la referencia editorial “México 100” y el archivo `Proyecto_actualizado_2.txt`, consulte también `../referencias/LEEME_Proyecto_actualizado_2.txt` en el repositorio de evidencia.*
