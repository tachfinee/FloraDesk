    import {updateFormNewValues} from './handle-plant.js'
    import {afficherPlantes} from './plant-cards.js'
    import { plantes,ajoutPlanteDialog} from './state.js'
    import {validation} from './validation.js'
    import {viderChamp} from './handle-modal.js'
    import { dashboard } from './dashboard.js'
    
    
    export function savePlant(){

        formAjout.addEventListener("submit",(event)=>{
        event.preventDefault()

        viderChamp()

        if(validation(event)){
            if(formAjout.id.value){
                updateFormNewValues(formAjout)
                formAjout.id.value=null

                dashboard(plantes)
            }else{
                ajoutPlante(event)
                dashboard(plantes)
            }
            viderChamp()
            formAjout.reset()
            afficherPlantes(plantes)
            ajoutPlanteDialog.close()


        }
        
        })
    }

    function ajoutPlante(event){
    let plante = {
      "id": crypto.randomUUID(),
      "name": event.currentTarget.pname.value,
      "scientificName": event.currentTarget.scientificName.value,
      "category": event.currentTarget.category.value,
      "exposition": event.currentTarget.exposition.value,
      "watering": event.currentTarget.watering.value,
      "quantity": Number(event.currentTarget.quantity.value),
      "price": Number(event.currentTarget.price.value),
      "image": event.currentTarget.image.value
    }

    plantes.value.push(plante)
    
}