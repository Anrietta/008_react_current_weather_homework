

import React, { Component } from 'react';
import './App.css';
import GetWeatherData from './api/GetWeatherData/'
import WeatherDataContext from './contexts'

class App extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       data: {},
       isFetching: false,
       error: null,
       // додати в стан кількість днів для завантаження погоди (1, 3, 7 і по замовчуванню поставити 1) 
       // які будуть перемикатись за чекбоксами або селектом
    }
  }

  // додати метод перемикання кількості днів для формування рядка запиту при завантаженні даних(1, 3, 7 і по замовчуванню поставити 1)
  // використати бібліотеку query-string npm для динамічного формування рядка запиту(конспект сторінка 63)

  loadWeatherData = () => {
    this.setState({isFetching: true});

    GetWeatherData()
      .then(({results}) => this.setState({data: results}))
      .catch(e => this.setState({error: e}))
      .finally(() => this.setState({isFetching: false}));

  }

  componentDidMount() {
    this.loadWeatherData();
  }

  render() {
    const {data, isFetching, error} = this.state;
    
    return (
      <>
        {error && <div>!!!Error!!! {JSON.stringify(error.message)}</div>};

        {isFetching && <div>Loading... Please wait...</div>};

        {!error && !isFetching && <WeatherDataContext.Provider value={data}><WeatherContainer/></WeatherDataContext.Provider>}
        
      </>
    );
  }
}

export default App;
