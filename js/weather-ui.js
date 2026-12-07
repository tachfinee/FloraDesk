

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
    const conseil=document.getElementById("conseil")

    

    temperature.textContent=""
    wind.textContent=""
    precipitation.textContent=""
    conseil.textContent=""


    let pTemperature = document.createElement("p")
    pTemperature.textContent = `${weather.temperature_2m} °C`

    let pWind = document.createElement("p")
    pWind.textContent = `${weather.wind_speed_10m} km/h`

    let pPrecipitation = document.createElement("p")
    pPrecipitation.textContent = `${weather.precipitation} mm`

    let pconseil = document.createElement("p")
    pconseil.textContent = advice(weather.temperature_2m,weather.precipitation)

    temperature.appendChild(pTemperature)
    wind.appendChild(pWind)
    precipitation.appendChild(pPrecipitation)
    conseil.appendChild(pconseil)

}

function advice(temperature,precipitation){



if (temperature <= 0) {
    return "Risque de gel : protéger les plantes sensibles.";
}
if (precipitation === 0) {
    return "Aucune pluie : maintenir l'arrosage habituel.";
}

if (precipitation  >= 10) {
    alert(precipitation)
    return "Risque de pluie : réduire l'arrosage extérieur.";
}

}