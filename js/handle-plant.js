
import {afficherPlantes} from './plant-cards.js'

import { plantes,plantesCards } from './state.js'

import { dashboard } from './dashboard.js'

export function handlePlant(){
    plantesCards.addEventListener("click",handlePlantAction)
}

function handlePlantAction(event){
        const idSupprimer = event.target.dataset.supprimer
        const idModifier = event.target.dataset.modifier

        
        if(idSupprimer){
        


        Swal.fire({
            title: "Êtes-vous sûr ?",
            text: "Voulez-vous vraiment supprimer cet élément !",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Supprimer",
            cancelButtonText:"Annuler"
            
        })
        .then((result) => {
            
            if (result.isConfirmed) {
                Swal.fire({
                title: "Supprimé!",
                text: "Votre élément a été supprimé.",
                icon: "success"
            })
            deletePlante(idSupprimer)
            dashboard(plantes)
        }
        
        });



            
        }
        if(idModifier){
            updatePlante(idModifier)
        }
        


}

function deletePlante(id){
    
    
    plantes.value.splice(plantes.value.findIndex((plante)=>plante.id==id),1)
    afficherPlantes(plantes)
    
}

function updatePlante(id){

    let planteUpdate = plantes.value.find((plante)=>plante.id == id)

    updateForm(planteUpdate)
    afficherPlantes(plantes)

}

function updateForm(planteUpdate){
    ajoutPlanteDialog.showModal()

    formAjout.pname.value=planteUpdate.name
    formAjout.scientificName.value=planteUpdate.scientificName
    formAjout.category.value=planteUpdate.category
    formAjout.exposition.value=planteUpdate.exposition
    formAjout.watering.value=planteUpdate.watering
    formAjout.quantity.value=planteUpdate.quantity
    formAjout.price.value=planteUpdate.price
    formAjout.image.value=planteUpdate.image
    formAjout.id.value=planteUpdate.id


}

export function updateFormNewValues(formAjout){

    let planteUpdate = plantes.value.find((plante)=>plante.id == formAjout.id.value)

    

    planteUpdate.name=formAjout.pname.value
    
    planteUpdate.scientificName=formAjout.scientificName.value
    
    planteUpdate.category=formAjout.category.value
    
    planteUpdate.exposition=formAjout.exposition.value
    
    planteUpdate.watering=formAjout.watering.value
    
    planteUpdate.quantity=Number(formAjout.quantity.value)
    

    planteUpdate.price=Number(formAjout.price.value)

    
    
    planteUpdate.image=formAjout.image.value    

    
    
}