

import React, { Component } from 'react';
import styles from './App.module.sass';
import GetWeatherData from './api/GetWeatherData/';
import {WeatherDataContext} from './contexts';
import WeatherContainer from './components/WeatherContainer';
import DaysQuantityContainer from './components/DaysQuantityContainer';


class App extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       data: {},
       isFetching: false,
       error: null,
       daysQuantity: 1,
       // додати в стан кількість днів для завантаження погоди (1, 3, 7 і по замовчуванню поставити 1) 
       // які будуть перемикатись за чекбоксами або селектом
       units: {
        temperature: "celsius",
        windSpeed: "ms"
       },
    };
    this.intervalId = null;
  }

  // додати метод перемикання кількості днів для формування рядка запиту при завантаженні даних(1, 3, 7 і по замовчуванню поставити 1)
  // використати бібліотеку query-string npm для динамічного формування рядка запиту(конспект сторінка 63)
  setDaysQuantity = (quantity) => {
    this.setState({daysQuantity: quantity});
  }

  setUnitsMeasurements = (value, name) => {

    this.setState((prevState) => ({
      units: {
        ...prevState.units, 
        [name]: value
      }
    }))

  }

  loadWeatherData = () => {
    console.log('load', this.intervalId);
    // скидаю error теж якщо дані не завантажились , то при перемиканні кількості днів 
    // і новому завантаженні даних там всерівно помилка і далі не рендериться нічого
    this.setState({isFetching: true, error: null});

    GetWeatherData()
      .then((results) => this.setState({data: results}))
      .catch(e => this.setState({error: e}))
      .finally(() => this.setState({isFetching: false}));

  }

  componentDidMount() {
    // оновлюю дані щохвилини
    this.intervalId = setInterval(this.loadWeatherData, 60_000)
  }

  componentDidUpdate(prevProps, prevState) {
    // якщо переключити кількість днів, скидаю попередній setInterval і перетягую оновлені дані
    if (prevState.daysQuantity !== this.state.daysQuantity) {
          clearInterval(this.intervalId);
          this.intervalId = setInterval(this.loadWeatherData, 60_000);
    }
    
  }
  
  componentWillUnmount() {
    // скидаю інтервал після розмонтування / при перемиканні кількості днів напевно треба поставити те саме в cdu і перетягнути дані
    clearInterval(this.intervalId);
    this.intervalId = null;
  }
  

  render() {
    const {data, isFetching, error, daysQuantity, units} = this.state;
    
    return (
      <main className={styles.mainWrapper}>

        <DaysQuantityContainer daysQuantity={this.state.daysQuantity} setDaysQuantity={this.setDaysQuantity}/>

        {error && <div>!!!Error!!! {JSON.stringify(error.message)}</div>}  {/*зроби попап замість діва  який сам закривається*/}

        {isFetching && <div>Loading... Please wait...</div>}

        {!error && !isFetching && 
          <WeatherDataContext.Provider value={{data, daysQuantity, units, setUnitsMeasurements: this.setUnitsMeasurements}}>
            <WeatherContainer/>
          </WeatherDataContext.Provider>
        }
        
      </main>
    );
  }
}

export default App;
