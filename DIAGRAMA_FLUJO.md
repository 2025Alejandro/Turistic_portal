# Diagrama de flujo del proyecto — México Explorer 2.0

Documento de análisis y diagramas de flujo del portal turístico México Explorer (Next.js 15, App Router).

---

## 1. Visión general del proyecto

| Aspecto | Descripción |
|--------|-------------|
| **Tipo** | SPA (Single Page Application) con rutas estáticas y dinámicas |
| **Framework** | Next.js 15 (App Router) |
| **Datos** | Fuente única: `lib/data/destinations.json` (20 destinos) |
| **Render** | Páginas estáticas (SSG) donde aplica; cliente para filtros, mapa y comparador |

---

## 2. Arquitectura de alto nivel

```mermaid
flowchart TB
    subgraph Usuario
        U[Usuario / Navegador]
    end

    subgraph NextJS["Next.js App"]
        Layout[layout.tsx\nNavbar + Footer]
        subgraph Rutas["Rutas (App Router)"]
            R1[/ - Home]
            R2[/explorar]
            R3[/categorias/slug]
            R4[/destino/slug]
            R5[/mapa]
            R6[/estadisticas]
            R7[/comparar]
            R8[/recorridos]
        end
    end

    subgraph Datos["Capa de datos"]
        JSON[destinations.json]
        Lib[lib/destinations.ts\nlib/types/destination.ts]
    end

    subgraph UI["Componentes UI"]
        Hero[Hero]
        Card[DestinationCard]
        Bread[Breadcrumbs]
        Map[MapClient]
        Charts[ChartsSection]
    end

    U --> Layout
    Layout --> Rutas
    Rutas --> UI
    Rutas --> Lib
    Lib --> JSON
```

---

## 3. Flujo de navegación (rutas)

Diagrama de cómo el usuario puede moverse entre pantallas.

```mermaid
flowchart LR
    subgraph Entrada
        HOME["/ (Inicio)"]
    end

    subgraph Navegación_principal["Navegación principal"]
        EXPLORAR["/explorar\nExplorar"]
        MAPA["/mapa\nMapa"]
        ESTAD["/estadisticas\nEstadísticas"]
        COMPARAR["/comparar\nComparar"]
        RECORRIDOS["/recorridos\nRecorridos"]
    end

    subgraph Categorías["Por categoría"]
        P["/categorias/playas"]
        C["/categorias/ciudades"]
        A["/categorias/arqueologia"]
        N["/categorias/naturaleza"]
        PM["/categorias/pueblos-magicos"]
    end

    subgraph Detalle["Ficha de destino"]
        D["/destino/:slug\n(20 posibles)"]
    end

    HOME --> EXPLORAR
    HOME --> MAPA
    HOME --> ESTAD
    HOME --> COMPARAR
    HOME --> RECORRIDOS

    EXPLORAR --> P
    EXPLORAR --> C
    EXPLORAR --> A
    EXPLORAR --> N
    EXPLORAR --> PM

    P --> D
    C --> D
    A --> D
    N --> D
    PM --> D

    EXPLORAR --> D
    MAPA --> D
    RECORRIDOS --> D
    COMPARAR --> D
```

---

## 4. Flujo de datos (origen → pantallas)

```mermaid
flowchart TB
    JSON["destinations.json\n(20 objetos con\nslug, lat, lng, etc.)"]

    Lib["lib/destinations.ts"]
    Types["lib/types/destination.ts\n(CATEGORY_SLUGS,\nCATEGORY_LABELS)"]

    JSON --> Lib
    Types --> Lib

    Lib -->|destinations| Home["page.tsx (Home)\nTop 6 por popularidad"]
    Lib -->|destinations + filter| Explorar["explorar/page.tsx\nFiltro categoría + presupuesto"]
    Lib -->|getDestinationsByCategory| Cat["categorias/[slug]/page.tsx"]
    Lib -->|getDestinationBySlug\ngetRelatedDestinations| Destino["destino/[slug]/page.tsx"]
    Lib -->|destinations (markers)| Mapa["mapa/page.tsx → MapClient"]
    Lib -->|destinations| Charts["estadisticas → ChartsSection"]
    Lib -->|destinations| Comparar["comparar/page.tsx"]
    Lib -->|getDestinationBySlug| Recorridos["recorridos/page.tsx\npor slug en cada ruta"]
```

---

## 5. Jerarquía de componentes por página

```mermaid
flowchart TB
    Layout["RootLayout\nlayout.tsx"]

    Layout --> Navbar["Navbar"]
    Layout --> Main["<main>"]
    Layout --> Footer["Footer"]

    Main --> Page["Página actual"]

    subgraph Home
        Page --> Hero
        Page --> Links["Links: Explorar, Mapa, Estadísticas, Comparar"]
        Page --> Grid1["Grid de DestinationCard x6"]
    end

    subgraph Explorar
        Page --> Bread1["Breadcrumbs"]
        Page --> Sidebar["Sidebar: select categoría, presupuesto"]
        Page --> Grid2["Grid de DestinationCard\n(filtrado)"]
    end

    subgraph Categoría
        Page --> Bread2["Breadcrumbs"]
        Page --> Grid3["Grid de DestinationCard"]
    end

    subgraph Destino
        Page --> Bread3["Breadcrumbs"]
        Page --> Detalle["Detalle: descripción, dato curioso,\nreseña, tips, relacionados"]
        Detalle --> Related["DestinationCard x3 relacionados"]
    end

    subgraph Mapa
        Page --> Bread4["Breadcrumbs"]
        Page --> MapClient["MapClient (Leaflet)"]
        Page --> ListaLinks["Lista de enlaces a /destino/slug"]
    end

    subgraph Estadísticas
        Page --> Bread5["Breadcrumbs"]
        Page --> ChartsSection["ChartsSection\n(Bar + Bubble)"]
    end

    subgraph Comparar
        Page --> Bread6["Breadcrumbs"]
        Page --> Botones["Botones selección destinos"]
        Page --> Tabla["Tabla comparativa"]
    end

    subgraph Recorridos
        Page --> Bread7["Breadcrumbs"]
        Page --> CardsRec["Cards por recorrido\n+ links a /destino/slug"]
    end
```

