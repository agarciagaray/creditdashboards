import {
  AlertTriangle,
  BarChart2,
  Database,
  Download,
  Home,
  Map,
  Upload,
  Users,
} from "lucide-react";
import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import * as XLSX from "xlsx";
import FilterPanel from "./components/FilterPanel";
import Breadcrumb from "./components/ui/Breadcrumb";
import ScrollToTop from "./components/ui/ScrollToTop";
import TabView from "./components/ui/TabView";
import UploadPage from "./components/UploadPage";

const DashboardSummary = lazy(() => import("./components/DashboardSummary"));
const DelinquencyAnalysis = lazy(
  () => import("./components/DelinquencyAnalysis")
);
const DemographicAnalysis = lazy(
  () => import("./components/DemographicAnalysis")
);
const GeographicAnalysis = lazy(() => import("./components/GeographicAnalysis"));
const ProcessingPage = lazy(() => import("./components/ProcessingPage"));
const DataTable = lazy(() => import("./components/ui/DataTable"));
import { FilterOptions, PortfolioItem, SelectedFilters } from "./types";
import { calculateKpiMetrics } from "./utils/calculations";
import { applyFilters, generateFilterOptions } from "./utils/filters";

type AppState = "upload" | "processing" | "dashboard";

function App() {
  // App state
  const [appState, setAppState] = useState<AppState>("upload");

  // State for filters
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    ageRange: null,
    gender: null,
    amountRange: null,
    delinquencyRange: null,
    employer: null,
    city: null,
    riskLevel: null,
  });

  // State for filter options
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    ageRanges: [],
    gender: [],
    amountRanges: [],
    delinquencyRanges: [],
    employers: [],
    cities: [],
    riskLevels: [],
  });

  // State for filtered data
  const [filteredData, setFilteredData] = useState<PortfolioItem[]>([]);
  const [displayData, setDisplayData] = useState<PortfolioItem[]>([]);

  // State for metrics
  const [metrics, setMetrics] = useState(calculateKpiMetrics([]));

  // Estado para la pestaña activa
  const [activeTab, setActiveTab] = useState(0);

  // Hashes para las pestañas
  const tabHashes = [
    "#resumen",
    "#mora",
    "#demografia",
    "#geografia",
    "#datos",
  ];

  // Sincronizar hash con pestaña activa
  useEffect(() => {
    // Al cargar, leer el hash
    const hash = window.location.hash;
    const idx = tabHashes.indexOf(hash);
    if (idx !== -1 && idx !== activeTab) {
      setActiveTab(idx);
    }
    // Escuchar cambios en el hash
    const onHashChange = () => {
      const newHash = window.location.hash;
      const newIdx = tabHashes.indexOf(newHash);
      if (newIdx !== -1 && newIdx !== activeTab) {
        setActiveTab(newIdx);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
    // eslint-disable-next-line
  }, []);

  // Al cambiar de pestaña, actualizar el hash
  const handleTabChange = (index: number) => {
    window.location.hash = tabHashes[index];
    setActiveTab(index);
  };

  // Generate filter options when data changes
  useEffect(() => {
    if (filteredData.length > 0) {
      const options = generateFilterOptions(filteredData);
      setFilterOptions(options);
    }
  }, [filteredData]);

  // Apply filters when selectedFilters change
  useEffect(() => {
    if (filteredData.length > 0) {
      const filtered = applyFilters(filteredData, selectedFilters);
      setDisplayData(filtered);
      setMetrics(calculateKpiMetrics(filtered));
    }
  }, [selectedFilters, filteredData]);

  const sanitizeCellValue = (value: string): string =>
    /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;

  // Handler for file upload
  const handleFileUpload = async (file: File) => {
    setAppState("processing");

    try {
      const data = await readExcelFile(file);

      if (data.length === 0) {
        throw new Error("El archivo no contiene datos válidos");
      }

      setFilteredData(data);
      setDisplayData(data);
      setAppState("dashboard");
    } catch (error) {
      console.error("Error al procesar el archivo:", error);
      alert(
        `Error al procesar el archivo: ${
          error instanceof Error ? error.message : "Error desconocido"
        }`
      );
      setAppState("upload");
    }
  };

  // Function to read Excel file
  const readExcelFile = async (file: File): Promise<PortfolioItem[]> => {
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });

      if (workbook.SheetNames.length === 0) {
        throw new Error("El archivo no contiene hojas");
      }

      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet);

      if (jsonData.length === 0) {
        throw new Error("La hoja no contiene datos");
      }

      // Transform the data to match PortfolioItem type
      const transformedData = jsonData.map((item) => ({
        // Client properties
        cedmil: String(item.cedmil || ""),
        nomcli: String(item.nomcli || ""),
        fechanacimiento: String(item.fechanacimiento || ""),
        sexo: String(item.sexo || ""),
        edad: Number(item.edad || 0),
        ciucli: String(item.ciucli || ""),
        codemp: String(item.nomemp || ""),

        // Credit properties
        numlib: String(item.numlib || ""),
        valcuo: Number(item.valcuo || 0),
        valtot: Number(item.valtot || 0),
        fecini: String(item.fecini || ""),
        fecfin: String(item.fecfin || ""),
        saldocapital: Number(item.salcapital || 0),
        ncuotas: Number(item.ncuotas || 0),
        npagos: Number(item.npagos || 0),
        diasmora: Number(item.ndias || 0),
        calidad: String(item.calidad || ""),
        calif: String(item.calif || "A")
          .trim()
          .toUpperCase(),
        vencido: Number(item.vencido || 0),
      }));

      return transformedData;
    } catch (error) {
      console.error("Error en el procesamiento:", error);
      throw error;
    }
  };

  // Handler for filter changes
  const handleFilterChange = (
    filterName: keyof SelectedFilters,
    value: string
  ) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [filterName]: value === "Todos" ? null : value,
    }));
  };

  // Handler for clearing all filters
  const handleClearFilters = () => {
    setSelectedFilters({
      ageRange: null,
      gender: null,
      amountRange: null,
      delinquencyRange: null,
      employer: null,
      city: null,
      riskLevel: null,
    });
  };

  // Función para exportar datos
  const handleExportData = useCallback(() => {
    const dataToExport = displayData.map((item) => ({
      Cédula: sanitizeCellValue(item.cedmil),
      Nombre: sanitizeCellValue(item.nomcli),
      "Fecha Nacimiento": sanitizeCellValue(item.fechanacimiento),
      Género: sanitizeCellValue(item.sexo),
      Edad: item.edad,
      Ciudad: sanitizeCellValue(item.ciucli),
      Empresa: sanitizeCellValue(item.codemp),
      "Número Crédito": sanitizeCellValue(item.numlib),
      "Valor Cuota": item.valcuo,
      "Valor Total": item.valtot,
      "Fecha Inicio": sanitizeCellValue(item.fecini),
      "Fecha Fin": sanitizeCellValue(item.fecfin),
      "Saldo Capital": item.saldocapital,
      "Número Cuotas": item.ncuotas,
      "Pagos Realizados": item.npagos,
      "Días Mora": item.diasmora,
      Calidad: sanitizeCellValue(item.calidad),
      Calificación: sanitizeCellValue(item.calif),
      Vencido: item.vencido,
    }));

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Datos");
    XLSX.writeFile(wb, "cartera_creditos.xlsx");
  }, [displayData]);

  // Create tabs for the dashboard
  const tabs = [
    {
      label: "Resumen General",
      icon: <Home size={18} />,
      content: (
        <DashboardSummary
          data={displayData}
          metrics={metrics}
        />
      ),
    },
    {
      label: "Análisis de Mora",
      icon: <AlertTriangle size={18} />,
      content: <DelinquencyAnalysis data={displayData} />,
    },
    {
      label: "Análisis Demográfico",
      icon: <Users size={18} />,
      content: <DemographicAnalysis data={displayData} />,
    },
    {
      label: "Análisis Geográfico",
      icon: <Map size={18} />,
      content: <GeographicAnalysis data={displayData} />,
    },
    {
      label: "Datos Detallados",
      icon: <Database size={18} />,
      content: (
        <DataTable
          data={displayData}
          title="Créditos Filtrados"
        />
      ),
    },
  ];

  // Breadcrumb dinámico
  const breadcrumbItems = [
    {
      label: "Dashboard",
      href: "#resumen",
      onClick: () => handleTabChange(0),
    },
    {
      label: tabs[activeTab]?.label || "Resumen General",
    },
  ];

  const loadingFallback = (
    <div className="flex items-center justify-center py-12 text-sm text-gray-500">
      Cargando vista...
    </div>
  );

  if (appState === "upload") {
    return <UploadPage onFileUpload={handleFileUpload} />;
  }

  if (appState === "processing") {
    return (
      <Suspense fallback={loadingFallback}>
        <ProcessingPage />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header
        className="bg-white shadow-md"
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <BarChart2
                className="h-8 w-8 text-primary-600 mr-3"
                aria-hidden="true"
              />
              <h1 className="text-2xl font-bold text-gray-900">
                Dashboard de Cartera de Créditos
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div
                className="text-sm text-gray-500"
                role="status"
                aria-live="polite"
              >
                {displayData.length} créditos cargados
              </div>
              <button
                onClick={handleExportData}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"
                aria-label="Exportar datos"
              >
                <Download
                  className="h-4 w-4 mr-2"
                  aria-hidden="true"
                />
                Exportar
              </button>
              <button
                onClick={() => setAppState("upload")}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"
                aria-label="Cargar nuevo archivo"
              >
                <Upload
                  className="h-4 w-4 mr-2"
                  aria-hidden="true"
                />
                Cargar otro archivo
              </button>
            </div>
          </div>
        </div>
      </header>

      <main
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
        role="main"
      >
        <div className="mb-6">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        <div className="mb-6">
          <FilterPanel
            filterOptions={filterOptions}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <Suspense fallback={loadingFallback}>
            <TabView
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={handleTabChange}
            />
          </Suspense>
        </div>
      </main>

      <footer
        className="bg-white shadow-inner mt-8 py-4"
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Dashboard de Cartera de Créditos |
            Desarrollado para análisis financiero
          </p>
        </div>
      </footer>

      <ScrollToTop />
    </div>
  );
}

export default App;
