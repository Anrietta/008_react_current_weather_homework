function GetWeatherData () {
    return (
        fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&forecast_days=1")
            .then(response => response.json())

    )
}

export default GetWeatherData;