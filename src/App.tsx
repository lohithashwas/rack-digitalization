import { useState, useCallback } from "react";
import { WarehouseMap } from "./components/WarehouseMap";
import { Sidebar } from "./components/Sidebar";
import type { InventoryItem } from "./types";
import { parseInventoryCSV } from "./utils/csv";
import { Upload, Search, LayoutDashboard } from "lucide-react";

function App() {
  // Start with EMPTY warehouse - all bins will be green
  // Only after uploading CSV will bins turn red
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | undefined>(undefined);
  const [selectedBinId, setSelectedBinId] = useState<string | undefined>(undefined);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleBinClick = useCallback((item?: InventoryItem, binId?: string) => {
    setSelectedItem(item);
    setSelectedBinId(binId);
    setIsSidebarOpen(true);
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const data = await parseInventoryCSV(file);
        setInventory(data);
        setSelectedItem(undefined);
        setSelectedBinId(undefined);
        setIsSidebarOpen(false);
      } catch (error) {
        console.error("Failed to parse CSV", error);
        alert("Error parsing CSV file. Please check the format.");
      }
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden text-slate-900 font-sans">
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
              KD#2 Warehouse
            </h1>
            <div className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">
              Rack Stacking Digitalization
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="Search part or location..."
              value={searchTerm}
              onChange={handleSearch}
              className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all outline-none"
            />
          </div>

          <label className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg cursor-pointer transition-all active:scale-95 shadow-lg shadow-slate-900/20">
            <Upload size={16} />
            <span>Upload Inventory</span>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </header>

      <main className="flex-1 relative overflow-auto p-4 flex justify-center items-start bg-slate-100">
        <div className="w-full max-w-[1400px] aspect-[1.8/1] relative mx-auto bg-white rounded-2xl shadow-xl border border-slate-200/60 p-8">
          <WarehouseMap
            inventory={inventory}
            onBinClick={handleBinClick}
          />

          {/* Legend - Top Right Corner (no overlap) */}
          <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-slate-200 text-xs flex flex-col gap-2 z-10">
            <div className="font-bold text-slate-700 mb-1">Zone Status</div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-sm border border-red-600"></span>
              <span className="text-slate-600">Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-400 rounded-sm border border-green-500"></span>
              <span className="text-slate-600">Free Space</span>
            </div>
          </div>
        </div>
      </main>

      <Sidebar
        isOpen={isSidebarOpen}
        selectedItem={selectedItem}
        selectedBinId={selectedBinId}
        onClose={() => setIsSidebarOpen(false)}
      />
    </div>
  );
}

export default App;
