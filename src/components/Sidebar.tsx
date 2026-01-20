import type { InventoryItem } from "../types";
import { X, Package, MapPin, Layers, Factory } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
    isOpen: boolean;
    selectedItem?: InventoryItem;
    selectedBinId?: string;
    onClose: () => void;
}

export const Sidebar = ({ isOpen, selectedItem, selectedBinId, onClose }: SidebarProps) => {
    return (
        <AnimatePresence>
            {(isOpen || selectedBinId) && (
                <motion.div
                    initial={{ x: "100%", opacity: 0.5 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: "100%", opacity: 0 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed right-0 top-0 h-full w-80 md:w-96 bg-white shadow-2xl z-50 border-l border-slate-200 flex flex-col"
                >
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-blue-500" />
                            Bin Details
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 text-slate-500" />
                        </button>
                    </div>

                    <div className="p-6 flex-1 overflow-y-auto">
                        {selectedItem ? (
                            <div className="space-y-6">
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                    <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Status</span>
                                    <div className="text-lg font-semibold text-green-800 flex items-center gap-2 mt-1">
                                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                                        Occupied
                                    </div>
                                    <div className="text-slate-600 font-mono mt-1 text-sm">{selectedItem.Loc}</div>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                                        <Package className="w-4 h-4" />
                                        <span className="text-xs font-bold uppercase tracking-wider">Part Info</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 leading-tight">{selectedItem.PartName}</h3>
                                    <p className="text-slate-500 font-mono mt-1 text-sm">{selectedItem.PartCode}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-50 p-3 rounded-md border border-slate-100">
                                        <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                                            <Layers className="w-3.5 h-3.5" />
                                            <span className="text-[10px] font-semibold uppercase">Quantity</span>
                                        </div>
                                        <div className="text-2xl font-bold text-slate-800">{selectedItem.QTY}</div>
                                    </div>

                                    <div className="bg-slate-50 p-3 rounded-md border border-slate-100">
                                        <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                                            <Factory className="w-3.5 h-3.5" />
                                            <span className="text-[10px] font-semibold uppercase">Plant</span>
                                        </div>
                                        <div className="text-lg font-medium text-slate-800">{selectedItem.Plant}</div>
                                    </div>
                                </div>

                                <div className="space-y-3 pt-4 border-t border-slate-100">
                                    <div className="flex justify-between items-center py-2 border-b border-slate-50">
                                        <span className="text-slate-500 text-sm">Order No</span>
                                        <span className="font-mono text-slate-700 font-medium">{selectedItem.OrderNo}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-slate-50">
                                        <span className="text-slate-500 text-sm">Case No</span>
                                        <span className="font-mono text-slate-700 font-medium">{selectedItem.CaseNo}</span>
                                    </div>
                                </div>

                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                    <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Status</span>
                                    <div className="text-lg font-semibold text-green-800 flex items-center gap-2 mt-1">
                                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                                        Available
                                    </div>
                                    <div className="text-slate-600 font-mono mt-1 text-sm">{selectedBinId ? getBinDisplayName(selectedBinId) : 'Unknown'}</div>
                                </div>

                                <div className="bg-slate-50 rounded-lg p-8 text-center border-2 border-dashed border-slate-200">
                                    <p className="text-slate-400 text-sm">This storage location is currently empty.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

function getBinDisplayName(id: string) {
    // "2A01" -> "Zone 2A - Bin 01"
    const match = id.match(/^(2[A-Z]|VR|CY\d+)(\d+)$/);
    if (match) {
        return `Zone ${match[1]} - Bin ${match[2]}`;
    }
    return id;
}
