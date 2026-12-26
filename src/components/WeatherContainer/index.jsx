// передати сбди з App КБ що буде встановлювати в App стан в залежності від обраної кількості днів для відображення погоди
import {WeatherDataContext} from '../../contexts';
import styles from './WeatherContainer.module.sass';
import UnitsContainer from '../UnitsContainer';
import CurrentWeatherContainer from '../CurrentWeatherContainer';


function WeatherContainer() {
    return (
        <WeatherDataContext.Consumer>
            {({data, units, setUnitsMeasurements}) => (
                <section className={styles.weatherContainer}>
                    <UnitsContainer units={units} setUnitsMeasurements={setUnitsMeasurements}/>
                    <CurrentWeatherContainer data={data} units={units}/>
                </section>
            )}
        </WeatherDataContext.Consumer>
    )
}

export default WeatherContainer;