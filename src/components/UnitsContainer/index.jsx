import {Component} from 'react';
import CONSTANTS from '../../constants'

class UnitsContainer extends Component {

    handleSelectChange = ({target: {value, name}}) => {
        const {setUnitsMeasurements} = this.props;

        setUnitsMeasurements(value, name);
    }

    render () {
        const {units:{temperature, windSpeed}} = this.props;
        const {TEMPERATURE: {celsius, fahrenheit}, WIND_SPEED: {ms,kmh}} = CONSTANTS.UNITS;

        return (
            <fieldset>
                <legend>Select units of measurement:</legend>

                <label>
                    Temperature:
                    <select name="temperature" value={temperature} onChange={this.handleSelectChange}>
                        <option value="celsius" >{celsius}</option>
                        <option value="fahrenheit">{fahrenheit}</option>
                    </select>
                </label>

                <label>
                    Wind speed:
                    <select name="windSpeed" value={windSpeed} onChange={this.handleSelectChange}>
                        <option value="ms">{ms}</option>
                        <option value="kmh">{kmh}</option>
                    </select>
                </label>
            </fieldset>
        )
    }

}

export default UnitsContainer;