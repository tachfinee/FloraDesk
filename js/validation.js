
import {pname,scientificName,category,exposition,watering,quantity,price} from './state.js'

export function validation(event){


    let valide=true

    if (event.currentTarget.pname.value == ""){
        
        pname.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.scientificName.value == ""){
        
        scientificName.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.category.value == ""){
        
        category.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.exposition.value == ""){
        
        exposition.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.watering.value == ""){
        
        watering.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.quantity.value == ""){
        
        quantity.textContent="Ce champ ne peut pas être vide"
        valide=false
    }else if(Number(event.currentTarget.quantity.value) < 0){
        quantity.textContent="La quantité doit être supérieur à zéro"
        valide=false
    }
    if (event.currentTarget.price.value == ""){
        
        price.textContent="Ce champ ne peut pas être vide"
        valide=false
    }else if(Number(event.currentTarget.price.value) < 0){
        price.textContent="La quantité doit être supérieur à zéro"
        valide=false
    }

   
    return valide
    
    
}