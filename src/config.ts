import type { ZoneConfig } from './types';

/**
 * EXACT BLUEPRINT MATCH - KD#2 Warehouse Layout
 * Dimensions and positions matching the architectural blueprint precisely
 * Total: 40m width x 90m height
 */

export const WAREHOUSE_ZONES: ZoneConfig[] = [
    // TOP ROW - Blue Zones (C, B, A) - Each 39m x 7.5m
    // Zone C (Left) - Blue
    { id: '2C', label: 'C\n(39m x 7.5m)', x: 0, y: 0, width: 7.5, height: 39, cols: 2, rows: 12, type: 'rack', color: 'blue' },

    // Zone B (Center) - Blue  
    { id: '2B', label: 'B\n(39m x 7.5m)', x: 9, y: 0, width: 7.5, height: 39, cols: 2, rows: 12, type: 'rack', color: 'blue' },

    // Zone A (Right) - Blue
    { id: '2A', label: 'A\n(39m x 7.5m)', x: 18, y: 0, width: 7.5, height: 39, cols: 2, rows: 12, type: 'rack', color: 'blue' },

    // VR AREA (Right side - Purple/Pink, 45m height)
    { id: 'VR', label: 'VR\n(45m)', x: 27, y: 0, width: 4.5, height: 45, cols: 1, rows: 14, type: 'block', color: 'purple' },

    // CY01 (Yellow zone in VR area)
    { id: 'CY01', label: 'CY01', x: 27, y: 16, width: 4.5, height: 5, cols: 1, rows: 1, type: 'canopy', color: 'yellow' },

    // CY02 (Yellow zone in VR area, lower)
    { id: 'CY02', label: 'CY02', x: 27, y: 35, width: 4.5, height: 5, cols: 1, rows: 1, type: 'canopy', color: 'yellow' },

    // MIDDLE ROW - Green Zones
    // DEO Office (Red/Pink - left side)
    { id: 'DEO', label: 'DEO Office', x: 0, y: 41, width: 8, height: 8, cols: 1, rows: 1, type: 'office', color: 'red' },

    // Zone E (Green, 26m x 7.5m)
    { id: '2E', label: 'E\n(26m x 7.5m)', x: 0, y: 50, width: 7.5, height: 26, cols: 2, rows: 8, type: 'rack', color: 'green' },

    // Zone D (Green, 26m x 14.5m)
    { id: '2D', label: 'D\n(26m x 14.5m)', x: 9, y: 50, width: 14.5, height: 26, cols: 4, rows: 8, type: 'rack', color: 'green' },

    // BOTTOM ROW - Green Zones
    // Zone G (Green, 26m)
    { id: '2G', label: 'G\n(26m)', x: 0, y: 78, width: 26, height: 10, cols: 8, rows: 3, type: 'rack', color: 'green' },

    // Zone F (Green, 16m x 14.5m)
    { id: '2F', label: 'F\n(16m x 14.5m)', x: 27, y: 78, width: 14.5, height: 10, cols: 4, rows: 3, type: 'rack', color: 'green' },

    // BOTTOM SECTION - Offices and Storage
    // REACH STACKER PARTS STORAGE (Red/Pink)
    { id: 'REACH', label: 'REACH STACKER\nPARTS STORAGE', x: 9, y: 89, width: 11, height: 3, cols: 1, rows: 1, type: 'block', color: 'red' },

    // Office (Yellow)
    { id: 'Office', label: 'Office\n(11m x 7.6m)', x: 21, y: 89, width: 11, height: 3, cols: 1, rows: 1, type: 'office', color: 'yellow' },
];

export const getZoneIdFromLoc = (loc: string): string => {
    if (loc.startsWith('2VR')) return 'VR';
    if (loc.startsWith('2DGW')) return '2D';
    if (loc.startsWith('2CY')) return 'CY01';
    if (loc.startsWith('KD2')) return 'REACH';

    const match = loc.match(/^(2[A-Z])/);
    if (match) return match[1];

    return 'Unknown';
};

export const getBinIndex = (loc: string): number => {
    const digits = loc.match(/(\d+)$/);
    if (!digits) {
        const middleDigits = loc.match(/[A-Z](\d+)/);
        if (middleDigits) return parseInt(middleDigits[1], 10);
        return 0;
    }
    return parseInt(digits[1], 10);
};
