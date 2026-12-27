/**
 * Angular math helpers for the circular rotating section ring.
 * Works dynamically with ANY number of enabled sections.
 */

export const buildCircularSections = (sections) => {
    const count = sections.length || 1;
    const step = 360 / count;
    return sections.map((section, idx) => ({
        ...section,
        angle: idx * step,
    }));
};

export const shortestAngleDelta = (fromDeg, toDeg) =>
    (((toDeg - fromDeg) % 360) + 540) % 360 - 180;

export const getNearestSectionIndex = (ringAngle, count) => {
    if (!count) return 0;
    const step = 360 / count;
    const normalized = ((-ringAngle % 360) + 360) % 360;
    return Math.round(normalized / step) % count;
};

export const snapRingAngle = (ringAngle, count) => {
    if (!count) return 0;
    const step = 360 / count;
    return Math.round(ringAngle / step) * step;
};
