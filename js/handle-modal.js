    import {closeDialog,ajoutPlanteBtn,ajoutPlanteDialog,pname,scientificName,category,exposition,watering,quantity,price} from './state.js'
    
    export function showModalEvent(){
        ajoutPlanteBtn.addEventListener("click",()=>{
            ajoutPlanteDialog.showModal()
        })
    }

    export function closeModalEvent(){
        closeDialog.addEventListener("click",()=>{
        formAjout.reset()
        viderChamp()
        ajoutPlanteDialog.close()
    })
    }

    export function viderChamp(){
    pname.textContent=""
    scientificName.textContent=""
    category.textContent=""
    exposition.textContent=""
    watering.textContent=""
    quantity.textContent=""
    price.textContent=""
}