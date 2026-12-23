import {Component} from 'react'
import CONSTANTS from '../../constants';

class DaysQuantityContainer extends Component {

    handleInputChange = ({target:{value}}) => {
        this.props.setDaysQuantity(Number(value));
    }
    
    render () {
        const {daysQuantity} = this.props;

        return (
            <>
                        <fieldset>
                <legend>Select the number of days to display:</legend>

                {CONSTANTS.DAYSQUANTITY.map(({id, value, label}) => (
                    <label key={id}>
                        <input
                            type="radio"
                            name="daysQuantity"
                            value={value}
                            checked = {value === daysQuantity}
                            onChange = {this.handleInputChange}
                        />
                        <span>{label}</span>
                    </label>
                ))}
            </fieldset>
            </>


    )}
}

export default DaysQuantityContainer;