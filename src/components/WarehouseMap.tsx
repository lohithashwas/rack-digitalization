import type { InventoryItem } from "../types";
import { WAREHOUSE_ZONES } from "../config";
import { Zone } from "./Zone";

interface WarehouseMapProps {
    inventory: InventoryItem[];
    onBinClick: (item?: InventoryItem, binId?: string) => void;
}

export const WarehouseMap = ({ inventory, onBinClick }: WarehouseMapProps) => {
    // Blueprint dimensions
    const TOTAL_WIDTH = 42;
    const TOTAL_HEIGHT = 92;

    return (
        <div className="w-full h-full relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl overflow-hidden border-4 border-slate-400 shadow-2xl">
            {/* Blueprint Grid Background */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                backgroundSize: '20px 20px'
            }} />

            <div className="absolute inset-6">
                {/* Warehouse Zones */}
                {WAREHOUSE_ZONES.map((zone) => (
                    <Zone
                        key={zone.id}
                        config={zone}
                        inventory={inventory}
                        onBinClick={onBinClick}
                        totalWidth={TOTAL_WIDTH}
                        totalHeight={TOTAL_HEIGHT}
                    />
                ))}

                {/* Blueprint Dimension Labels */}
                {/* Top: 40 mtr */}
                <div className="absolute -top-2 left-1/4 right-1/4 text-center">
                    <div className="inline-block bg-white px-3 py-0.5 rounded text-red-600 font-bold text-sm border-2 border-red-500 shadow">
                        40 mtr
                    </div>
                </div>

                {/* Right: KD#2 Warehouse Layout | Dimension 1 (vertical) */}
                <div className="absolute -right-8 top-1/2 -translate-y-1/2" style={{ writingMode: 'vertical-rl' }}>
                    <div className="bg-white px-2 py-1 font-bold text-xs border-2 border-slate-400 shadow">
                        KD#2 Warehouse Layout | Dimension 1
                    </div>
                </div>

                {/* Bottom: 90 mtr */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                    <div className="inline-block bg-white px-3 py-0.5 rounded text-red-600 font-bold text-sm border-2 border-red-500 shadow">
                        90 mtr
                    </div>
                </div>
            </div>
        </div>
    );
};
