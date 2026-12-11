# 📊 CreditDashboards

Dashboard interactivo para el análisis de cartera crediticia. Procesa archivos Excel/CSV y genera visualizaciones, KPIs y análisis segmentados por riesgo, mora, demografía y geografía.

---

## 📋 Tabla de Contenidos

- [Propósito del Proyecto](#-propósito-del-proyecto)
- [Características Principales](#-características-principales)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Instalación y Ejecución](#-instalación-y-ejecución)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Uso](#-uso)
- [Formato del Archivo de Datos](#-formato-del-archivo-de-datos)
- [Configuración y Variables de Entorno](#-configuración-y-variables-de-entorno)
- [Scripts Disponibles](#-scripts-disponibles)
- [Contribuciones](#-contribuciones)
- [Contacto](#-contacto)

---

## 🎯 Propósito del Proyecto

**CreditDashboards** es una aplicación web de análisis financiero diseñada para transformar archivos de datos de cartera crediticia (Excel/CSV) en un dashboard interactivo y visual. Permite a analistas de riesgo, gerentes financieros y equipos de crédito obtener insights accionables sobre:

- Composición y distribución de la cartera
- Índices de mora y deterioro
- Segmentación demográfica de clientes
- Concentración geográfica y por empleador
- Calificación de riesgo por categoría (A-E)

La aplicación funciona completamente en el navegador (client-side), sin necesidad de backend, lo que garantiza privacidad de los datos y facilidad de despliegue.

---

## ✨ Características Principales

- 📈 **KPIs en tiempo real**: cartera total, saldo de capital, índice de mora, clientes en mora, días promedio de mora y cartera en alto riesgo.
- 🎨 **Visualizaciones interactivas** con Recharts: gráficos de barras, pastel, histogramas y composiciones mixtas.
- 🔍 **Filtros dinámicos**: por rango de edad, género, monto, mora, empresa, ciudad y nivel de riesgo.
- ⭐ **Filtros rápidos predefinidos**: "Cartera Normal", "Cartera en Riesgo", "Cartera Crítica".
- 💾 **Filtros guardados**: permite almacenar combinaciones de filtros para reutilizarlas.
- 📤 **Exportación a Excel** de los datos filtrados (con sanitización contra inyección de fórmulas).
- 🧭 **Navegación por pestañas** sincronizada con el hash de la URL (`#resumen`, `#mora`, `#demografia`, `#geografia`, `#datos`).
- 📱 **Diseño responsivo** con Tailwind CSS y animaciones suaves.
- ♿ **Accesibilidad**: roles ARIA, `aria-live`, focus ring y navegación por teclado.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología                                    | Versión  | Uso                        |
| --------------------------------------------- | -------- | -------------------------- |
| [React](https://reactjs.org/)                 | ^18.3.1  | Framework UI               |
| [TypeScript](https://www.typescriptlang.org/) | ^5.5.3   | Tipado estático            |
| [Vite](https://vitejs.dev/)                   | ^5.4.2   | Bundler y dev server       |
| [Recharts](https://recharts.org/)             | ^2.12.2  | Gráficas                   |
| [Tailwind CSS](https://tailwindcss.com/)      | ^3.4.1   | Estilos                    |
| [xlsx](https://sheetjs.com/)                  | 0.20.3   | Lectura/escritura de Excel |
| [lucide-react](https://lucide.dev/)           | ^0.344.0 | Iconografía                |
| [date-fns](https://date-fns.org/)             | ^3.3.1   | Utilidades de fechas       |
| ESLint + TypeScript ESLint                    | ^9.9.1   | Linting                    |

---

## ⚙️ Instalación y Ejecución

### Requisitos previos

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (o yarn/pnpm)

### Pasos

1. **Clona el repositorio:**

   ```bash
   git clone https://github.com/tuusuario/CreditDashboards.git
   cd CreditDashboards
   ```

2. **Instala las dependencias:**

   ```bash
   npm install
   # o
   yarn install
   ```

   > ⚠️ **Nota**: El paquete `xlsx` está instalado desde un tarball local (`file:vendor/xlsx-0.20.3.tgz`). Asegúrate de que el directorio `vendor/` contenga dicho archivo antes de ejecutar `npm install`.

3. **Inicia el servidor de desarrollo:**

   ```bash
   npm run dev
   # o
   yarn dev
   ```

   La aplicación estará disponible en **http://localhost:5173**.

4. **Compila para producción:**

   ```bash
   npm run build
   ```

   Los archivos generados se encontrarán en el directorio `dist/`.

5. **Previsualiza la build de producción:**

   ```bash
   npm run preview
   ```

---

## 📂 Estructura del Proyecto

```
creditdashboards/
├── .bolt/
│   └── config.json                # Configuración de plantilla Bolt
├── .gitignore
├── eslint.config.js               # Configuración de ESLint
├── index.html                     # HTML raíz
├── package.json
├── postcss.config.js              # Configuración de PostCSS (Tailwind)
├── tailwind.config.js
├── tsconfig.json                  # Configuración TypeScript raíz
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── main.tsx                   # Punto de entrada React
    ├── App.tsx                    # Componente raíz y orquestación de estado
    ├── index.css                  # Estilos globales + Tailwind
    ├── vite-env.d.ts
    ├── components/
    │   ├── DashboardSummary.tsx   # Resumen general (KPIs + gráficas)
    │   ├── DelinquencyAnalysis.tsx# Análisis de mora
    │   ├── DemographicAnalysis.tsx# Análisis por edad/género/monto
    │   ├── GeographicAnalysis.tsx # Análisis por ciudad/empresa
    │   ├── FilterPanel.tsx        # Panel de filtros
    │   ├── ProcessingPage.tsx     # Pantalla de carga
    │   ├── UploadPage.tsx         # Pantalla de carga de archivos
    │   └── ui/
    │       ├── Breadcrumb.tsx
    │       ├── ChartCard.tsx
    │       ├── DataTable.tsx
    │       ├── FilterSelect.tsx
    │       ├── KpiCard.tsx
    │       ├── ScrollToTop.tsx
    │       └── TabView.tsx
    ├── types/
    │   └── index.ts               # Tipos y modelos (PortfolioItem, KpiMetrics, etc.)
    └── utils/
        ├── calculations.ts        # Cálculos y agregaciones
        └── filters.ts             # Aplicación y generación de filtros
```

---

## 📝 Uso

### Flujo típico de trabajo

1. **Subir archivo**: en la pantalla inicial, arrastra o selecciona un archivo `.xlsx`, `.xls` o `.csv` (máx. 10 MB).
2. **Procesamiento**: la app valida y transforma los datos automáticamente.
3. **Dashboard**: explora las pestañas:
   - **Resumen General**: KPIs y distribuciones por riesgo y mora.
   - **Análisis de Mora**: histogramas, matriz de calificación y mora por monto.
   - **Análisis Demográfico**: edad, género y monto.
   - **Análisis Geográfico**: ciudades y empresas.
   - **Datos Detallados**: tabla paginada de los créditos filtrados.
4. **Filtrar**: usa el panel de filtros o los atajos rápidos.
5. **Exportar**: haz clic en **Exportar** para descargar los datos filtrados como `cartera_creditos.xlsx`.
6. **Cargar otro archivo**: usa el botón en el header para reiniciar el flujo.

### Ejemplo de uso programático de utilidades

```ts
import { calculateKpiMetrics, getRiskDistribution } from './src/utils/calculations';
import { PortfolioItem } from './src/types';

const data: PortfolioItem[] = [/* ... */];

// Calcular KPIs
const metrics = calculateKpiMetrics(data);
console.log(metrics.delinquencyRate); // % de mora

// Distribución por riesgo
const riskDist = getRiskDistribution(data);
// [{ name: 'A', value: 12000000 }, { name: 'B', value: 5000000 }, ...]
```

---

## 📄 Formato del Archivo de Datos

El archivo debe contener una hoja (la primera será procesada) con las siguientes columnas:

| Columna           | Tipo                 | Descripción                        |
| ----------------- | -------------------- | ---------------------------------- |
| `cedmil`          | string               | Cédula del cliente                 |
| `nomcli`          | string               | Nombre del cliente                 |
| `fechanacimiento` | string               | Fecha de nacimiento (`YYYY-MM-DD`) |
| `sexo`            | `M` / `F`            | Género                             |
| `edad`            | number               | Edad en años                       |
| `ciucli`          | string               | Ciudad                             |
| `nomemp`          | string               | Nombre de la empresa               |
| `numlib`          | string               | Número de crédito                  |
| `valcuo`          | number               | Valor de la cuota                  |
| `valtot`          | number               | Valor total del crédito            |
| `fecini`          | string               | Fecha de inicio (`YYYY-MM-DD`)     |
| `fecfin`          | string               | Fecha de fin (`YYYY-MM-DD`)        |
| `salcapital`      | number               | Saldo de capital                   |
| `ncuotas`         | number               | Número de cuotas                   |
| `npagos`          | number               | Número de pagos realizados         |
| `ndias`           | number               | Días de mora                       |
| `calidad`         | string               | Calidad del crédito                |
| `calif`           | `A` /`B`/`C`/`D`/`E` | Calificación de riesgo             |
| `vencido`         | number               | Monto vencido                      |

> 💡 En la pantalla de carga puedes **descargar una plantilla de ejemplo** con el formato correcto.

### Categorías de riesgo

| Calificación | Descripción    | Días de mora | Provisión |
| ------------ | -------------- | ------------ | --------- |
| A            | Normal         | 0            | 0 %       |
| B            | Aceptable      | ≤ 30         | 1 %       |
| C            | Apreciable     | 31–60        | 20 %      |
| D            | Significativo  | 61–90        | 50 %      |
| E            | Incobrabilidad | > 90         | 100 %     |

---

## 🔧 Configuración y Variables de Entorno

Esta aplicación **no requiere variables de entorno** para su funcionamiento básico, ya que opera completamente en el cliente.

### Archivos de configuración relevantes

- **`vite.config.ts`**: configuración del bundler (alias, plugins, servidor).
- **`tailwind.config.js`**: personalización de temas, colores y contenido escaneado.
- **`postcss.config.js`**: plugins de PostCSS (`tailwindcss`, `autoprefixer`).
- **`eslint.config.js`**: reglas de linting para TypeScript, React Hooks y React Refresh.
- **`tsconfig.*.json`**: configuración de TypeScript (raíz, app y node).

### `.gitignore` incluye

- `node_modules`, `dist`, `dist-ssr`
- `.env` (por si se añaden variables en el futuro)
- Archivos de editor y logs

### Despliegue estático

Al ser una SPA 100 % client-side, puede desplegarse en cualquier hosting estático:

- **Netlify** / **Vercel**: detectan Vite automáticamente (`npm run build` → `dist/`).
- **GitHub Pages**: ajusta `base` en `vite.config.ts` si se sirve desde un subdirectorio.
- **Nginx/Apache**: sirve el contenido de `dist/` con fallback a `index.html`.

---

## 📜 Scripts Disponibles

| Script    | Comando        | Descripción                             |
| --------- | -------------- | --------------------------------------- |
| `dev`     | `vite`         | Inicia servidor de desarrollo con HMR   |
| `build`   | `vite build`   | Compila la app para producción          |
| `preview` | `vite preview` | Sirve la build de producción localmente |
| `lint`    | `eslint .`     | Ejecuta ESLint sobre todo el proyecto   |

---

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si encuentras bugs o tienes ideas de mejora:

1. Haz un fork del repositorio.
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`.
3. Realiza tus cambios y ejecuta `npm run lint`.
4. Abre un Pull Request describiendo los cambios.

---

## 📧 Contacto

¿Dudas o sugerencias? Escríbeme a **[agarciagaray@pm.me](mailto:agarciagaray@pm.me)**

---

<p align="center">
  <b>Hecho con ❤️ para la gestión inteligente de cartera</b>
</p>