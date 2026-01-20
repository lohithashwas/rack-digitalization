import type { InventoryItem } from "../types";
import { motion } from "framer-motion";
import clsx from "clsx";

interface BinProps {
    id: string;
    zoneId: string;
    item?: InventoryItem;
    onClick: (item?: InventoryItem, id?: string) => void;
}

export const Bin = ({ id, zoneId, item, onClick }: BinProps) => {
    const isOccupied = !!item;

    return (
        <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onClick(item, `${zoneId}${id}`)}
            className={clsx(
                "w-full h-full border border-slate-300 rounded-sm cursor-pointer flex items-center justify-center text-[9px] font-bold select-none",
                isOccupied
                    ? "bg-red-500 hover:bg-red-600 border-red-600 text-white"
                    : "bg-green-400 hover:bg-green-500 border-green-500 text-slate-800/50"
            )}
            title={isOccupied ? `${item.PartCode} - ${item.PartName}` : "Empty"}
        >
            {isOccupied ? id : ""}
        </motion.div>
    );
};
