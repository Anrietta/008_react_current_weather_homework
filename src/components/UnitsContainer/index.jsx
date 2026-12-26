import {Component} from 'react';
import styles from './UnitsContainer.module.sass';
import CONSTANTS from '../../constants';

class UnitsContainer extends Component {

    handleSelectChange = ({target: {value, name}}) => {
        const {setUnitsMeasurements} = this.props;

        setUnitsMeasurements(value, name);
    }

    render () {
        const {units:{temperature, windSpeed}} = this.props;
        const {TEMPERATURE: {celsius, fahrenheit}, WIND_SPEED: {ms,kmh}} = CONSTANTS.UNITS;

        return (
            <div className={styles.unitsContainer}>
                <label className={styles.unitLabel}>
                    <h4>Temperature unit:</h4>
                    <select className={styles.unitSelect} name="temperature" value={temperature} onChange={this.handleSelectChange}>
                        <option value="celsius" >{celsius}</option>
                        <option value="fahrenheit">{fahrenheit}</option>
                    </select>
                </label>

                <label className={styles.unitLabel}>
                    <h4>Wind speed unit:</h4>
                    <select className={styles.unitSelect} name="windSpeed" value={windSpeed} onChange={this.handleSelectChange}>
                        <option value="ms">{ms}</option>
                        <option value="kmh">{kmh}</option>
                    </select>
                </label>
            </div>
        )
    }

}

export default UnitsContainer;