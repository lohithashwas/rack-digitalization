export interface InventoryItem {
    Loc: string;
    OrderNo: string;
    CaseNo: string;
    PartCode: string;
    PartName: string;
    QTY: string;
    Plant: string;
}

export interface ZoneConfig {
    id: string;
    label: string;
    x: number; // in meters (relative to canvas 0,0)
    y: number; // in meters
    width: number; // in meters
    height: number; // in meters
    cols: number;
    rows: number;
    type: 'rack' | 'block' | 'office' | 'canopy';
    color?: 'blue' | 'green' | 'purple' | 'yellow' | 'red'; // Blueprint colors
}
