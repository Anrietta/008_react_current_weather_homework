import {Component} from 'react';
import styles from './DaysQuantityContainer.module.sass';
import CONSTANTS from '../../constants';

class DaysQuantityContainer extends Component {

    handleInputChange = ({target:{value}}) => {
        this.props.setDaysQuantity(Number(value));
    }
    
    render () {
        const {daysQuantity} = this.props;

        return (
                <fieldset className={styles.daysQuantityContainer}>
                    <legend className={styles.daysQuantityHeader}>Select the number of days to display:</legend>

                    {CONSTANTS.DAYSQUANTITY.map(({id, value, label}) => (
                        <label key={id} className={styles.daysQuantityOption}>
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
    )}
}

export default DaysQuantityContainer;