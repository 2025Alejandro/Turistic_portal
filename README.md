# 🇲🇽 México Explorer 2.0

Portal turístico interactivo con los **20 mejores destinos de México**. Desarrollado con **Next.js**, animaciones (**Framer Motion**), mapas (**Leaflet**), gráficos (**Chart.js**) y contenedor **Docker**.

## Características

- **Inicio**: Hero, accesos rápidos y destinos destacados
- **Explorar**: Grid con filtros por categoría y presupuesto
- **Categorías**: Playas, Ciudades, Arqueología, Naturaleza, Pueblos Mágicos
- **Ficha por destino**: Descripción, dato curioso, reseñas, tips, datos clave
- **Mapa**: Mapa interactivo de México con marcadores por destino
- **Estadísticas**: Gráficos de popularidad y presupuesto vs. tiempo
- **Comparar**: Tabla comparativa de hasta 3 destinos
- **Recorridos**: Rutas temáticas (Ruta Maya, Ruta Colonial, Naturaleza)
- **Diseño**: Paleta México Mágico (terracota, talavera, dorado), animaciones y navegación intuitiva

## Requisitos

- Node.js 20+
- npm (o pnpm/yarn)

## Instalación y ejecución

```bash
cd mexico-explorer
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm start
```

## Docker

Construir y ejecutar con Docker:

```bash
docker compose up --build
```

La aplicación quedará disponible en [http://localhost:3000](http://localhost:3000).

Para solo construir la imagen:

```bash
docker build -t mexico-explorer .
docker run -p 3000:3000 mexico-explorer
```

## Estructura del proyecto

```
mexico-explorer/
├── app/                    # Rutas Next.js (App Router)
│   ├── page.tsx            # Inicio
│   ├── explorar/            # Grid con filtros
│   ├── categorias/[slug]/   # Por categoría
│   ├── destino/[slug]/     # Ficha de destino
│   ├── mapa/                # Mapa interactivo
│   ├── estadisticas/        # Gráficos
│   ├── comparar/            # Comparador
│   └── recorridos/          # Rutas temáticas
├── components/              # Componentes reutilizables
├── lib/                     # Datos y utilidades
│   ├── data/destinations.json
│   ├── destinations.ts
│   └── types/destination.ts
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## Tecnologías

- **Next.js 15** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** (animaciones)
- **Chart.js** + **react-chartjs-2** (gráficos)
- **Leaflet** + **react-leaflet** (mapa)
- **Lucide React** (iconos)

## Licencia

Proyecto educativo. Datos de destinos con fines ilustrativos.
