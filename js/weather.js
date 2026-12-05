import { ajouterVille,meteo } from './weather-ui.js';


const apiCoo = "https://geocoding-api.open-meteo.com/v1/"

const apiTemp ="https://api.open-meteo.com/v1/forecast?"

export async function getCoordinates(city){

    try {

        
        const response = await fetch(`${apiCoo}search?name=${city}&count=1`)
        
        

        const data = await response.json()
        

       
        return data.results
    } catch (error){
        
        console.error(error.data?.results?.message ?? "API inaccessible")
        return []
    }

}

export async function getWeather(latitude,longitude){
    try {
        const response = await fetch(`${apiTemp}latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
        const data = await response.json()
        return data.current

    }   catch (error){
        console.error(error.data?.current?.message ?? "API inaccessible")
        return []
    }

}

export function eventWeather(){

    formVille.addEventListener("submit",weather)

}

export async function weather(event){
        event.preventDefault()
        const loader=document.getElementById("loader")
        loader.style.display='block'

        let coordinates

        try{
            coordinates = await getCoordinates(event.target.ville.value)
            loader.style.display="none"

            if(coordinates==null){
                throw new Error("Ville introuvable")
            }
            ajouterVille(coordinates[0].name)
        }catch(error){
            console.error(error.message)
            ajouterVille(error.message)
        }
        



        try {
            const weather = await getWeather(coordinates[0].latitude,coordinates[0].longitude)
            meteo(weather)
        }catch(error){
            console.error(error.message)
        }
            
        

        

        
        
}