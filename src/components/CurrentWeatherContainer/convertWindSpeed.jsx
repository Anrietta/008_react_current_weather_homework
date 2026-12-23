const normalizeWindSpUnit = (unit) => {
    if (unit === "km/h" || unit === "kmh") return "kmh";
    if (unit === "m/s" || unit === "ms") return "ms"
    return null;
}

                          // data   data    state
function convertWindSpeed (value, fromUnit, toUnit) {

    if (typeof value !== 'number' || Number.isNaN(value)) return null;

    const from = normalizeWindSpUnit(fromUnit);
    const to = normalizeWindSpUnit(toUnit);

    if (!from || !to) return null;

    if (from === to) return value;

    // 3.6 = 1км це 1000метрів / 1год це 3600 секунд => 1 / 3.6
    if (from === "kmh" && to === "ms") return value / 3.6;

    if (from === "ms" && to === "kmh") return value * 3.6;

}

export default convertWindSpeed;