---

## 6. Flujo de Explorar (filtros y grid)

```mermaid
flowchart LR
    A[Usuario en /explorar] --> B[Selecciona Categoría]
    B --> C[Selecciona Presupuesto]
    C --> D[useMemo: filter destinos]
    D --> E{Coincidencias?}
    E -->|Sí| F[Render DestinationCard por cada uno]
    E -->|No| G[Mensaje: No hay destinos]
    F --> H[Clic en card]
    H --> I[Navega a /destino/slug]
    C --> J[Restablecer filtros]
    J --> B
```

---

## 7. Flujo de ficha de destino (SSG + datos)

```mermaid
flowchart TB
    A[Request /destino/:slug] --> B[generateStaticParams?\n20 slugs]
    B --> C[params.slug]
    C --> D[getDestinationBySlug(slug)]
    D --> E{Destino existe?}
    E -->|No| F[notFound()]
    E -->|Sí| G[getRelatedDestinations(dest)]
    G --> H[generateMetadata para SEO]
    H --> I[Render: Breadcrumbs,\nheader, descripción,\ndato curioso, métricas,\nreseña, tips]
    I --> J[Sección relacionados:\nDestinationCard x3]
    J --> K[Clic en relacionado → /destino/otro-slug]
```

---

## 8. Flujo de Mapa (cliente)

```mermaid
flowchart LR
    A[/mapa] --> B[destinations → markers\nid, slug, name, lat, lng]
    B --> C[dynamic MapClient\nssr: false]
    C --> D[MapContainer Leaflet]
    D --> E[TileLayer + Marker por destino]
    E --> F[Clic en marcador o popup]
    F --> G[router.push /destino/slug]
    A --> H[Grid de enlaces a cada destino]
    H --> G
```

---

## 9. Flujo de Comparar (estado en cliente)

```mermaid
flowchart TB
    A[Usuario en /comparar] --> B[Estado: selected = []]
    B --> C[Clic en botón destino]
    C --> D{Ya está seleccionado?}
    D -->|Sí| E[Quitar de selected]
    D -->|No| F{Menos de 3?}
    F -->|Sí| G[Añadir id a selected]
    F -->|No| H[No hacer nada]
    G --> I[selectedDests = map id → destino]
    E --> I
    I --> J[Render tabla: atributos,\ntips, links a /destino/slug]
```

---

## 10. Flujo de Recorridos (solo lectura)

```mermaid
flowchart LR
    A[recorridos estáticos\nRuta Maya, Colonial, Naturaleza] --> B[Por cada recorrido]
    B --> C[Lista de slugs de destinos]
    C --> D[getDestinationBySlug(slug)]
    D --> E[Link a /destino/slug\n+ nombre + icono]
    E --> F[Usuario clic]
    F --> G[/destino/:slug]
```

---

## 11. Resumen de rutas y tipo de render

| Ruta | Tipo de página | Datos | Cliente/Server |
|------|----------------|-------|-----------------|
| `/` | Estática | `destinations` (top 6) | Server |
| `/explorar` | Cliente | `destinations` + filtros en estado | Client |
| `/categorias/[slug]` | Estática (SSG) | `getDestinationsByCategory` | Server |
| `/destino/[slug]` | Estática (SSG) | `getDestinationBySlug`, `getRelatedDestinations` | Server |
| `/mapa` | Cliente (MapClient dinámico) | `destinations` → markers | Client |
| `/estadisticas` | Cliente (ChartsSection) | `destinations` → Chart.js | Client |
| `/comparar` | Cliente | `destinations` + estado `selected` | Client |
| `/recorridos` | Estática | `getDestinationBySlug` por slug en cada ruta | Server |

---

## 12. Dependencias entre módulos

```mermaid
flowchart TB
    subgraph Entrada
        destinations-dot-json["destinations.json"]
        destination-types["destination.ts"]
    end

    destinations["destinations.ts"] --> destinations-dot-json
    destinations --> destination-types

    destinations --> Home
    destinations --> Explorar
    destinations --> Categorias
    destinations --> Destino
    destinations --> Mapa
    destinations --> Estadisticas
    destinations --> Comparar
    destinations --> Recorridos

    Destino --> Breadcrumbs
    Destino --> DestinationCard
    Categorias --> Breadcrumbs
    Categorias --> DestinationCard
    Explorar --> Breadcrumbs
    Explorar --> DestinationCard
    Mapa --> MapClient
    Estadisticas --> ChartsSection
```

---

*Documento generado para el proyecto México Explorer 2.0. Los diagramas usan sintaxis Mermaid y se pueden visualizar en GitHub, GitLab, VS Code (con extensión Markdown Preview Mermaid) o en cualquier visor que soporte Mermaid.*
