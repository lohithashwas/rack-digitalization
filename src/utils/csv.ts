import Papa from 'papaparse';
import type { InventoryItem } from '../types';

export const parseInventoryCSV = (file: File): Promise<InventoryItem[]> => {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const data = results.data as any[];
                // Normalize keys just in case
                const normalized = data.map(item => ({
                    Loc: item.Loc || item['Loc'],
                    OrderNo: item['Order No'] || item.OrderNo,
                    CaseNo: item['Case No'] || item.CaseNo,
                    PartCode: item['Part Code'] || item.PartCode,
                    PartName: item['Part Name'] || item.PartName,
                    QTY: item.QTY || item['QTY'],
                    Plant: item.Plant || item['Plant']
                })).filter(i => i.Loc); // Filter out empty rows

                resolve(normalized as InventoryItem[]);
            },
            error: (err) => reject(err),
        });
    });
};

export const fetchDefaultCSV = async (): Promise<InventoryItem[]> => {
    // Determine the correct path - usually in public or relative import.
    // For local dev, we might not be able to fetch "l:/..." directly from browser.
    // I will bake the initial data into the app as a fallback or JSON.
    return [];
}
