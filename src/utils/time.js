/**
 * Timezone-safe clock & Day-Date formatter for the diver watch.
 */
export const getWatchTimeParts = (date = new Date(), timeZone = "Asia/Kolkata") => {
    try {
        const parts = new Intl.DateTimeFormat("en-US", {
            timeZone,
            weekday: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        }).formatToParts(date);

        const map = {};
        for (const p of parts) {
            if (p.type !== "literal") map[p.type] = p.value;
        }
        return {
            weekday: String(map.weekday || "SAT").toUpperCase().slice(0, 3),
            day: String(Number(map.day || date.getDate())).padStart(2, "0"),
            hour: Number(map.hour || 0) % 12,
            minute: Number(map.minute || 0),
            second: Number(map.second || 0),
            ms: date.getMilliseconds(),
        };
    } catch {
        const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
        return {
            weekday: days[date.getDay()],
            day: String(date.getDate()).padStart(2, "0"),
            hour: date.getHours() % 12,
            minute: date.getMinutes(),
            second: date.getSeconds(),
            ms: date.getMilliseconds(),
        };
    }
};
