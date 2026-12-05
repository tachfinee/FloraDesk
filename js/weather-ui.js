

export function ajouterVille(nameCity){
    let city = document.getElementById("city")

    city.textContent=""

    let pVille = document.createElement("p")
    pVille.textContent = nameCity

    city.appendChild(pVille)

}

export function meteo(weather){

    const temperature = document.getElementById("temperature")
    const wind = document.getElementById("wind")
    const precipitation = document.getElementById("precipitation")

    temperature.textContent=""
    wind.textContent=""
    precipitation.textContent=""

    let pTemperature = document.createElement("p")
    pTemperature.textContent = `${weather.temperature_2m} °C`

    let pWind = document.createElement("p")
    pWind.textContent = `${weather.wind_speed_10m} km/h`

    let pPrecipitation = document.createElement("p")
    pPrecipitation.textContent = `${weather.precipitation} mm`

    temperature.appendChild(pTemperature)
    wind.appendChild(pWind)
    precipitation.appendChild(pPrecipitation)

}