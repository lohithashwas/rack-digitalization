import type { ZoneConfig, InventoryItem } from "../types";
import { Bin } from "./Bin";
import { getZoneIdFromLoc, getBinIndex } from "../config";
import clsx from "clsx";

interface ZoneProps {
    config: ZoneConfig;
    inventory: InventoryItem[];
    onBinClick: (item?: InventoryItem, binId?: string) => void;
    totalWidth?: number;
    totalHeight?: number;
}

// Blueprint color mapping
const getBlueprintColors = (color?: string, type?: string) => {
    switch (color) {
        case 'blue':
            return {
                bg: 'bg-blue-200 border-blue-400',
                header: 'bg-blue-400 text-white'
            };
        case 'green':
            return {
                bg: 'bg-green-200 border-green-400',
                header: 'bg-green-400 text-white'
            };
        case 'purple':
            return {
                bg: 'bg-purple-200 border-purple-400',
                header: 'bg-purple-400 text-white'
            };
        case 'yellow':
            return {
                bg: 'bg-yellow-100 border-yellow-400',
                header: 'bg-yellow-300 text-yellow-900'
            };
        case 'red':
            return {
                bg: 'bg-red-200 border-red-400',
                header: 'bg-red-400 text-white'
            };
        default:
            // Fallback to type-based colors
            if (type === 'office') return { bg: 'bg-slate-300 border-slate-400', header: 'bg-slate-400 text-white' };
            if (type === 'canopy') return { bg: 'bg-yellow-100 border-yellow-400', header: 'bg-yellow-200 text-yellow-900' };
            return { bg: 'bg-white border-slate-400', header: 'bg-slate-100 text-slate-700' };
    }
};

export const Zone = ({ config, inventory, onBinClick, totalWidth = 42, totalHeight = 92 }: ZoneProps) => {
    const isRack = config.type === 'rack';
    const isBlock = config.type === 'block';
    const colors = getBlueprintColors(config.color, config.type);

    const zoneInventory = inventory.filter((item) => {
        const itemZone = getZoneIdFromLoc(item.Loc);
        return itemZone === config.id;
    });

    const binMap = new Map<number, InventoryItem>();
    zoneInventory.forEach((item) => {
        const idx = getBinIndex(item.Loc);
        if (idx > 0) binMap.set(idx, item);
    });

    const totalBins = config.cols * config.rows;

    return (
        <div
            className={clsx(
                "absolute rounded border-2 overflow-hidden flex flex-col shadow-md",
                colors.bg
            )}
            style={{
                left: `${(config.x / totalWidth) * 100}%`,
                top: `${(config.y / totalHeight) * 100}%`,
                width: `${(config.width / totalWidth) * 100}%`,
                height: `${(config.height / totalHeight) * 100}%`,
            }}
        >
            {/* Zone Label with Blueprint Colors */}
            <div className={clsx(
                "text-[10px] text-center font-bold py-1 px-1 border-b whitespace-pre-line leading-tight",
                colors.header
            )}>
                {config.label}
            </div>

            {/* Grid Content */}
            <div className="flex-1 p-0.5">
                {(isRack || isBlock) ? (
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${config.cols}, 1fr)`,
                        gridTemplateRows: `repeat(${config.rows}, 1fr)`,
                        gap: "2px",
                        width: "100%",
                        height: "100%",
                    }}>
                        {Array.from({ length: totalBins }).map((_, i) => {
                            const binNum = i + 1;
                            const binId = binNum.toString().padStart(2, "0");
                            const item = binMap.get(binNum);

                            return (
                                <Bin
                                    key={binNum}
                                    id={binId}
                                    zoneId={config.id}
                                    item={item}
                                    onClick={onBinClick}
                                />
                            );
                        })}
                    </div>
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <span className="text-xs opacity-60 font-semibold text-center px-2">
                            {config.type === 'office' && config.label}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};
