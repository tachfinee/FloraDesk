
import {pname,scientificName,category,exposition,watering,quantity,price} from './state.js'


export function validation(event){

    let valide=true

    let plant = {
        name : event.currentTarget.pname.value, 
        scientificName : event.currentTarget.scientificName.value,
        category : event.currentTarget.category.value,
        exposition : event.currentTarget.exposition.value,
        watering : event.currentTarget.watering.value,
        quantity : event.currentTarget.quantity.value,
        price : event.currentTarget.price.value
}

try {
    isEmpty(plant.name)
    isTextValid(plant.name)
} catch (error) {
            pname.textContent=error.message
        valide=false
}
try {
    isEmpty(plant.scientificName)
    isTextValid(plant.scientificName)
} catch (error) {
            scientificName.textContent=error.message
        valide=false
}
try {
    isEmpty(plant.exposition)
    isTextValid(plant.exposition)
} catch (error) {
            exposition.textContent=error.message
        valide=false
}
try {
    isEmpty(plant.watering)
    isTextValid(plant.watering)
} catch (error) {
            watering.textContent=error.message
        valide=false
}
try {
    isNegative(plant.quantity)
} catch (error) {
            quantity.textContent=error.message
        valide=false
}
try {
    isNegative(plant.price)
} catch (error) {
            price.textContent=error.message
        valide=false
}

return valide





}


function isEmpty(plant){
    if (plant == ""){
        throw new Error("Ce champ ne peut pas être vide.")
    }
}

function isNegative(plant){
    if (plant <0 || !plant){
        throw new Error("Saisissez un nombre supérieur à zéro.")
    }
}

function isTextValid(plant){
    const textPattern= /[a-zA-Z]+/

    if(!textPattern.test(plant)){
        throw new Error("Veuillez saisir un texte valide.")
    }

    
}