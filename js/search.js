import {afficherPlantes} from './plant-cards.js'
import {plantes,search,plantesCards} from './state.js'

export function searchEvent(){
search.addEventListener("input",(e)=>{

    let searchedPlantes = {
        value : []
    }
    
    searchedPlantes.value = plantes.value.filter(plante=>plante.name.toUpperCase().includes(e.target.value.toUpperCase()) || plante.scientificName.toUpperCase().includes(e.target.value.toUpperCase()))
    
    
    if(searchedPlantes.value.length == 0){

        emptyState()
        return
    }
    afficherPlantes(searchedPlantes)
})

}

function emptyState(){
    plantesCards.textContent=''
    let span = document.createElement("span")
    span.className="text-[#839D99] text-lg"
    span.textContent="Aucun résultat trouvé"
    plantesCards.appendChild(span)
}