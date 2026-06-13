# Spybee Incidents

Prueba técnica desarrollada para Spybee.

## Descripción

Aplicación web para la gestión de incidencias en proyectos de construcción. Permite crear incidencias, visualizarlas en un mapa interactivo y consultar métricas y estadísticas a través de un dashboard.

## Funcionalidades

* Creación de incidencias mediante formulario.
* Visualización de incidencias en mapa interactivo con Mapbox GL.
* Dashboard con indicadores principales.
* Gráficas dinámicas por estado y prioridad.
* Gestión de estado global utilizando Zustand.
* Diseño responsive para diferentes tamaños de pantalla.

## Tecnologías utilizadas

* Next.js
* React
* TypeScript
* Zustand
* Mapbox GL
* SCSS
* Recharts

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/FernandaAngell/spybee-incidents.git
```

Instalar dependencias:

```bash
npm install
```

Crear un archivo `.env.local` con la siguiente variable:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=TU_TOKEN_DE_MAPBOX
```

Iniciar el proyecto:

```bash
npm run dev
```

## Estructura principal

```txt
src/
├── app/
├── components/
├── store/
├── styles/
└── data/
```

## Características implementadas

* Vista de mapa interactiva.
* Flujo completo de creación de incidencias.
* Visualización de incidencias sobre el mapa.
* Dashboard de métricas.
* Gestión de prioridades (Alta, Media y Baja).
* Gráficas de estado y prioridad.
* Navegación entre mapa y dashboard.

## Autor

María Fernanda Tolosa

