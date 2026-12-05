import { filterCategory,plantes } from "./state.js"
import { afficherPlantes } from './plant-cards.js'

export function filterCategoryEvent(){
    filterCategory.addEventListener("input",(e)=>{

    let searchedPlantes = {
        value:[]
    }
    if(e.target.value ==="choix"){
         searchedPlantes.value=plantes.value
    }else{
         searchedPlantes.value = plantes.value.filter(plante => plante.category === e.target.value)
    }
    
    afficherPlantes(searchedPlantes)

})

}