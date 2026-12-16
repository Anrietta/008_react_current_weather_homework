function GetWeatherData () {
    return (
        fetch("https://open-meteo.com/en/docs?current=temperature_2m,wind_speed_10m")
            .then(response => response.json())

    )
}

export default GetWeatherData;