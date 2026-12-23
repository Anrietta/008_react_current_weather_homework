
// спершу приведу data.units_temperat та state.units до одного формату щоб порівняти
const normalizeTempUnit = (unit) => {
    if (unit === "°C" || unit === "celsius") return "C";
    if (unit === "°F" || unit === "fahrenheit") return "F";
    return null;
}
                            //data   data       state
function convertTemperature (value, fromUnit, toUnit) {

    if (typeof value !== 'number' || Number.isNaN(value)) return null;

    //привожу до одного формату щоб порівняти од виміру кожну окремо
    const from = normalizeTempUnit(fromUnit);
    const to = normalizeTempUnit(toUnit);

    if (!from || !to ) return null;

    // якщо data.units_temperat(fetch) та state.units однакові то нічого не мінялось
    if (from === to) return value;  // просто верну вх.value 

    // якщо data.units_temperat(fetch) та state.units різні, значить ми перемкнули select і змінили стан
    if (from === "C" && to === "F") return (value * 9) / 5 + 32;  // конвертую цельсії в  фаренгейти

    if (from === "F" && to === "C") return ((value -32) * 5) / 9;  // конвертую фаренгейти в цельсії
    
}

export default convertTemperature;

