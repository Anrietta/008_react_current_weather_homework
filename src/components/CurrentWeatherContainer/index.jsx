import { FaWind, FaTemperatureHigh, FaTemperatureLow} from "react-icons/fa6";
import styles from './CurrentWeatherContainer.module.sass';
import CONSTANTS from '../../constants';
import convertTemperature from "./convertTemperature";
import convertWindSpeed from "./convertWindSpeed";

function CurrentWeatherContainer({data, units}) {
    //console.log(units);

    const {
            current: {
                temperature_2m:tempValue, 
                wind_speed_10m:windSpValue
            } = {},  // кладу по замовч пустий обєкт якщо прийде undefined щоб не ліг компонент
            current_units: {  // це розпаковую щоб на льоту (а не тягти fetch) конвертувати value відповідно до обраної одиниці виміру в select
                temperature_2m:tempUnit, 
                wind_speed_10m:windSpUnit
            } = {}
    } = data;

    const {temperature, windSpeed} = units;

    const {TEMPERATURE, WIND_SPEED} = CONSTANTS.UNITS;

    // для зміни value temp при перемиканні одиниць виміру
    const convertedTempValue = convertTemperature(tempValue, tempUnit, temperature);

    // для зміни value WindSpeed при перемиканні одиниць виміру
    const convertedWindSpValue = convertWindSpeed(windSpValue, windSpUnit, windSpeed);

    // для зміни іконки коли тепло чи холодно
    const warmTempIndicator = (temperature === "celsius" && convertedTempValue > 0) || (temperature === "fahrenheit" && convertedTempValue > 32); 


   return (
        <div className={styles.currentWeatherContainer}>
            <h3>Current Weather</h3>
            
            <div>
                <span><FaWind/> </span>
                <span>{convertedWindSpValue !== null ? convertedWindSpValue.toFixed(1) : "-"} {WIND_SPEED[windSpeed]}</span>
            </div>
            <div>
                <span>{warmTempIndicator ? <FaTemperatureHigh/> : <FaTemperatureLow/>}</span>
                <span>
                    {convertedTempValue !== null ? convertedTempValue.toFixed(1) : "-"} {TEMPERATURE[temperature]}
                </span>
            </div>
        </div>
    )
    
}

export default CurrentWeatherContainer;